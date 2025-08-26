"use client";
import { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
}

export default function Button({ label, ...props }: ButtonProps) {
  return (
    <button
      {...props}
      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl shadow-md transition"
    >
      {label}
    </button>
  );
}
