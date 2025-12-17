import { useEffect, useState } from "react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";

const partners = [
  { name: "Taj Hotels", image: "/partner-taj.png" },
  { name: "Marriott", image: "/partner-marriott.png" },
  { name: "ITC Hotels", image: "/partner-itc-hotels.jpg" },
  { name: "Oberoi", image: "/partner-oberoi.jpg" },
  { name: "Hyatt", image: "/partner-hyatt.png" },
  { name: "Hilton", image: "/partner-hilton.png" },
  { name: "Radisson", image: "/partner-radisson.png" },
  { name: "Leela", image: "/partner-leela.jpg" },
  { name: "Shangri-La", image: "/partner-shangri-la.png" },
  { name: "JW Marriott", image: "/partner-jw-marriott.png" },
];

export function PartnersSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <section
      ref={ref}
      className="py-10 md:py-12 relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50 border-y border-border/40"
    >
      {/* Subtle Background Accent */}
      <div className="pointer-events-none absolute inset-x-0 -top-32 h-64 bg-[radial-gradient(circle_at_top,_rgba(37,99,235,0.09),_transparent_60%)]" />

      <div className="container relative z-10">
        {/* Section Header */}
        <div
          className={cn(
            "mx-auto max-w-3xl text-center mb-6 md:mb-8 transition-all duration-700",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50/60 px-3 py-1 text-xs font-medium text-blue-700 mb-4">
            Proven industry network
          </span>
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-slate-900 mb-3">
            Our Recruiting Partners
          </h2>
          <p className="text-sm md:text-base text-muted-foreground">
            Graduates from Aura College are placed across leading luxury hotel chains and hospitality brands
            in India and abroad.
          </p>
        </div>

        {/* Grid of Partner Logos */}
        <div
          className={cn(
            "relative max-w-5xl mx-auto mt-2 grid gap-3 sm:gap-4 md:gap-5",
            "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4"
          )}
        >
          {partners.map((partner, index) => (
            <div
              key={partner.name}
              className={cn(
                "flex flex-col items-center justify-center py-2",
                "transition-all duration-300 group",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
              )}
              style={{ transitionDelay: `${index * 70}ms` }}
            >
              <div className="w-28 h-16 md:w-32 md:h-18 rounded-xl bg-white/90 border border-border/40 shadow-sm flex items-center justify-center overflow-hidden group-hover:shadow-md group-hover:border-blue-200 transition-all duration-300">
                <img
                  src={partner.image}
                  alt={partner.name}
                  className="max-h-10 md:max-h-12 w-auto object-contain transition-all duration-300"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <span className="mt-3 text-xs md:text-sm font-medium text-slate-700/90 text-center">
                {partner.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
