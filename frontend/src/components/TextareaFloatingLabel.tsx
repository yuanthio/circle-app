import { Textarea } from "./ui/textarea";
import React from "react";

interface TextareaFloatingLabelProps {
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
}

export function TextareaFloatingLabel({
  label,
  value,
  onChange,
}: TextareaFloatingLabelProps) {
  return (
    <div className="relative w-full">
      <Textarea
        value={value}
        onChange={onChange}
        className="
          peer w-full px-4 pt-6 text-base h-32 border-zinc-500 rounded-lg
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

