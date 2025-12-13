import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  index: number;
}

export function FeatureCard({ icon: Icon, title, description, index }: FeatureCardProps) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <div
      ref={ref}
      className={cn(
        "relative overflow-hidden rounded-xl md:rounded-2xl p-4 md:p-6 border border-border/30 shadow-md transition-all duration-500 hover:-translate-y-2 hover:shadow-xl group",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      )}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Gradient Background - Always Visible */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-50 via-blue-50/50 to-white"></div>
      
      {/* Subtle Glow Effect on Hover */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/5 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

      <div className="relative">
        <div className="h-10 w-10 md:h-12 md:w-12 bg-white/80 rounded-lg md:rounded-xl flex items-center justify-center mb-3 md:mb-4 group-hover:bg-primary group-hover:scale-110 transition-all duration-300 shadow-sm">
          <Icon className="h-5 w-5 md:h-6 md:w-6 text-primary group-hover:text-primary-foreground transition-colors" />
        </div>
        <h3 className="font-semibold text-sm md:text-lg text-foreground mb-1 md:mb-2 line-clamp-2">{title}</h3>
        <p className="text-xs md:text-sm text-muted-foreground leading-relaxed line-clamp-3">{description}</p>
      </div>
    </div>
  );
}

