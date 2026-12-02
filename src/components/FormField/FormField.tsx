import type { InputHTMLAttributes } from "react";
import "./FormField.css";

interface FormFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export function FormField({ label, ...rest }: FormFieldProps) {
  return (
    <label className="form-field">
      <span className="form-field-label">{label}</span>
      <input className="form-field-input" {...rest} />
    </label>
  );
}
