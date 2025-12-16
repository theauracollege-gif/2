import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Award } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";
import { ProgramCard } from "./ProgramCard";

const programs = [
  {
    category: "Hotel Management",
    programs: [
      {
        name: "DHM",
        fullName: "Diploma in Hotel Management",
        duration: "12 Months",
        eligibility: "10th",
        path: "/programs/dhm",
        image: "/Diploma in Hotel Management.avif",
        badge: "ENROLLMENT",
        date: "Jan 15",
        status: "Accepting Applications",
        description: "Comprehensive curriculum covering hotel operations, front office management, housekeeping, and food & beverage service. Students will develop their hospitality skills while learning industry-standard practices.",
        avatars: 3,
        comments: 24,
        modules: 18,
        students: 156,
      },
      {
        name: "ADHM",
        fullName: "Advance Diploma in Hotel Management",
        duration: "18 Months",
        eligibility: "12th",
        path: "/programs/adhm",
        image: "/Advance Diploma in Hotel Management.avif",
        badge: "ACTIVE",
        date: "Dec 8",
        status: "In Progress",
        description: "Advanced hotel management program covering strategic operations, revenue management, and leadership skills. Master hospitality management principles and develop a professional portfolio that stands out in the industry.",
        avatars: 2,
        comments: 42,
        modules: 32,
        students: 234,
      },
      {
        name: "PGDHM",
        fullName: "P.G. Diploma in Hotel Management",
        duration: "12 Months",
        eligibility: "Any Degree",
        path: "/programs/pgdhm",
        image: "/P.G. Diploma in Hotel Management.avif",
        badge: "ENROLLMENT",
        date: "Feb 3",
        status: "Limited Seats",
        description: "Post-graduate program focusing on advanced hotel management, strategic planning, and business development. Explore leadership principles, sustainable practices, and global hospitality trends for senior roles.",
        avatars: 4,
        comments: 18,
        modules: 25,
        students: 89,
      },
      {
        name: "DFP",
        fullName: "Diploma in Food Production",
        duration: "12 Months",
        eligibility: "10th",
        path: "/programs/dfp",
        image: "/Diploma in Food Production.avif",
        badge: "INTENSIVE",
        date: "Jan 22",
        description: "Intensive training in culinary arts and food production. Learn cooking techniques, menu planning, and kitchen management to create exceptional culinary experiences that guests love.",
        avatars: 2,
        comments: 31,
        modules: 22,
        students: 142,
      },
      {
        name: "DB",
        fullName: "Diploma in Bartending",
        duration: "12 Months",
        eligibility: "10th",
        path: "/programs/db",
        image: "/Diploma in Bartending.avif",
        badge: "WORKSHOP",
        date: "Dec 15",
        description: "Master mixology, cocktail creation, and bar management techniques. Work with industry-standard tools and create professional beverage experiences for various hospitality settings.",
        avatars: 3,
        comments: 28,
        modules: 20,
        students: 118,
      },
    ],
  },
];

export function ProgramsSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <section 
      ref={ref} 
      className="py-16 md:py-24 relative overflow-hidden bg-gradient-to-b from-blue-50/40 via-white to-white"
    >
      {/* Decorative background accents */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -right-24 h-40 w-40 rounded-full bg-blue-100/40 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-40 w-40 rounded-full bg-sky-100/40 blur-3xl" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-200/60 to-transparent" />
      </div>

      <div className="container relative z-10">
        {/* Section header with badge, title and description */}
        <div
          className={cn(
            "mb-10 md:mb-12 text-center space-y-3 transition-all duration-700",
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          )}
        >
          <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/95 backdrop-blur-md shadow-sm border border-gray-100">
            <span className="inline-flex h-7 w-7 md:h-8 md:w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Award className="h-3.5 w-3.5 md:h-4 md:w-4" />
            </span>
            <span className="text-xs md:text-sm font-semibold text-foreground tracking-[0.12em] uppercase">
              Hotel Management Programs
            </span>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground">
            Choose the right program for your hospitality career
          </h2>
          <p className="max-w-2xl mx-auto text-xs md:text-sm text-muted-foreground">
            From foundational diplomas to advanced specializations, explore industry-aligned hotel management programs
            with strong practical training and placement support.
          </p>
        </div>

        {/* Programs Grid */}
        <div className="space-y-8">
          {programs.map((category) => (
            <div key={category.category} className="space-y-6">
              <div className="sr-only">{category.category}</div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 items-stretch">
                {category.programs.map((program, idx) => (
                  <div
                    key={program.path}
                    className={cn(
                      "transition-all duration-700",
                      isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-12 scale-95"
                    )}
                    style={{ transitionDelay: `${idx * 100}ms` }}
                  >
                    <ProgramCard program={program} index={idx} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
