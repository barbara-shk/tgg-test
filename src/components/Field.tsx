import { ReactNode } from "react";

interface FieldLabelProps {
  children: ReactNode;
  required?: boolean;
  className?: string;
}

export function FieldLabel({ children, required = false, className = '' }: FieldLabelProps) {
  return (
    <legend className={`text-lg font-semibold mb-2 text-gray-600 ${className}`}>
      {children} {required && <span className="text-red-600">*</span>}
    </legend>
  );
}

export function Field({
  label,
  children,
  error,
  required = false,
}: {
  label: string;
  children: ReactNode;
  error?: string;
  required?: boolean;
}) {
  return (
    <fieldset>
      <FieldLabel required={required}>{label}</FieldLabel>
      {children}
      {error && (
        <p className="mt-2 text-sm text-red-600">{error}</p>
      )}
    </fieldset>
  );
}