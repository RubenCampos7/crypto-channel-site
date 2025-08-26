"use client";

import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
}

export default function Card({ children }: CardProps) {
  return (
    <div className="p-6 bg-white rounded-2xl shadow-lg border border-gray-200">
      {children}
    </div>
  );
}
