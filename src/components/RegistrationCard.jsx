import React from "react";
import { ExternalLink, QrCode } from "lucide-react";
import { CONFIG } from "../config";

export default function RegistrationCard() {
  return (
    <section className="w-full max-w-md mx-auto px-4 mb-16 md:mb-20 animate-fade-in-up [animation-delay:400ms]">
      <div className="glass-card rounded-3xl p-5 sm:p-8 relative overflow-hidden group shadow-[0_15px_40px_-15px_rgba(255,94,0,0.1)] border-kesari/25 hover:border-kesari/40 transition-all duration-300">
        
        {/* Subtle background decorative shapes inside the card */}
        <div className="absolute -top-12 -right-12 w-28 h-28 rounded-full bg-gold/10 blur-xl pointer-events-none" />
        <div className="absolute -bottom-12 -left-12 w-28 h-28 rounded-full bg-kesari/10 blur-xl pointer-events-none" />
        
        {/* Card Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center p-2.5 rounded-2xl bg-gradient-to-br from-gold/20 to-kesari/20 text-marigold border border-kesari/20 mb-3">
            <QrCode className="w-6 h-6" />
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-800 tracking-tight">
            नोंदणी प्रक्रिया
          </h2>
          <div className="h-[2px] w-12 bg-gradient-to-r from-kesari to-gold mx-auto mt-2" />
        </div>

        {/* Scan instruction (above QR code) */}
        <p className="text-center font-semibold text-gray-700 text-sm sm:text-base mb-4 font-poppins">
          नोंदणीसाठी QR Code स्कॅन करा
        </p>

        {/* QR Code Container (Responsive sizing) */}
        <div className="relative mx-auto w-48 h-48 sm:w-60 sm:h-60 md:w-64 md:h-64 bg-white rounded-2xl p-2.5 sm:p-4 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 flex items-center justify-center transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_12px_40px_rgba(255,94,0,0.08)] mb-4">
          
          {/* Saffron/Gold corner accents */}
          <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-kesari rounded-tl" />
          <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-kesari rounded-tr" />
          <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-kesari rounded-bl" />
          <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-kesari rounded-br" />

          {/* QR Code Image */}
          <img 
            src={CONFIG.qrCodeImagePath} 
            alt="नोंदणी QR Code"
            className="w-full h-full object-contain rounded-lg"
            loading="lazy"
          />

          {/* Centered Saffron/Gold Lotus to cover dinosaur (Responsive sizing) */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-0.5 sm:p-1 rounded-xl shadow-md border border-kesari/15 flex items-center justify-center w-10 h-10 sm:w-14 sm:h-14">
            <svg viewBox="0 0 24 24" className="w-8 h-8 sm:w-11 sm:h-11" xmlns="http://www.w3.org/2000/svg">
              <path d="M12,21.5C10.8,21.5 5,18.5 5,14C5,11 7,9 9,8C8.5,9.5 8.5,11.5 9.5,13C10.5,14.5 12,15 12,15C12,15 13.5,14.5 14.5,13C15.5,11.5 15.5,9.5 15,8C17,9 19,11 19,14C19,18.5 13.2,21.5 12,21.5Z" fill="#FF9933" />
              <path d="M12,17C12,17 9.5,15.5 8.5,13.5C7.5,11.5 8,9 9,7.5C9,7.5 10.5,9 11,10.5C11.5,12 12,13 12,13C12,13 12.5,12 13,10.5C13.5,9 15,7.5 15,7.5C16,9 16.5,11.5 15.5,13.5C14.5,15.5 12,17 12,17Z" fill="#FF5E00" />
              <path d="M12,13.5C12,13.5 10.5,12 10,10C9.5,8 10.5,5.5 12,3C13.5,5.5 14.5,8 14,10C13.5,12 12,13.5 12,13.5Z" fill="#FFD700" />
            </svg>
          </div>
        </div>

        {/* OR Text for mobile friendliness */}
        <div className="text-center my-4">
          <span className="text-xs text-gray-400 font-medium font-poppins uppercase bg-transparent px-2 relative z-10">
            किंवा खालील बटणावर क्लिक करा
          </span>
          <div className="h-[1px] w-full bg-gray-200/60 -mt-2" />
        </div>

        {/* Call to Action Button */}
        <div className="w-full mt-2">
          <a
            href={CONFIG.googleFormUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 sm:py-4 px-5 sm:px-6 rounded-2xl bg-gradient-to-r from-kesari to-marigold hover:from-marigold hover:to-[#E04D00] text-white font-bold text-sm sm:text-base md:text-lg flex items-center justify-center gap-2 border border-marigold/30 shadow-[0_8px_20px_-6px_rgba(255,94,0,0.4)] hover:shadow-[0_12px_24px_rgba(255,94,0,0.6)] transition-all duration-300 hover:-translate-y-0.5 animate-pulse-glow"
          >
            नोंदणी करा
            <ExternalLink className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
          </a>
        </div>

        {/* WhatsApp Group Join Button */}
        <div className="w-full mt-3">
          <a
            href={CONFIG.whatsappGroupUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2.5 sm:py-3.5 px-5 sm:px-6 rounded-2xl bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2 border border-green-500/20 shadow-[0_8px_16px_-6px_rgba(37,211,102,0.3)] hover:shadow-[0_12px_20px_rgba(37,211,102,0.4)] transition-all duration-300 hover:-translate-y-0.5"
          >
            <svg 
              className="w-4.5 h-4.5 sm:w-5 sm:h-5 fill-current shrink-0" 
              viewBox="0 0 24 24" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M12.004 0C5.378 0 .004 5.373.004 12c0 2.112.55 4.17 1.59 6.002L.004 24l6.14-1.61c1.776.969 3.774 1.48 5.86 1.48 6.626 0 12-5.373 12-12s-5.374-12-12-12zm6.07 17.05c-.25.7-1.44 1.28-2.01 1.34-.5.05-1.13.08-3.11-.74-2.53-1.04-4.14-3.6-4.27-3.77-.13-.17-1.11-1.48-1.11-2.83 0-1.35.7-2.01.95-2.28.25-.26.54-.33.72-.33h.52c.16 0 .37-.06.57.42.21.5.72 1.76.78 1.88.06.12.1.26.02.43-.08.17-.18.28-.3.43-.12.14-.26.32-.37.43-.12.13-.25.27-.11.51.14.24.62 1.02 1.33 1.65.91.81 1.68 1.06 1.92 1.18.24.12.38.1.52-.06.14-.17.61-.71.77-.95.16-.24.33-.2.55-.12.22.08 1.41.67 1.65.79.24.12.4.18.46.28.06.1.06.58-.19 1.28z"/>
            </svg>
            WhatsApp ग्रुपमध्ये सामील व्हा
          </a>
        </div>

        {/* Helper Note */}
        <p className="text-center text-[11px] sm:text-xs text-gray-500 mt-4 leading-normal font-poppins">
          * नोंदणी पूर्णपणे मोफत असून ती गुगल फॉर्मद्वारे (Google Form) केली जाईल.
        </p>

      </div>
    </section>
  );
}
