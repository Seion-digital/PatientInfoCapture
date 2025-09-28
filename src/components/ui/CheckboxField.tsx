import React from 'react';
import { Check } from 'lucide-react';

interface CheckboxFieldProps {
  label: string;
  name: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  className?: string;
}

export function CheckboxField({ 
  label, 
  name, 
  checked, 
  onChange,
  className = ''
}: CheckboxFieldProps) {
  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      <div className="relative">
        <input
          type="checkbox"
          id={name}
          name={name}
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="sr-only"
        />
        <label
          htmlFor={name}
          className={`flex items-center justify-center w-5 h-5 border-2 rounded cursor-pointer transition-all duration-200 ${
            checked
              ? 'bg-blue-600 border-blue-600 text-white'
              : 'bg-white border-gray-300 hover:border-gray-400'
          }`}
        >
          {checked && <Check className="w-3 h-3" />}
        </label>
      </div>
      <label htmlFor={name} className="text-sm text-gray-700 cursor-pointer">
        {label}
      </label>
    </div>
  );
}