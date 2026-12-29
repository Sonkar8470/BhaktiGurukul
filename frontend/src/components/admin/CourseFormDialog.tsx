import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { coursesAdminApi } from "@/api/index";
import type { ApiError, CourseDto } from "@/api/index";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import FormField, { selectClass } from "./FormField";
import ImageUploadField from "./ImageUploadField";

const schema = z.object({
  title: z.string().trim().min(1, "Title is required").max(500),
  description: z.string().trim().min(1, "Description is required").max(20000),
  category: z.string().trim().min(1, "Category is required").max(100),
  duration: z.string().trim().min(1, "Duration is required").max(50, "Keep this under 50 letters"),
  price_inr: z.string().trim().regex(/^\d{1,8}(\.\d{1,2})?$/, "Enter an amount like 499, or 0 for free"),
  sort_order: z.string().trim().regex(/^-?\d{1,6}$/, "Enter a whole number"),
  status: z.enum(["draft", "published", "archived"]),
  is_featured: z.boolean(),
});

type CourseForm = z.infer<typeof schema>;

interface CourseFormDialogProps {
  /** null = add a new course */
  course: CourseDto | null;
  categories: string[];
  onClose: () => void;
}

/** Mount it only while open, so every opening starts with fresh values. */
const CourseFormDialog = ({ course, categories, onClose }: CourseFormDialogProps) => {
  const qc = useQueryClient();
  const [cover, setCover] = useState<string | null>(course?.cover_image_url ?? null);
  const [isUploading, setIsUploading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CourseForm>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: course?.title ?? "",
      description: course?.description ?? "",
      category: course?.category ?? "",
      duration: course?.duration ?? "",
      price_inr: course ? String(Number(course.price_inr)) : "0",
      sort_order: String(course?.sort_order ?? 0),
      status: course?.status ?? "draft",
      is_featured: course?.is_featured ?? false,
    },
  });

  const save = async (form: CourseForm) => {
    const body = { ...form, sort_order: Number(form.sort_order), cover_image_url: cover };
    try {
      if (course) await coursesAdminApi.update(course.id, body);
      else await coursesAdminApi.create(body);
    } catch (error) {
      toast({
        title: "Course not saved",
        description: (error as ApiError).message,
        variant: "destructive",
      });
      return;
    }
    void qc.invalidateQueries({ queryKey: ["admin"] });
    void qc.invalidateQueries({ queryKey: ["courses"] });
    toast({
      title: "Course saved",
      description: form.status === "published" ? "It is visible on the website." : "Visitors cannot see it yet.",
    });
    onClose();
  };

  return (
    <Dialog open onOpenChange={(open) => !open && !isSubmitting && onClose()}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-heading text-xl">{course ? "Edit course" : "New course"}</DialogTitle>
          <DialogDescription className="font-body">
            Only published courses appear on the website.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(save)} className="space-y-4" noValidate>
          <FormField id="course-title" label="Title" error={errors.title?.message}>
            <Input id="course-title" {...register("title")} />
          </FormField>
          <FormField id="course-description" label="Description" error={errors.description?.message}>
            <Textarea id="course-description" rows={4} {...register("description")} />
          </FormField>

          <div className="grid sm:grid-cols-2 gap-4">
            <FormField id="course-category" label="Category" error={errors.category?.message}>
              <Input id="course-category" list="course-categories" placeholder="Bhagavad Gita" {...register("category")} />
              <datalist id="course-categories">
                {categories.map((c) => (
                  <option key={c} value={c} />
                ))}
              </datalist>
            </FormField>
            <FormField id="course-duration" label="Duration" error={errors.duration?.message}>
              <Input id="course-duration" placeholder="8 weeks" {...register("duration")} />
            </FormField>
            <FormField id="course-price" label="Price (₹)" error={errors.price_inr?.message} hint="0 = Free">
              <Input id="course-price" inputMode="decimal" {...register("price_inr")} />
            </FormField>
            <FormField
              id="course-order"
              label="Position in the list"
              error={errors.sort_order?.message}
              hint="Smaller numbers come first"
            >
              <Input id="course-order" inputMode="numeric" {...register("sort_order")} />
            </FormField>
            <FormField id="course-status" label="Status">
              <select id="course-status" className={selectClass} {...register("status")}>
                <option value="draft">Draft</option>
                <option value="published">Published</option>
                <option value="archived">Archived</option>
              </select>
            </FormField>
            <label className="flex items-center gap-2 text-sm font-body sm:pt-7">
              <input type="checkbox" className="h-4 w-4 rounded border-border" {...register("is_featured")} />
              Show as a featured course
            </label>
          </div>

          <div className="space-y-1.5">
            <p className="font-body text-sm font-medium">Cover image (optional)</p>
            <ImageUploadField image={cover} onImageChange={setCover} onUploadingChange={setIsUploading} />
          </div>

          <DialogFooter className="gap-2 sm:gap-0">
            <Button type="button" variant="outline" onClick={onClose} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting || isUploading}>
              {isSubmitting ? "Saving…" : "Save course"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CourseFormDialog;
