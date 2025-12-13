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
  "Taj Hotels", "Marriott", "ITC Hotels", "Oberoi", "Hyatt", 
  "Hilton", "Radisson", "Leela", "Shangri-La", "JW Marriott"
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
        
        <div className="relative max-w-6xl mx-auto">
          <Carousel
            setApi={setApi}
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-2 md:-ml-4">
              {partners.map((partner, index) => (
                <CarouselItem key={index} className="pl-2 md:pl-4 basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/5">
                  <div 
                    className={cn(
                      "flex items-center justify-center h-24 md:h-28 rounded-xl border border-border/30 bg-gradient-to-b from-blue-50 via-blue-50/50 to-white shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105 group",
                      isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                    )}
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    <span className="text-lg md:text-xl font-bold text-muted-foreground/60 group-hover:text-primary transition-colors text-center px-4">
                      {partner}
                    </span>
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
