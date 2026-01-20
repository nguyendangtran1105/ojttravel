'use client';

import { useId } from 'react';

export const Input = ({
  label,
  type = 'text',
  name,
  value,
  onChange,
  onBlur,
  placeholder,
  required,
  error,
}) => {
  const id = useId();
  return (
    <div className="space-y-1.5 text-sm text-slate-200">
      {label && (
        <label htmlFor={id} className="block font-semibold text-slate-100">
          {label}
        </label>
      )}
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        required={required}
        className={`w-full rounded-md border border-slate-600 bg-slate-900/70 px-3 py-2 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-orange-400 ${
          error ? 'border-red-400 focus:ring-red-400' : ''
        }`}
      />
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
};

