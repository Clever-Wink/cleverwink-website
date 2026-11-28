"use client";
import { useEffect, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { sendGAEvent } from "@next/third-parties/google";
import { CONTACT_WHATSAPP, WHATSAPP_TEXT } from "@/lib/contact";

export default function WhatsAppButton() {
  const [show, setShow] = useState(false);

  // appears a moment after the page loads, so it doesn't compete with the hero
  useEffect(() => {
    const t = setTimeout(() => setShow(true), 1500);
    return () => clearTimeout(t);
  }, []);

  // no valid number yet (still the placeholder)? show nothing instead of a broken link
  if (!/^\d{8,15}$/.test(CONTACT_WHATSAPP)) return null;

  return (
    <a
      href={`https://wa.me/${CONTACT_WHATSAPP}?text=${encodeURIComponent(WHATSAPP_TEXT)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with CLEVER WINK on WhatsApp"
      onClick={() => sendGAEvent("event", "whatsapp_click", { location: "floating_button" })}
      className={`group fixed right-4 z-40 bottom-[calc(1rem+env(safe-area-inset-bottom))] transition-all duration-500 md:right-5 md:bottom-[calc(1.25rem+env(safe-area-inset-bottom))] ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      {/* label that slides out on hover (desktop) */}
      

      <span className="relative grid size-11 md:size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-8px_rgba(37,211,102,0.7)] transition-transform duration-300 group-hover:scale-110 group-focus-visible:ring-4 group-focus-visible:ring-white/60">
        {/* soft pulse ring, off for reduced motion */}
        <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/50 [animation-duration:2.5s] motion-reduce:animate-none" />
        <FaWhatsapp className="size-8" />
      </span>
    </a>
  );
}