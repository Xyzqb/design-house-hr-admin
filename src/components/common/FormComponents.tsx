import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface FormFieldProps {
  label: string;
  required?: boolean;
  error?: string;
  children: ReactNode;
  className?: string;
}

export function FormField({ label, required, error, children, className }: FormFieldProps) {
  return (
    <div className={className}>
      <label className="block text-[11px] font-semibold text-black uppercase mb-0.5">
        {label}
        {required && <span className="text-destructive ml-0.5">*</span>}
      </label>
      {children}
      {error && <p className="text-xs text-destructive mt-1">{error}</p>}
    </div>
  );
}

interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

export function FormInput({ error, className, ...props }: FormInputProps) {
  return (
    <input
      className={cn(
        "w-full h-7 px-2 bg-white border text-[13px] transition-all duration-200",
        "placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-[#0d3c68] focus:border-[#0d3c68]",
        error ? "border-red-500 bg-red-50/30" : "border-[#cbd5e1] hover:border-[#94a3b8]",
        className
      )}
      style={{ borderRadius: '2px' }}
      {...props}
    />
  );
}

interface FormSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  error?: boolean;
  options: { value: string; label: string }[];
  placeholder?: string;
}

export function FormSelect({ error, options, placeholder, className, ...props }: FormSelectProps) {
  return (
    <select
      className={cn(
        "w-full h-7 px-2 bg-white border text-[13px] transition-all duration-200 cursor-pointer",
        "focus:outline-none focus:ring-1 focus:ring-[#0d3c68] focus:border-[#0d3c68]",
        error ? "border-red-500 bg-red-50/30" : "border-[#cbd5e1] hover:border-[#94a3b8]",
        className
      )}
      style={{ borderRadius: '2px' }}
      {...props}
    >
      {placeholder && <option value="">{placeholder}</option>}
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}

interface FormTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: boolean;
}

export function FormTextarea({ error, className, ...props }: FormTextareaProps) {
  return (
    <textarea
      className={`w-full px-3 py-2 bg-background border text-sm focus:outline-none focus:ring-1 focus:ring-ring resize-none ${error ? 'border-destructive' : 'border-input'
        } ${className || ''}`}
      style={{ borderRadius: '0' }}
      {...props}
    />
  );
}

interface FormCheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string;
}

export function FormCheckbox({ label, className, ...props }: FormCheckboxProps) {
  return (
    <label className={`flex items-center gap-2 cursor-pointer ${className || ''}`}>
      <input
        type="checkbox"
        className="w-4 h-4 border border-input bg-background focus:ring-1 focus:ring-ring"
        style={{ borderRadius: 'var(--radius)' }}
        {...props}
      />
      <span className="text-sm text-foreground">{label}</span>
    </label>
  );
}

interface FormRadioGroupProps {
  name: string;
  options: { value: string; label: string }[];
  value?: string;
  onChange?: (value: string) => void;
  className?: string;
}

export function FormRadioGroup({ name, options, value, onChange, className }: FormRadioGroupProps) {
  return (
    <div className={`flex flex-wrap gap-4 ${className || ''}`}>
      {options.map((option) => (
        <label key={option.value} className="flex items-center gap-2 cursor-pointer">
          <input
            type="radio"
            name={name}
            value={option.value}
            checked={value === option.value}
            onChange={(e) => onChange?.(e.target.value)}
            className="w-4 h-4 border border-input bg-background focus:ring-1 focus:ring-ring"
          />
          <span className="text-sm text-foreground">{option.label}</span>
        </label>
      ))}
    </div>
  );
}
