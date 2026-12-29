"use client";

import { useEffect } from "react";
import { CheckCircle2, X } from "lucide-react";

interface ThankYouModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  message?: string;
  buttonText?: string;
}

export default function ThankYouModal({
  open,
  onClose,
  title = "Thank You!",
  message = "Your submission has been received successfully. Our team will get back to you shortly.",
  buttonText = "Close",
}: ThankYouModalProps) {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/55 backdrop-blur-sm animate-fade-slide-up"
      role="dialog"
      aria-modal="true"
      aria-labelledby="thank-you-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl p-6 sm:p-8 text-center border border-gray-100"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close popup"
          className="absolute top-3.5 right-3.5 p-1.5 rounded-full text-gray-500 hover:text-gray-800 hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-[#2a8bea]"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-[#e8f8f0] flex items-center justify-center">
          <CheckCircle2 className="w-10 h-10 text-emerald-600" />
        </div>

        <h3
          id="thank-you-modal-title"
          className="text-2xl font-bold text-[#00418d] mb-2"
        >
          {title}
        </h3>
        <p className="text-gray-600 text-sm sm:text-base mb-6 leading-relaxed">
          {message}
        </p>

        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center justify-center px-8 py-2.5 rounded-full bg-[#f73c5c] text-white font-semibold hover:bg-[#e12d4d] transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#f73c5c]"
        >
          {buttonText}
        </button>
      </div>
    </div>
  );
}
