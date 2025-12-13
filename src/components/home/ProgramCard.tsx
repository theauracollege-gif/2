import { Link } from "react-router-dom";
import { ArrowRight, Clock, GraduationCap, Sparkles } from "lucide-react";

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
  return (
    <Link
      to={program.path}
      className="group h-full min-h-[340px] md:min-h-[380px] flex flex-col rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 border border-border/50 hover:border-primary/50 relative bg-muted"
      style={{
        backgroundImage: `url("${program.image}")`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Enhanced Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/65 to-black/85 group-hover:from-black/70 group-hover:via-black/60 group-hover:to-black/80 transition-all duration-500 z-0"></div>
      
      {/* Shine Effect on Hover */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 z-10"></div>
      
      {/* Content */}
      <div className="flex-1 flex flex-col p-5 md:p-6 relative z-20">
        {/* Badge */}
        <div className="inline-flex items-center gap-1.5 self-start mb-3 px-3 py-1.5 rounded-full bg-primary/20 backdrop-blur-md border border-primary/30">
          <Sparkles className="h-3.5 w-3.5 text-primary" />
          <span className="text-xs font-semibold text-primary">Featured</span>
        </div>

        {/* Program Name */}
        <h4 className="text-xl md:text-2xl font-bold text-white mb-2 group-hover:text-primary transition-colors duration-300 leading-tight">
          {program.name}
        </h4>
        
        {/* Full Name */}
        <p className="text-sm md:text-base text-white/95 mb-4 md:mb-5 line-clamp-2 leading-relaxed font-medium">
          {program.fullName}
        </p>

        {/* Info Badges */}
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/15 backdrop-blur-sm px-3 py-1.5 text-xs font-medium text-white border border-white/20 group-hover:bg-primary/30 group-hover:border-primary/50 transition-all">
            <GraduationCap className="h-3.5 w-3.5" />
            {program.eligibility}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/15 backdrop-blur-sm px-3 py-1.5 text-xs font-medium text-white border border-white/20 group-hover:bg-blue-500/30 group-hover:border-blue-500/50 transition-all">
            <Clock className="h-3.5 w-3.5" />
            {program.duration}
          </span>
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-20 border-t border-white/20 bg-black/20 backdrop-blur-sm">
        <div className="flex items-center justify-between px-5 md:px-6 py-4 md:py-5">
          <span className="text-xs text-white/70 hidden md:block font-medium">
            Practical Training
          </span>
          <span className="text-white font-semibold group-hover:text-primary transition-colors flex items-center gap-2 text-sm md:text-base">
            Learn More
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </span>
        </div>
      </div>
    </Link>
  );
}

