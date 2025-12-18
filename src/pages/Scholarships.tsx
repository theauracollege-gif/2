import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Award, Users, Briefcase, Trophy, ArrowRight, CheckCircle } from "lucide-react";
import { Helmet } from "react-helmet-async";

const scholarships = [
  { icon: Award, title: "Merit Scholarship", amount: "Up to 30%", criteria: "Based on academic performance in qualifying exam", eligible: "All Programs" },
  { icon: Users, title: "Women Empowerment", amount: "Up to 25%", criteria: "For female students across all programs", eligible: "Female Students" },
  { icon: Briefcase, title: "Working Professional", amount: "Up to 20%", criteria: "For employed candidates with 2+ years experience", eligible: "Working Professionals" },
  { icon: Trophy, title: "Early Bird", amount: "20%", criteria: "Apply before December 15, 2025", eligible: "All Applicants" },
];

const Scholarships = () => {
  return (
    <Layout>
      <Helmet>
        <title>Scholarships | Aura College Hotel Management Scholarships</title>
        <meta
          name="description"
          content="Discover Aura College scholarships for hotel management students including merit, women empowerment, working professional and early bird scholarships."
        />
        <meta
          name="keywords"
          content="Aura College scholarships, hotel management scholarships, merit scholarship, early bird scholarship, Aura College financial aid, hotel management scholarship ChatGPT"
        />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Aura College Scholarships" />
        <meta
          property="og:description"
          content="Learn about Aura College scholarship options and how to apply for financial support for hotel management programs."
        />
        <meta property="og:image" content="/aura-logo.png" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://auracollege.edu/scholarships" />
      </Helmet>
      {/* Hero */}
      <section className="relative text-white py-12 md:py-16 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1509062522246-3755977927d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')"
          }}
        ></div>
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Scholarships</h1>
            <p className="text-xl opacity-90">
              We believe financial constraints should never stop you from pursuing quality education. 
              Explore our scholarship programs designed to support deserving students.
            </p>
          </div>
        </div>
      </section>

      {/* Scholarships */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-8">
            {scholarships.map((s, i) => (
              <div key={i} className="bg-card rounded-2xl p-8 card-shadow hover:card-shadow-hover transition-all">
                <div className="flex items-start gap-4 mb-6">
                  <div className="h-14 w-14 hero-gradient rounded-xl flex items-center justify-center shrink-0">
                    <s.icon className="h-7 w-7 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground">{s.title}</h3>
                    <div className="text-3xl font-bold text-primary">{s.amount}</div>
                  </div>
                </div>
                <div className="space-y-3 mb-6">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{s.criteria}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">Eligible: {s.eligible}</span>
                  </div>
                </div>
                <Link to="/apply">
                  <Button className="w-full">Apply for Scholarship</Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to Apply */}
      <section className="py-16 bg-muted/50">
        <div className="container">
          <h2 className="text-2xl font-bold text-foreground mb-8 text-center">How to Apply for Scholarship</h2>
          <div className="max-w-2xl mx-auto">
            {[
              "Fill the admission application form",
              "Select the scholarship category you're eligible for",
              "Upload supporting documents (mark sheets, certificates)",
              "Submit the application",
              "Scholarship committee reviews your application",
              "Receive scholarship decision within 7 days",
            ].map((step, i) => (
              <div key={i} className="flex gap-4 mb-4">
                <div className="h-8 w-8 hero-gradient rounded-full flex items-center justify-center text-primary-foreground font-bold shrink-0">
                  {i + 1}
                </div>
                <div className="bg-card rounded-lg p-4 flex-1 card-shadow">
                  <span className="text-foreground">{step}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 hero-gradient text-primary-foreground">
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-4">Don't Let Finances Hold You Back</h2>
          <p className="text-lg opacity-90 mb-8">Apply now and our team will help you find the best scholarship option</p>
          <Link to="/apply">
            <Button variant="white" size="xl">
              Apply Now <ArrowRight className="h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default Scholarships;
