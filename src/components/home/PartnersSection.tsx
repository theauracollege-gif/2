import { useEffect, useState } from "react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";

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
  const [api, setApi] = useState<CarouselApi>();

  useEffect(() => {
    if (!api) {
      return;
    }

    // Autoplay functionality
    const interval = setInterval(() => {
      api.scrollNext();
    }, 3000); // Change slide every 3 seconds

    return () => clearInterval(interval);
  }, [api]);

  return (
    <section ref={ref} className="py-16 relative overflow-hidden bg-white border-y border-border/30">
      {/* Subtle Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-50/20 to-transparent"></div>

      <div className="container relative z-10">
        <div className={cn(
          "text-center mb-10 transition-all duration-700",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        )}>
          <h2 className="text-2xl font-semibold text-foreground mb-2">
            Our Recruiting Partners
          </h2>
          <p className="text-muted-foreground">500+ companies hire our graduates</p>
        </div>
        
        <div className="relative max-w-4xl mx-auto">
          <Carousel
            setApi={setApi}
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="ml-0">
              {partners.map((partner, index) => (
                <CarouselItem key={index} className="pl-0 basis-1/3">
                  <div
                    className={cn(
                      "flex items-center justify-center py-3 md:py-4",
                      "transition-all duration-300 hover:scale-105 group",
                      isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                    )}
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    <div className="h-20 w-20 md:h-24 md:w-24 rounded-full bg-white shadow-sm border border-border/40 flex items-center justify-center overflow-hidden">
                      <img
                        src={partner.image}
                        alt={partner.name}
                        className="h-14 w-14 md:h-18 md:w-18 object-contain"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      </div>
    </section>
  );
}
