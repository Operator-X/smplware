import React, { useId } from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  errorText?: string;
  helperText?: string;
}

export default function Input({
  label,
  errorText = "This field is required.",
  helperText,
  className = "",
  onBlur,
  onInput,
  required,
  ...props
}: InputProps) {
  const defaultId = useId();
  const id = props.id || defaultId;
  const errorId = `${id}-error`;
  const helperId = `${id}-helper`;

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const target = e.currentTarget;
    if (!target.checkValidity()) {
      target.setAttribute("aria-invalid", "true");
    } else {
      target.removeAttribute("aria-invalid");
    }
    if (onBlur) onBlur(e);
  };

  const handleInput = (e: any) => {
    const target = e.currentTarget;
    if (target.checkValidity() && target.hasAttribute("aria-invalid")) {
      target.removeAttribute("aria-invalid");
    }
    if (onInput) onInput(e);
  };

  return (
    <div className="flex flex-col w-full mb-5">
      {/* Label - expanded tap target padding */}
      <label
        htmlFor={id}
        className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5 cursor-pointer select-none"
      >
        {label}
        {required && <span className="text-red-500 ml-1" aria-hidden="true">*</span>}
      </label>

      {/* Input container */}
      <div className="relative">
        <input
          id={id}
          required={required}
          className={`form-input block w-full px-4 py-3 text-base text-slate-900 bg-white border border-slate-300 rounded-lg shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 dark:bg-slate-900 dark:text-white dark:border-slate-700 min-h-[48px] ${className}`}
          onBlur={handleBlur}
          onInput={handleInput}
          aria-describedby={
            [
              helperText ? helperId : null,
              errorText ? errorId : null
            ]
              .filter(Boolean)
              .join(" ") || undefined
          }
          {...props}
        />

        {/* Dynamic visual/ARIA error message container */}
        <div
          id={errorId}
          className="error-message hidden items-center mt-1.5 text-sm text-red-600 dark:text-red-400 font-medium"
          role="alert"
        >
          <span className="mr-1.5" aria-hidden="true">❌</span>
          {errorText}
        </div>
      </div>

      {/* Helper support text */}
      {helperText && (
        <p
          id={helperId}
          className="mt-1.5 text-xs text-slate-500 dark:text-slate-400"
        >
          {helperText}
        </p>
      )}
    </div>
  );
}
