import React from "react";
import { Calendar, Clock, MapPin } from "lucide-react";
import { CONFIG } from "../config";

export default function EventDetails() {
  const detailItems = [
    {
      icon: <Calendar className="w-6 h-6 text-marigold" />,
      label: "दिनांक",
      value: CONFIG.event.date,
      glowColor: "group-hover:shadow-[0_0_15px_rgba(255,153,51,0.2)]",
    },
    {
      icon: <Clock className="w-6 h-6 text-marigold" />,
      label: "वेळ",
      value: CONFIG.event.time,
      glowColor: "group-hover:shadow-[0_0_15px_rgba(255,215,0,0.25)]",
    },
    {
      icon: <MapPin className="w-6 h-6 text-marigold animate-bounce" style={{ animationDuration: '3s' }} />,
      label: "स्थळ",
      value: CONFIG.event.venue,
      glowColor: "group-hover:shadow-[0_0_15px_rgba(19,136,8,0.15)]",
    },
  ];

  return (
    <section className="w-full max-w-4xl mx-auto px-4 mb-10 md:mb-12 animate-fade-in-up [animation-delay:200ms]">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {detailItems.map((item, index) => (
          <div 
            key={index} 
            className={`group glass-card rounded-2xl p-5 md:p-6 transition-all duration-300 hover:-translate-y-1 hover:border-kesari/40 ${item.glowColor} flex flex-row md:flex-col items-center md:text-center text-left gap-4 md:gap-3`}
          >
            {/* Icon container with background glow */}
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-gold/10 to-kesari/20 border border-kesari/20 shadow-sm shrink-0 group-hover:scale-110 transition-transform duration-300">
              {item.icon}
            </div>
            
            {/* Label and value */}
            <div className="flex-1 md:flex-initial">
              <span className="block text-xs font-semibold tracking-wider text-gray-500 uppercase font-poppins">
                {item.label}
              </span>
              <span className="block mt-1 text-base md:text-lg font-bold text-gray-800 leading-tight">
                {item.value}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
