import React from "react";
import Background from "./components/Background";
import Header from "./components/Header";
import EventDetails from "./components/EventDetails";
import RegistrationCard from "./components/RegistrationCard";

export default function App() {
  return (
    <>
      {/* Dynamic, culturally-rooted background */}
      <Background />

      {/* Main container holding content */}
      <main className="min-h-screen flex flex-col justify-between items-center relative z-10 px-4 py-8">
        
        {/* Empty top spacing for balanced layout */}
        <div className="hidden md:block h-4" />

        {/* Content sections */}
        <div className="w-full flex flex-col items-center">
          {/* Title & Slogan */}
          <Header />

          {/* Event Details Card Row */}
          <EventDetails />

          {/* Core Registration Interface (QR + Link Button) */}
          <RegistrationCard />
        </div>

        {/* Footer */}
        <footer className="w-full text-center mt-auto py-6 font-poppins">
          <div className="flex items-center justify-center gap-3 opacity-60 max-w-xs mx-auto mb-2">
            <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-kesari" />
            <div className="w-1.5 h-1.5 rotate-45 bg-marigold" />
            <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-kesari" />
          </div>
          <p className="text-xs text-gray-500 font-medium">
            © २०२६ माधव नगर युवा सम्मेलन. सर्व हक्क राखीव.
          </p>
          <p className="text-[10px] text-marigold font-semibold tracking-wider uppercase mt-1">
            समर्थ भारत • सशक्त भारत
          </p>
        </footer>

      </main>
    </>
  );
}
