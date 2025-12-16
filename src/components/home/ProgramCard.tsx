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
    description?: string;
  };
  index: number;
}

export function ProgramCard({ program, index }: ProgramCardProps) {
  const description =
    program.description ||
    `Learn core concepts of ${program.fullName.toLowerCase()} with hands-on training, industry exposure, and placement support.`;

  return (
    <Link
      to={program.path}
      className="group h-full flex flex-col rounded-2xl border border-border bg-white shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 overflow-hidden"
    >
      {/* Top image */}
      <div className="relative h-32 md:h-36 w-full overflow-hidden">
        <img
          src={program.image}
          alt={program.fullName}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading={index === 0 ? "eager" : "lazy"}
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/10 to-transparent" />
        <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/85 backdrop-blur-sm px-2.5 py-1 text-[10px] font-medium text-slate-800 shadow-sm">
          <Sparkles className="h-3 w-3 text-primary" />
          <span>Featured</span>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col p-4 md:p-5 gap-3">
        <div className="space-y-1">
          <p className="text-xs md:text-[13px] uppercase tracking-[0.16em] text-primary font-semibold">
            {program.name}
          </p>
          <h3 className="text-sm md:text-lg font-semibold text-foreground leading-snug line-clamp-2">
            {program.fullName}
          </h3>
        </div>

        <p className="text-[11px] md:text-sm text-muted-foreground leading-relaxed line-clamp-3">
          {description}
        </p>

        <div className="flex flex-wrap gap-2 mt-auto">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-2.5 py-1 text-[11px] md:text-xs font-medium text-blue-700">
            <GraduationCap className="h-3.5 w-3.5" />
            <span>{program.eligibility}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1 text-[11px] md:text-xs font-medium text-slate-700">
            <Clock className="h-3.5 w-3.5" />
            <span>{program.duration}</span>
          </span>
        </div>

        <div className="pt-1 flex items-center justify-end">
          <span className="inline-flex items-center gap-1 text-xs md:text-[13px] font-semibold text-primary group-hover:text-primary/90">
            View program
            <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
          </span>
        </div>
      </div>
    </Link>
  );
}

