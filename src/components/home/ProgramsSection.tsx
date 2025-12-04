import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Clock, Award, GraduationCap } from "lucide-react";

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
  return (
    <section className="py-20 bg-background">
      <div className="container">
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            Our Programs
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Explore <span className="text-gradient">Hotel Management Programs</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Comprehensive hospitality and culinary programs designed to advance your career in the hospitality industry
          </p>
        </div>

        <div className="space-y-12">
          {programs.map((category) => (
            <div key={category.category}>
              <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
                <Award className="h-5 w-5 text-primary" />
                {category.category} Programs
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 items-stretch">
                {category.programs.map((program) => (
                  <Link
                    key={program.path}
                    to={program.path}
                    className="group h-full min-h-[320px] flex flex-col rounded-2xl overflow-hidden card-shadow hover:card-shadow-hover transition-all duration-300 hover:-translate-y-2 border border-border hover:border-primary/30 relative bg-muted"
                    style={{
                      backgroundImage: `url("${program.image}")`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      backgroundRepeat: 'no-repeat',
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80 z-0"></div>
                    <div className="flex-1 flex flex-col p-6 relative z-10">
                      <h4 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">
                        {program.name}
                      </h4>
                      <p className="text-sm text-white/90 mb-4">{program.fullName}</p>
                      <div className="flex items-center justify-between text-xs md:text-sm mb-3">
                        <span className="inline-flex items-center gap-1 rounded-full bg-white/20 backdrop-blur-sm px-2 py-1 text-[11px] md:text-xs text-white">
                          <GraduationCap className="h-3.5 w-3.5" />
                          Eligibility: {program.eligibility}
                        </span>
                        <span className="flex items-center gap-1 text-white/90">
                          <Clock className="h-4 w-4" /> {program.duration}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm pt-1 border-t border-white/20 mt-2 px-6 pb-6 relative z-10">
                      <span className="text-xs text-white/80">On-campus practical training</span>
                      <span className="text-white font-medium group-hover:translate-x-1 transition-transform flex items-center gap-1 text-sm">
                        Learn More <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </Link>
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
