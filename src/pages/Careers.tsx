import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Briefcase, MapPin, Clock } from "lucide-react";
import { Helmet } from "react-helmet-async";

const jobs = [
  { title: "Assistant Professor - Computer Science", location: "Remote", type: "Full-time" },
  { title: "Academic Counselor", location: "Mumbai", type: "Full-time" },
  { title: "Content Developer", location: "Remote", type: "Full-time" },
  { title: "Student Success Manager", location: "Delhi", type: "Full-time" },
];

const Careers = () => (
  <Layout>
    <Helmet>
      <title>Careers | Jobs at Aura College Hotel Management</title>
      <meta
        name="description"
        content="Explore current job openings and career opportunities at Aura College in teaching, counseling and operations roles."
      />
      <meta
        name="keywords"
        content="Aura College careers, hotel management jobs, teaching jobs hotel management, Aura College recruitment, Aura College careers ChatGPT"
      />
      <meta name="robots" content="index, follow" />
      <meta property="og:title" content="Careers at Aura College" />
      <meta
        property="og:description"
        content="View current openings to work with Aura College in hotel management education."
      />
      <meta property="og:image" content="/aura-logo.png" />
      <meta property="og:type" content="website" />
      <meta property="og:url" content="https://auracollege.edu/careers" />
    </Helmet>
    <section className="relative text-white py-12 md:py-16 overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1521791136064-7986c2920216?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')"
        }}
      ></div>
      <div className="absolute inset-0 bg-black/60"></div>
      <div className="container relative z-10">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">Careers at Aura College</h1>
        <p className="text-xl opacity-90">Join our mission to transform hotel management education</p>
      </div>
    </section>
    <section className="py-16 bg-background">
      <div className="container">
        <h2 className="text-2xl font-bold text-foreground mb-8">Current Openings</h2>
        <div className="space-y-4">
          {jobs.map((job, i) => (
            <div key={i} className="bg-card rounded-xl p-6 card-shadow flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="font-semibold text-foreground">{job.title}</h3>
                <div className="flex gap-4 text-sm text-muted-foreground mt-1">
                  <span className="flex items-center gap-1"><MapPin className="h-4 w-4" />{job.location}</span>
                  <span className="flex items-center gap-1"><Clock className="h-4 w-4" />{job.type}</span>
                </div>
              </div>
              <Button>Apply Now</Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default Careers;
