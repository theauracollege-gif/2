import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";

const partners = [
  "Taj Hotels", "Marriott", "ITC Hotels", "Oberoi", "Hyatt", 
  "Hilton", "Radisson", "Leela", "Shangri-La", "JW Marriott"
];

export function PartnersSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <section ref={ref} className="py-16 bg-card border-y border-border">
      <div className="container">
        <div className={cn(
          "text-center mb-10 transition-all duration-700",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        )}>
          <h2 className="text-2xl font-semibold text-foreground mb-2">
            Our Recruiting Partners
          </h2>
          <p className="text-muted-foreground">500+ companies hire our graduates</p>
        </div>
        
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="text-xl md:text-2xl font-bold text-muted-foreground/50 hover:text-primary transition-colors cursor-default"
            >
              {partner}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
