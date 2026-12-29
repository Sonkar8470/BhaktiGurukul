import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { eventsAdminApi } from "@/api/index";
import type { ApiError, EventDto } from "@/api/index";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import { fromDateInput, toDateInput } from "@/lib/dateInput";
import FormField, { selectClass } from "./FormField";
import ImageUploadField from "./ImageUploadField";

const schema = z
  .object({
    title: z.string().trim().min(1, "Title is required").max(500),
    description: z.string().trim().min(1, "Description is required").max(20000),
    event_type: z.string().trim().min(1, "Type is required").max(50, "Keep this under 50 letters"),
    start_date: z.string().min(1, "Start date and time are required"),
    end_date: z.string(),
    location: z.string().trim().max(500),
    capacity: z.string().trim().regex(/^([1-9]\d{0,5})?$/, "Enter a whole number, or leave it empty"),
    registration_link: z
      .string()
      .trim()
      .regex(/^(https?:\/\/\S+\.\S+)?$/i, "Enter a full link starting with https://"),
    status: z.enum(["draft", "published", "cancelled", "completed"]),
  })
  .refine((f) => !f.end_date || new Date(f.end_date) >= new Date(f.start_date), {
    path: ["end_date"],
    message: "End cannot be before the start",
  });

type EventForm = z.infer<typeof schema>;

const TYPES = ["Festival", "Online class", "Workshop", "Competition", "Centre programme", "Holiday"];

interface EventFormDialogProps {
  /** null = add a new event */
  event: EventDto | null;
  onClose: () => void;
}

/** Mount it only while open, so every opening starts with fresh values. */
const EventFormDialog = ({ event, onClose }: EventFormDialogProps) => {
  const qc = useQueryClient();
  const [cover, setCover] = useState<string | null>(event?.cover_image_url ?? null);
  const [isUploading, setIsUploading] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<EventForm>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: event?.title ?? "",
      description: event?.description ?? "",
      event_type: event?.event_type ?? "",
      start_date: toDateInput(event?.start_date),
      end_date: toDateInput(event?.end_date),
      location: event?.location ?? "",
      capacity: event?.capacity ? String(event.capacity) : "",
      registration_link: event?.registration_link ?? "",
      status: event?.status ?? "draft",
    },
  });

  const save = async (form: EventForm) => {
    const body = {
      ...form,
      start_date: fromDateInput(form.start_date),
      end_date: form.end_date ? fromDateInput(form.end_date) : null,
      location: form.location || null,
      capacity: form.capacity ? Number(form.capacity) : null,
      registration_link: form.registration_link || null,
      cover_image_url: cover,
    };
    try {
      if (event) await eventsAdminApi.update(event.id, body);
      else await eventsAdminApi.create(body);
    } catch (error) {
      toast({
        title: "Event not saved",
        description: (error as ApiError).message,
        variant: "destructive",
      });
      return;
    }
    void qc.invalidateQueries({ queryKey: ["admin"] });
    void qc.invalidateQueries({ queryKey: ["events"] });
    toast({
      title: "Event saved",
      description: form.status === "published" ? "It is visible on the website." : "Visitors cannot see it.",
    });
    onClose();
  };

  return (
    <Dialog open onOpenChange={(open) => !open && !isSubmitting && onClose()}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-heading text-xl">{event ? "Edit event" : "New event"}</DialogTitle>
          <DialogDescription className="font-body">
            Only events with the status Published appear on the website.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(save)} className="space-y-4" noValidate>
          <FormField id="event-title" label="Title" error={errors.title?.message}>
            <Input id="event-title" {...register("title")} />
          </FormField>
          <FormField id="event-description" label="Description" error={errors.description?.message}>
            <Textarea id="event-description" rows={4} {...register("description")} />
          </FormField>

          <div className="grid sm:grid-cols-2 gap-4">
            <FormField id="event-start" label="Starts" error={errors.start_date?.message}>
              <Input id="event-start" type="datetime-local" {...register("start_date")} />
            </FormField>
            <FormField id="event-end" label="Ends (optional)" error={errors.end_date?.message}>
              <Input id="event-end" type="datetime-local" {...register("end_date")} />
            </FormField>
            <FormField id="event-type" label="Type" error={errors.event_type?.message}>
              <Input id="event-type" list="event-types" placeholder="Festival" {...register("event_type")} />
              <datalist id="event-types">
                {TYPES.map((t) => (
                  <option key={t} value={t} />
                ))}
              </datalist>
            </FormField>
            <FormField id="event-status" label="Status">
              <select id="event-status" className={selectClass} {...register("status")}>
                <option value="draft">Draft</option>
                <option value="published">Published</option>
                <option value="cancelled">Cancelled</option>
                <option value="completed">Completed</option>
              </select>
            </FormField>
            <FormField id="event-location" label="Place or mode (optional)" error={errors.location?.message}>
              <Input id="event-location" placeholder="Online, or the centre's name" {...register("location")} />
            </FormField>
            <FormField id="event-capacity" label="Seats (optional)" error={errors.capacity?.message}>
              <Input id="event-capacity" inputMode="numeric" {...register("capacity")} />
            </FormField>
          </div>
          <FormField
            id="event-link"
            label="Registration link (optional)"
            error={errors.registration_link?.message}
          >
            <Input id="event-link" type="url" placeholder="https://" {...register("registration_link")} />
          </FormField>

          <div className="space-y-1.5">
            <p className="font-body text-sm font-medium">Cover image (optional)</p>
            <ImageUploadField image={cover} onImageChange={setCover} onUploadingChange={setIsUploading} />
          </div>

          <DialogFooter className="gap-2 sm:gap-0">
            <Button type="button" variant="outline" onClick={onClose} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting || isUploading}>
              {isSubmitting ? "Saving…" : "Save event"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EventFormDialog;
