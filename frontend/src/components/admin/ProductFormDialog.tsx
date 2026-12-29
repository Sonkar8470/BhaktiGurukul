import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { productsAdminApi } from "@/api/index";
import type { ApiError, ProductDto } from "@/api/index";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import FormField, { selectClass } from "./FormField";
import ImageUploadField from "./ImageUploadField";

const AMOUNT = /^\d{1,8}(\.\d{1,2})?$/;

const schema = z.object({
  title: z.string().trim().min(1, "Title is required").max(300),
  description: z.string().trim().min(1, "Description is required").max(2000),
  category: z.string().trim().min(1, "Category is required").max(100),
  price_inr: z.string().trim().regex(AMOUNT, "Enter an amount like 499").refine((v) => Number(v) > 0, "Enter an amount above 0"),
  old_price_inr: z.string().trim().regex(AMOUNT, "Enter an amount like 699").or(z.literal("")),
  sort_order: z.string().trim().regex(/^-?\d{1,6}$/, "Enter a whole number"),
  status: z.enum(["draft", "published", "archived"]),
}).refine((form) => !form.old_price_inr || Number(form.old_price_inr) > Number(form.price_inr), {
  path: ["old_price_inr"],
  message: "This must be higher than the price",
});

type ProductForm = z.infer<typeof schema>;

interface ProductFormDialogProps {
  /** null = add a new product */
  product: ProductDto | null;
  categories: string[];
  onClose: () => void;
}

/** Mount it only while open, so every opening starts with fresh values. */
const ProductFormDialog = ({ product, categories, onClose }: ProductFormDialogProps) => {
  const qc = useQueryClient();
  const [cover, setCover] = useState<string | null>(product?.cover_image_url ?? null);
  const [isUploading, setIsUploading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ProductForm>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: product?.title ?? "",
      description: product?.description ?? "",
      category: product?.category ?? "",
      price_inr: product ? String(Number(product.price_inr)) : "",
      old_price_inr: product?.old_price_inr ? String(Number(product.old_price_inr)) : "",
      sort_order: String(product?.sort_order ?? 0),
      status: product?.status ?? "draft",
    },
  });

  const save = async (form: ProductForm) => {
    const body = {
      ...form,
      old_price_inr: form.old_price_inr || null,
      sort_order: Number(form.sort_order),
      cover_image_url: cover,
    };
    try {
      if (product) await productsAdminApi.update(product.id, body);
      else await productsAdminApi.create(body);
    } catch (error) {
      toast({
        title: "Product not saved",
        description: (error as ApiError).message,
        variant: "destructive",
      });
      return;
    }
    void qc.invalidateQueries({ queryKey: ["admin"] });
    void qc.invalidateQueries({ queryKey: ["products"] });
    toast({
      title: "Product saved",
      description: form.status === "published" ? "It is visible on the website." : "Visitors cannot see it yet.",
    });
    onClose();
  };

  return (
    <Dialog open onOpenChange={(open) => !open && !isSubmitting && onClose()}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-heading text-xl">{product ? "Edit product" : "New product"}</DialogTitle>
          <DialogDescription className="font-body">
            Only published products appear in the shop.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(save)} className="space-y-4" noValidate>
          <FormField id="product-title" label="Title" error={errors.title?.message}>
            <Input id="product-title" {...register("title")} />
          </FormField>
          <FormField id="product-description" label="Description" error={errors.description?.message}>
            <Textarea id="product-description" rows={4} {...register("description")} />
          </FormField>

          <div className="grid sm:grid-cols-2 gap-4">
            <FormField id="product-category" label="Category" error={errors.category?.message}>
              <Input id="product-category" list="product-categories" placeholder="Scriptures" {...register("category")} />
              <datalist id="product-categories">
                {categories.map((c) => (
                  <option key={c} value={c} />
                ))}
              </datalist>
            </FormField>
            <FormField id="product-price" label="Price (₹)" error={errors.price_inr?.message}>
              <Input id="product-price" inputMode="decimal" {...register("price_inr")} />
            </FormField>
            <FormField
              id="product-old-price"
              label="Old price (₹, optional)"
              error={errors.old_price_inr?.message}
              hint="Fill this in to show a Sale label"
            >
              <Input id="product-old-price" inputMode="decimal" {...register("old_price_inr")} />
            </FormField>
            <FormField
              id="product-order"
              label="Position in the list"
              error={errors.sort_order?.message}
              hint="Smaller numbers come first"
            >
              <Input id="product-order" inputMode="numeric" {...register("sort_order")} />
            </FormField>
            <FormField id="product-status" label="Status">
              <select id="product-status" className={selectClass} {...register("status")}>
                <option value="draft">Draft</option>
                <option value="published">Published</option>
                <option value="archived">Archived</option>
              </select>
            </FormField>
          </div>

          <div className="space-y-1.5">
            <p className="font-body text-sm font-medium">Photo (square works best)</p>
            <ImageUploadField image={cover} onImageChange={setCover} onUploadingChange={setIsUploading} />
          </div>

          <DialogFooter className="gap-2 sm:gap-0">
            <Button type="button" variant="outline" onClick={onClose} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting || isUploading}>
              {isSubmitting ? "Saving…" : "Save product"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default ProductFormDialog;
