import { forwardRef } from 'react';

interface FormInputTextProps {
  label?: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  className?: string;
}

export const FormInputText = forwardRef<HTMLInputElement, FormInputTextProps>(
  ({ label, placeholder, value, onChange, required = false, className = "" }, ref) => {
    return (
      <div className={`mb-4 ${className}`}>
        {label && (
          <label f className="block text-sm font-medium text-gray-700 mb-1">
            {label} {required && <span className="text-red-500">*</span>}
          </label>
        )}
        <input
          ref={ref}
          type="text"
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>
    );
  }
);

FormInputText.displayName = 'FormInputText';