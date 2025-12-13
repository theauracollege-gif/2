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
      },
      {
        name: "ADHM",
        fullName: "Advance Diploma in Hotel Management",
        duration: "18 Months",
        eligibility: "12th",
        path: "/programs/adhm",
        image: "/Advance Diploma in Hotel Management.avif",
      },
      {
        name: "PGDHM",
        fullName: "P.G. Diploma in Hotel Management",
        duration: "12 Months",
        eligibility: "Any Degree",
        path: "/programs/pgdhm",
        image: "/P.G. Diploma in Hotel Management.avif",
      },
      {
        name: "DFP",
        fullName: "Diploma in Food Production",
        duration: "12 Months",
        eligibility: "10th",
        path: "/programs/dfp",
        image: "/Diploma in Food Production.avif",
      },
      {
        name: "DB",
        fullName: "Diploma in Bartending",
        duration: "12 Months",
        eligibility: "10th",
        path: "/programs/db",
        image: "/Diploma in Bartending.avif",
      },
    ],
  },
];

export function ProgramsSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <section 
      ref={ref} 
      className="py-16 md:py-24 relative overflow-hidden"
      style={{
        backgroundImage: 'url("/programs-background.jpeg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-white/50 to-white/60 z-0"></div>

      <div className="container relative z-10">
        {/* Programs Grid */}
        <div className="space-y-8">
          {programs.map((category) => (
            <div key={category.category} className="space-y-6">
              <div 
                className={cn(
                  "flex items-center justify-center gap-3 mb-8 transition-all duration-700",
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                )}
              >
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-border to-transparent"></div>
                <div className="flex items-center gap-2 px-4 py-2 bg-muted rounded-full">
                  <Award className="h-5 w-5 text-primary" />
                  <h3 className="text-lg md:text-xl font-semibold text-foreground">
                    {category.category} Programs
                  </h3>
                </div>
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-border to-transparent"></div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 md:gap-8 items-stretch">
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

        {/* CTA Section */}
        <div className="text-center mt-12 md:mt-16">
          <Link to="/programs">
            <Button 
              size="lg" 
              className="group relative overflow-hidden bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-600/90 text-white border-0 px-8 py-6 text-base font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <span className="relative z-10 flex items-center gap-2">
                View All Programs
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
