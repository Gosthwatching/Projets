import { forwardRef } from 'react';

interface FormSubmitProps {
  children: React.ReactNode;
  disabled?: boolean;
  className?: string;
  onClick?: () => void;
}

export const FormSubmit = forwardRef<HTMLButtonElement, FormSubmitProps>(
  ({ children, disabled = false, className = "", onClick }, ref) => {
    return (
      <button
        ref={ref}
        type="submit"
        disabled={disabled}
        onClick={onClick}
        className={`px-4 py-2 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed text-white rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${className}`}
      >
        {children}
      </button>
    );
  }
);

FormSubmit.displayName = 'FormSubmit';