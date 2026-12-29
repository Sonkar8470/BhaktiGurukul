import { useState } from "react";
import type { ApiError } from "@/api/index";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";

interface AdminNotesProps {
  id: string;
  notes: string | null | undefined;
  onSave: (notes: string | null) => Promise<unknown>;
}

const AdminNotes = ({ id, notes, onSave }: AdminNotesProps) => {
  const [text, setText] = useState(notes ?? "");
  const [isSaving, setIsSaving] = useState(false);
  const isChanged = text.trim() !== (notes ?? "");

  const save = async () => {
    setIsSaving(true);
    try {
      await onSave(text.trim() || null);
      toast({ title: "Note saved" });
    } catch (error) {
      toast({ title: "Note not saved", description: (error as ApiError).message, variant: "destructive" });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-1.5">
      <Label htmlFor={`notes-${id}`} className="font-body text-xs text-muted-foreground">
        Team note (visitors never see this)
      </Label>
      <Textarea
        id={`notes-${id}`}
        rows={2}
        maxLength={5000}
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="font-body text-sm"
      />
      {isChanged && (
        <Button size="sm" onClick={save} disabled={isSaving}>
          {isSaving ? "Saving…" : "Save note"}
        </Button>
      )}
    </div>
  );
};

export default AdminNotes;
