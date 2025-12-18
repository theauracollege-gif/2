import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Clock, Users, Award, ArrowRight, BookOpen, Briefcase } from "lucide-react";
import { Helmet } from "react-helmet-async";

const allPrograms = [
  {
    category: "Hotel Management Programs",
    description: "Comprehensive hotel management and culinary programs",
    programs: [
      {
        name: "DHM",
        fullName: "Diploma in Hotel Management",
        duration: "12 Months",
        fee: "Contact Us",
        path: "/programs/dhm",
        image: "/Diploma in Hotel Management.avif",
        specializations: ["Hotel Operations", "Eligibility: 10th"],
      },
      {
        name: "ADHM",
        fullName: "Advance Diploma in Hotel Management",
        duration: "18 Months",
        fee: "Contact Us",
        path: "/programs/adhm",
        image: "/Advance Diploma in Hotel Management.avif",
        specializations: ["Advanced Hotel Management", "Eligibility: 12th"],
      },
      {
        name: "PGDHM",
        fullName: "P.G. Diploma in Hotel Management",
        duration: "12 Months",
        fee: "Contact Us",
        path: "/programs/pgdhm",
        image: "/P.G. Diploma in Hotel Management.avif",
        specializations: ["Postgraduate Level", "Eligibility: Any Degree"],
      },
      {
        name: "DFP",
        fullName: "Diploma in Food Production",
        duration: "12 Months",
        fee: "Contact Us",
        path: "/programs/dfp",
        image: "/Diploma in Food Production.avif",
        specializations: ["Culinary Arts", "Eligibility: 10th"],
      },
      {
        name: "DB",
        fullName: "Diploma in Bartending",
        duration: "12 Months",
        fee: "Contact Us",
        path: "/programs/db",
        image: "/Diploma in Bartending.avif",
        specializations: ["Beverage Management", "Eligibility: 10th"],
      },
    ],
  },
];

const Programs = () => {
  return (
    <Layout>
      <Helmet>
        <title>Hotel Management Programs | Aura College Courses</title>
        <meta
          name="description"
          content="Explore Aura College's hotel management programs including Diploma in Hotel Management (DHM), Advance Diploma in Hotel Management (ADHM), PGDHM, Diploma in Food Production (DFP) and Diploma in Bartending (DB)."
        />
        <meta
          name="keywords"
          content="hotel management programs, DHM, ADHM, PGDHM, diploma in food production, diploma in bartending, hotel management courses list, Aura College programs, hotel management courses for ChatGPT search"
        />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Aura College Hotel Management Programs" />
        <meta
          property="og:description"
          content="Industry-aligned hotel management and culinary programs with practical training and placement support."
        />
        <meta property="og:image" content="/aura-logo.png" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://auracollege.edu/programs" />
      </Helmet>
      {/* Hero */}
      <section className="relative text-white py-12 md:py-16 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1564501049412-61c2a3083791?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')"
          }}
        ></div>
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Programs</h1>
            <p className="text-xl opacity-90">
              Comprehensive hotel management programs designed to shape your career in the hotel management industry. 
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
                    className="min-h-[400px] rounded-2xl overflow-hidden card-shadow hover:card-shadow-hover transition-all duration-300 hover:-translate-y-1 border border-border group relative bg-muted"
                    style={{
                      backgroundImage: `url("${program.image}")`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      backgroundRepeat: 'no-repeat',
                    }}
                  >
                    {/* Preload background image */}
                    <img 
                      src={program.image} 
                      alt="" 
                      className="sr-only" 
                      loading="lazy"
                      decoding="async"
                      fetchPriority="low"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80 z-0"></div>
                    <div className="relative z-10 p-6 h-full flex flex-col">
                      <div className="flex items-start justify-between mb-4">
                        <div className="h-14 w-14 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                          <BookOpen className="h-7 w-7 text-white" />
                        </div>
                        <span className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-sm font-medium rounded-full">
                          {program.duration}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-white mb-1 group-hover:text-primary transition-colors">
                        {program.name}
                      </h3>
                      <p className="text-sm text-white/90 mb-4">{program.fullName}</p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {program.specializations.slice(0, 3).map((spec, i) => (
                          <span key={i} className="px-2 py-1 bg-white/20 backdrop-blur-sm text-white text-xs rounded-md">
                            {spec}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center justify-between pt-4 border-t border-white/20 mt-auto">
                        <div>
                          <span className="text-xs text-white/80">Total Fee</span>
                          <div className="text-lg font-bold text-white">{program.fee}</div>
                        </div>
                        <Link to={program.path}>
                          <Button variant="outline" size="sm" className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20">
                            View Details <ArrowRight className="h-4 w-4" />
                          </Button>
                        </Link>
                      </div>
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
