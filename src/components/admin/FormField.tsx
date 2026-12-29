import type { ReactNode } from "react";
import { Label } from "@/components/ui/label";

interface FormFieldProps {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  children: ReactNode;
}

const FormField = ({ id, label, error, hint, children }: FormFieldProps) => (
  <div className="space-y-1.5">
    <Label htmlFor={id} className="font-body text-sm">
      {label}
    </Label>
    {children}
    {error ? (
      <p role="alert" className="text-xs text-destructive font-body">
        {error}
      </p>
    ) : hint ? (
      <p className="text-xs text-muted-foreground font-body">{hint}</p>
    ) : null}
  </div>
);

export const selectClass =
  "h-10 w-full rounded-md border border-input bg-background px-3 text-sm font-body text-foreground focus:outline-none focus:ring-2 focus:ring-ring";

export default FormField;
