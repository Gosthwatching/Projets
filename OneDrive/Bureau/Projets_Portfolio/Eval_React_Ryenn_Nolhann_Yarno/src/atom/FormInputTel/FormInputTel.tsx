import { forwardRef } from 'react';

interface FormInputTelProps {
  label?: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  className?: string;
  pattern?: string;
}

export const FormInputTel = forwardRef<HTMLInputElement, FormInputTelProps>(
  ({ label, placeholder, value, onChange, required = false, className = "", pattern }, ref) => {
    return (
      <div className={`mb-4 ${className}`}>
        {label && (
          <label htmlFor={label} className="block text-sm font-medium text-gray-700 mb-1">
            {label} {required && <span className="text-red-500">*</span>}
          </label>
        )}
        <input
          id={label}
          ref={ref}
          type="tel"
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          pattern={pattern}
          required={required}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>
    );
  }
);

FormInputTel.displayName = 'FormInputTel';