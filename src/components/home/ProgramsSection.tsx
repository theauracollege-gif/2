import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Clock, Users, Award } from "lucide-react";

const programs = [
  {
    category: "Postgraduate",
    programs: [
      { name: "MBA", fullName: "Master of Business Administration", duration: "2 Years", path: "/programs/mba" },
      { name: "MCA", fullName: "Master of Computer Applications", duration: "2 Years", path: "/programs/mca" },
      { name: "M.Com", fullName: "Master of Commerce", duration: "2 Years", path: "/programs/mcom" },
      { name: "MA", fullName: "Master of Arts", duration: "2 Years", path: "/programs/ma" },
    ],
  },
  {
    category: "Undergraduate",
    programs: [
      { name: "BBA", fullName: "Bachelor of Business Administration", duration: "3 Years", path: "/programs/bba" },
      { name: "BCA", fullName: "Bachelor of Computer Applications", duration: "3 Years", path: "/programs/bca" },
      { name: "B.Com", fullName: "Bachelor of Commerce", duration: "3 Years", path: "/programs/bcom" },
      { name: "BA", fullName: "Bachelor of Arts", duration: "3 Years", path: "/programs/ba" },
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
            Explore Online <span className="text-gradient">Degree Programs</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Choose from 100+ UGC-entitled programs designed to advance your career
          </p>
        </div>

        <div className="space-y-12">
          {programs.map((category) => (
            <div key={category.category}>
              <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2">
                <Award className="h-5 w-5 text-primary" />
                {category.category} Programs
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {category.programs.map((program) => (
                  <Link
                    key={program.path}
                    to={program.path}
                    className="group bg-card rounded-2xl p-6 card-shadow hover:card-shadow-hover transition-all duration-300 hover:-translate-y-2 border border-border hover:border-primary/30"
                  >
                    <div className="h-12 w-12 hero-gradient rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <span className="text-lg font-bold text-primary-foreground">{program.name.charAt(0)}</span>
                    </div>
                    <h4 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {program.name}
                    </h4>
                    <p className="text-sm text-muted-foreground mb-4">{program.fullName}</p>
                    <div className="flex items-center justify-between text-sm">
                      <span className="flex items-center gap-1 text-muted-foreground">
                        <Clock className="h-4 w-4" /> {program.duration}
                      </span>
                      <span className="text-primary font-medium group-hover:translate-x-1 transition-transform flex items-center gap-1">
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
