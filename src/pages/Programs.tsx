import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Clock, Users, Award, ArrowRight, BookOpen, Briefcase } from "lucide-react";

const allPrograms = [
  {
    category: "Postgraduate Programs",
    description: "Advance your career with our master's degrees",
    programs: [
      { name: "MBA", fullName: "Master of Business Administration", duration: "2 Years", fee: "₹1,20,000", path: "/programs/mba", specializations: ["Finance", "Marketing", "HR", "Operations"] },
      { name: "MCA", fullName: "Master of Computer Applications", duration: "2 Years", fee: "₹1,00,000", path: "/programs/mca", specializations: ["AI/ML", "Cloud Computing", "Cybersecurity"] },
      { name: "M.Com", fullName: "Master of Commerce", duration: "2 Years", fee: "₹80,000", path: "/programs/mcom", specializations: ["Accounting", "Finance", "Banking"] },
      { name: "MA", fullName: "Master of Arts", duration: "2 Years", fee: "₹70,000", path: "/programs/ma", specializations: ["English", "Economics", "Political Science"] },
      { name: "MSc", fullName: "Master of Science", duration: "2 Years", fee: "₹90,000", path: "/programs/msc", specializations: ["Data Science", "Mathematics", "Physics"] },
    ],
  },
  {
    category: "Undergraduate Programs",
    description: "Start your academic journey with our bachelor's degrees",
    programs: [
      { name: "BBA", fullName: "Bachelor of Business Administration", duration: "3 Years", fee: "₹90,000", path: "/programs/bba", specializations: ["General Management", "Marketing", "Finance"] },
      { name: "BCA", fullName: "Bachelor of Computer Applications", duration: "3 Years", fee: "₹85,000", path: "/programs/bca", specializations: ["Programming", "Web Development", "Database"] },
      { name: "B.Com", fullName: "Bachelor of Commerce", duration: "3 Years", fee: "₹60,000", path: "/programs/bcom", specializations: ["Accounting", "Taxation", "Finance"] },
      { name: "BA", fullName: "Bachelor of Arts", duration: "3 Years", fee: "₹50,000", path: "/programs/ba", specializations: ["English", "History", "Sociology"] },
      { name: "BSc", fullName: "Bachelor of Science", duration: "3 Years", fee: "₹70,000", path: "/programs/bsc", specializations: ["IT", "Mathematics", "Statistics"] },
    ],
  },
  {
    category: "Diploma Programs",
    description: "Skill-focused short-term programs",
    programs: [
      { name: "PGDM", fullName: "Post Graduate Diploma in Management", duration: "1 Year", fee: "₹60,000", path: "/programs/pgdm", specializations: ["Business Management", "Marketing"] },
      { name: "PGDCA", fullName: "PG Diploma in Computer Applications", duration: "1 Year", fee: "₹45,000", path: "/programs/pgdca", specializations: ["Programming", "Software Development"] },
      { name: "DCA", fullName: "Diploma in Computer Applications", duration: "1 Year", fee: "₹30,000", path: "/programs/dca", specializations: ["Basic Computing", "Office Tools"] },
    ],
  },
  {
    category: "Certificate Programs",
    description: "Quick skill enhancement courses",
    programs: [
      { name: "Digital Marketing", fullName: "Certificate in Digital Marketing", duration: "6 Months", fee: "₹25,000", path: "/programs/digital-marketing", specializations: ["SEO", "Social Media", "PPC"] },
      { name: "Data Analytics", fullName: "Certificate in Data Analytics", duration: "6 Months", fee: "₹30,000", path: "/programs/data-analytics", specializations: ["Excel", "SQL", "Python"] },
      { name: "Cyber Security", fullName: "Certificate in Cyber Security", duration: "6 Months", fee: "₹35,000", path: "/programs/cyber-security", specializations: ["Network Security", "Ethical Hacking"] },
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
              Choose from 100+ UGC-entitled online degree programs designed to shape your future. 
              Flexible learning, industry-relevant curriculum, and career support included.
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
