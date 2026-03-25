"use client";
import { LucideIcon } from "lucide-react";

interface AuthInputProps {
  label: string;
  icon: LucideIcon;
  type: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  rightElement?: React.ReactNode;
}

export default function AuthInput({
  label,
  icon: Icon,
  type,
  placeholder,
  value,
  onChange,
  required = true,
  rightElement
}: AuthInputProps) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center px-1">
        <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] ml-1">
          {label}
        </label>
        {rightElement}
      </div>
      <div className="relative group">
        <Icon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600 group-focus-within:text-blue-500 transition-colors" />
        <input 
          type={type}
          placeholder={placeholder}
          className="w-full bg-[#020617] border border-slate-800 rounded-2xl py-4 pl-12 pr-4 text-white outline-none focus:border-blue-500 transition-all font-medium placeholder:text-slate-700"
          value={value}
          onChange={onChange}
          required={required}
        />
      </div>
    </div>
  );
}