import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Briefcase, TrendingUp, Users, Award, Building, ArrowRight } from "lucide-react";
import { Helmet } from "react-helmet-async";

const stats = [
  { value: "95%", label: "Placement Rate", icon: TrendingUp },
  { value: "500+", label: "Recruiting Partners", icon: Building },
  { value: "₹12 LPA", label: "Highest Package", icon: Award },
  { value: "₹5.5 LPA", label: "Average Package", icon: Briefcase },
];

const topRecruiters = [
  "Google", "Microsoft", "Amazon", "Infosys", "TCS", "Wipro",
  "Deloitte", "KPMG", "EY", "PwC", "Accenture", "IBM",
  "HCL", "Tech Mahindra", "Cognizant", "Capgemini"
];

const services = [
  { title: "Resume Building", desc: "Professional resume crafting with ATS optimization" },
  { title: "Mock Interviews", desc: "Practice sessions with HR and technical experts" },
  { title: "Aptitude Training", desc: "Comprehensive preparation for placement tests" },
  { title: "Soft Skills Training", desc: "Communication, presentation, and leadership skills" },
  { title: "Career Counseling", desc: "Personalized guidance for career planning" },
  { title: "Industry Connects", desc: "Direct interaction with industry professionals" },
];

const Placements = () => {
  return (
    <Layout>
      <Helmet>
        <title>Placements | Aura College Hotel Management Placements & Careers</title>
        <meta
          name="description"
          content="Explore Aura College hotel management placements, placement process, 95% placement rate, 500+ recruiting partners and career support services."
        />
        <meta
          name="keywords"
          content="Aura College placements, hotel management placements, hotel management jobs, hotel management recruiters, Aura College career support, hotel management placements ChatGPT"
        />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Aura College Hotel Management Placements" />
        <meta
          property="og:description"
          content="Learn about Aura College placement statistics, top recruiters and career support services for hotel management students."
        />
        <meta property="og:image" content="/aura-logo.png" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://auracollege.edu/placements" />
      </Helmet>
      {/* Hero */}
      <section className="relative text-white py-12 md:py-16 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')"
          }}
        ></div>
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Placements & Career Support</h1>
            <p className="text-xl opacity-90">
              Your success is our priority. With 500+ recruiting partners and dedicated placement support, 
              we ensure every student gets the career they deserve.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-card">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <div key={i} className="bg-background rounded-2xl p-6 text-center card-shadow">
                <stat.icon className="h-8 w-8 text-primary mx-auto mb-3" />
                <div className="text-3xl md:text-4xl font-bold text-primary mb-1">{stat.value}</div>
                <div className="text-muted-foreground text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Recruiters */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Our Top Recruiters</h2>
            <p className="text-muted-foreground">500+ companies trust Aura College graduates</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
            {topRecruiters.map((company, i) => (
              <div key={i} className="bg-card rounded-xl p-4 text-center card-shadow hover:card-shadow-hover transition-all">
                <span className="font-semibold text-foreground">{company}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Placement Services */}
      <section className="py-20 bg-muted/50">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Placement Services</h2>
            <p className="text-muted-foreground">Comprehensive support to make you industry-ready</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <div key={i} className="bg-card rounded-2xl p-6 card-shadow hover:card-shadow-hover transition-all">
                <div className="h-12 w-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                  <Briefcase className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg text-foreground mb-2">{service.title}</h3>
                <p className="text-muted-foreground text-sm">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Placement Process */}
      <section className="py-20 bg-background">
        <div className="container">
          <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Placement Process</h2>
          <div className="max-w-3xl mx-auto">
            {[
              { step: 1, title: "Registration", desc: "Register with the placement cell and create your profile" },
              { step: 2, title: "Training", desc: "Complete aptitude, soft skills, and technical training modules" },
              { step: 3, title: "Company Applications", desc: "Apply to companies matching your profile and interests" },
              { step: 4, title: "Interviews", desc: "Attend interviews - aptitude, technical, and HR rounds" },
              { step: 5, title: "Offer & Onboarding", desc: "Receive offer letter and complete joining formalities" },
            ].map((item, i) => (
              <div key={i} className="flex gap-6 mb-6 last:mb-0">
                <div className="h-10 w-10 hero-gradient rounded-full flex items-center justify-center text-primary-foreground font-bold shrink-0">
                  {item.step}
                </div>
                <div className="bg-card rounded-xl p-4 flex-1 card-shadow">
                  <h3 className="font-semibold text-foreground">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 hero-gradient text-primary-foreground">
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-4">Start Your Career Journey</h2>
          <p className="text-lg opacity-90 mb-8">Join Aura College and get access to 500+ top hotel management recruiters</p>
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

export default Placements;
