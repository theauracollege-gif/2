import { Link } from "react-router-dom";
import { ArrowRight, Clock, GraduationCap } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";

interface ProgramCardProps {
  program: {
    name: string;
    fullName: string;
    duration: string;
    eligibility: string;
    path: string;
    image: string;
  };
  index: number;
}

export function ProgramCard({ program, index }: ProgramCardProps) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <Link
      ref={ref}
      to={program.path}
      className={cn(
        "group h-full min-h-[280px] md:min-h-[320px] flex flex-col rounded-xl md:rounded-2xl overflow-hidden card-shadow hover:card-shadow-hover transition-all duration-500 hover:-translate-y-2 border border-border hover:border-primary/30 relative bg-muted",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      )}
      style={{
        backgroundImage: `url("${program.image}")`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        transitionDelay: `${index * 100}ms`
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80 z-0"></div>
      <div className="flex-1 flex flex-col p-4 md:p-6 relative z-10">
        <h4 className="text-lg md:text-xl font-bold text-white mb-1 md:mb-2 group-hover:text-primary transition-colors">
          {program.name}
        </h4>
        <p className="text-xs md:text-sm text-white/90 mb-3 md:mb-4 line-clamp-2">{program.fullName}</p>
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between text-xs md:text-sm mb-2 md:mb-3">
          <span className="inline-flex items-center gap-1 rounded-full bg-white/20 backdrop-blur-sm px-2 py-1 text-[10px] md:text-xs text-white">
            <GraduationCap className="h-3 w-3 md:h-3.5 md:w-3.5" />
            {program.eligibility}
          </span>
          <span className="flex items-center gap-1 text-white/90 text-[10px] md:text-sm">
            <Clock className="h-3 w-3 md:h-4 md:w-4" /> {program.duration}
          </span>
        </div>
      </div>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between text-xs md:text-sm pt-1 border-t border-white/20 mt-2 px-4 md:px-6 pb-4 md:pb-6 relative z-10 gap-1 md:gap-0">
        <span className="text-[10px] md:text-xs text-white/80 hidden md:block">On-campus practical training</span>
        <span className="text-white font-medium group-hover:translate-x-1 transition-transform flex items-center gap-1 text-xs md:text-sm">
          Learn More <ArrowRight className="h-3 w-3 md:h-4 md:w-4" />
        </span>
      </div>
    </Link>
  );
}

