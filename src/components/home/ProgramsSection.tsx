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
    <section ref={ref} className="py-20 bg-background">
      <div className="container">
        <div className={cn(
          "text-center mb-14 transition-all duration-700",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        )}>
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            Our Programs
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Explore <span className="text-gradient">Hotel Management Programs</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Comprehensive hotel management and culinary programs designed to advance your career in the hotel management industry
          </p>
        </div>

        <div className="space-y-12">
          {programs.map((category) => (
            <div key={category.category}>
              <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
                <Award className="h-5 w-5 text-primary" />
                {category.category} Programs
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 md:gap-6 items-stretch">
                {category.programs.map((program, idx) => (
                  <ProgramCard key={program.path} program={program} index={idx} />
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/programs">
            <Button variant="outline" size="lg">
              View All Programs <ArrowRight className="h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
