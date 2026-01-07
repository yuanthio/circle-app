import { Input } from "./ui/input";
import React from "react";

interface InputFloatingLabelProps {
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export function InputFloatingLabel({
  label,
  value,
  onChange,
}: InputFloatingLabelProps) {
  return (
    <div className="relative w-full">
      <Input
        value={value}
        onChange={onChange}
        className="
          peer w-full h-14 px-4 pt-4 text-base border-zinc-500 rounded-lg
          placeholder-transparent
        "
        placeholder=" "
      />

      <label
        className="
          absolute left-4 top-1 text-sm text-zinc-400 
          transition-all duration-200 pointer-events-none

          peer-focus:top-1 peer-focus:text-xs peer-focus:text-zinc-300
          peer-placeholder-shown:top-4 peer-placeholder-shown:text-base
          peer-placeholder-shown:text-zinc-500
        "
      >
        {label}
      </label>
    </div>
  );
}


