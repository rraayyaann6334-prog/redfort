"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";

interface ImageLightboxModalProps {
  image: { src: string; alt: string } | null;
  visible: boolean;
  onClose: () => void;
}

export function ImageLightboxModal({
  image,
  visible,
  onClose,
}: ImageLightboxModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!image) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Project photograph preview"
      onClick={onClose}
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#211D17]/70 backdrop-blur-[2px] transition-opacity duration-250 ease-out ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative max-w-[92vw] md:max-w-[min(65vw,1000px)] bg-[#F8EFE2] p-2 sm:p-3 border border-[#352219]/15 shadow-[0_24px_60px_-20px_rgba(33,29,23,0.45)] transition-all duration-250 ease-out ${
          visible ? "opacity-100 scale-100" : "opacity-0 scale-[0.97]"
        }`}
      >
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close image preview"
          className="absolute -top-3.5 -right-3.5 z-10 w-8 h-8 rounded-full bg-[#F8EFE2] text-[#352219] border border-[#352219]/25 flex items-center justify-center shadow-sm hover:bg-[#352219] hover:text-[#F8EFE2] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#79502D]"
        >
          <X className="w-4 h-4" strokeWidth={1.5} />
        </button>
        <img
          src={image.src}
          alt={image.alt}
          className="block w-auto h-auto max-w-full max-h-[65vh] object-contain mx-auto select-none"
        />
      </div>
    </div>
  );
}
