"use client";

import { CheckCircle } from "lucide-react";
import { createPortal } from "react-dom";
import { useEffect, useState } from "react";

interface SuccessMessageProps {
  title: string;
  message: string;
  buttonText: string;
  onContinue: () => void;
}

export default function SuccessMessage({
  title,
  message,
  buttonText,
  onContinue,
}: SuccessMessageProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/70 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="success-title"
    >
      <div className="w-full max-w-lg rounded-2xl bg-[#173b69] p-7 text-center text-white shadow-2xl sm:p-10">
        <div className="mb-6 flex justify-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-500/20">
            <CheckCircle className="h-12 w-12 text-green-500" />
          </div>
        </div>

        <h2 id="success-title" className="mb-4 text-3xl font-semibold">
          {title}
        </h2>
        <p className="mx-auto mb-8 max-w-md text-gray-300">{message}</p>

        <button
          type="button"
          onClick={onContinue}
          className="rounded-md bg-gradient-to-r from-[#4ECDC4] to-[#2d8a84] px-10 py-3 font-medium text-white hover:opacity-90"
        >
          {buttonText}
        </button>
      </div>
    </div>,
    document.body,
  );
}
