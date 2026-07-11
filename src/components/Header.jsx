import React from "react";
import { CONFIG } from "../config";

export default function Header() {
  return (
    <header className="w-full text-center px-4 max-w-4xl mx-auto mt-8 md:mt-12 mb-8 animate-fade-in-up">
      {/* Small top tagline / welcome */}
      <span className="inline-block text-xs md:text-sm font-semibold tracking-[0.2em] text-marigold uppercase mb-2">
        ॥ राष्ट्राय स्वाहा, इदं न मम ॥
      </span>

      {/* Main Title */}
      <h1 className="font-yatra text-4xl sm:text-5xl md:text-6.5xl leading-tight text-gradient-kesari drop-shadow-sm select-text">
        {CONFIG.event.title}
      </h1>

      {/* Elegant Cultural Separator */}
      <div className="flex items-center justify-center gap-4 my-4 opacity-80">
        <div className="h-[2px] w-12 sm:w-20 bg-gradient-to-r from-transparent to-gold" />
        <div className="w-2.5 h-2.5 rotate-45 border-2 border-marigold bg-gold shadow-sm animate-pulse" />
        <div className="w-1.5 h-1.5 rotate-45 bg-kesari" />
        <div className="w-2.5 h-2.5 rotate-45 border-2 border-marigold bg-gold shadow-sm animate-pulse" />
        <div className="h-[2px] w-12 sm:w-20 bg-gradient-to-l from-transparent to-gold" />
      </div>

      {/* Slogan / Marathi Description */}
      <p className="text-base sm:text-lg md:text-xl font-medium text-gray-700 leading-relaxed max-w-2xl mx-auto px-2 select-text font-poppins">
        “{CONFIG.event.description}”
      </p>
    </header>
  );
}
