import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Clock, Users, Award, ArrowRight, BookOpen, Briefcase } from "lucide-react";

const allPrograms = [
  {
    category: "Hotel Management Programs",
    description: "Comprehensive hospitality and culinary programs",
    programs: [
      {
        name: "DHM",
        fullName: "Diploma in Hotel Management",
        duration: "12 Months",
        fee: "Contact Us",
        path: "/programs/dhm",
        specializations: ["Hotel Operations", "Eligibility: 10th"],
      },
      {
        name: "ADHM",
        fullName: "Advance Diploma in Hotel Management",
        duration: "18 Months",
        fee: "Contact Us",
        path: "/programs/adhm",
        specializations: ["Advanced Hotel Management", "Eligibility: 12th"],
      },
      {
        name: "PGDHM",
        fullName: "P.G. Diploma in Hotel Management",
        duration: "12 Months",
        fee: "Contact Us",
        path: "/programs/pgdhm",
        specializations: ["Postgraduate Level", "Eligibility: Any Degree"],
      },
      {
        name: "DFP",
        fullName: "Diploma in Food Production",
        duration: "12 Months",
        fee: "Contact Us",
        path: "/programs/dfp",
        specializations: ["Culinary Arts", "Eligibility: 10th"],
      },
      {
        name: "DB",
        fullName: "Diploma in Bartending",
        duration: "12 Months",
        fee: "Contact Us",
        path: "/programs/db",
        specializations: ["Beverage Management", "Eligibility: 10th"],
      },
    ],
  },
];

const Programs = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="hero-gradient text-primary-foreground py-20">
        <div className="container">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Programs</h1>
            <p className="text-xl opacity-90">
              Comprehensive hotel management and hospitality programs designed to shape your career in the hospitality industry. 
              Practical training, industry-relevant curriculum, and placement support included.
            </p>
          </div>
        </div>
      </section>

      {/* Programs List */}
      <section className="py-20 bg-background">
        <div className="container space-y-16">
          {allPrograms.map((category, idx) => (
            <div key={idx}>
              <div className="mb-8">
                <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">{category.category}</h2>
                <p className="text-muted-foreground">{category.description}</p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.programs.map((program) => (
                  <div
                    key={program.path}
                    className="bg-card rounded-2xl p-6 card-shadow hover:card-shadow-hover transition-all duration-300 hover:-translate-y-1 border border-border group"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="h-14 w-14 hero-gradient rounded-xl flex items-center justify-center">
                        <BookOpen className="h-7 w-7 text-primary-foreground" />
                      </div>
                      <span className="px-3 py-1 bg-accent/10 text-accent text-sm font-medium rounded-full">
                        {program.duration}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                      {program.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-4">{program.fullName}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {program.specializations.slice(0, 3).map((spec, i) => (
                        <span key={i} className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-md">
                          {spec}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <div>
                        <span className="text-xs text-muted-foreground">Total Fee</span>
                        <div className="text-lg font-bold text-primary">{program.fee}</div>
                      </div>
                      <Link to={program.path}>
                        <Button variant="outline" size="sm">
                          View Details <ArrowRight className="h-4 w-4" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-muted/50">
        <div className="container text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            Need Help Choosing a Program?
          </h2>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            Our academic counselors can help you find the perfect program based on your goals and background.
          </p>
          <Link to="/contact">
            <Button size="lg">Talk to a Counselor</Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default Programs;
