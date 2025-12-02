import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Briefcase, MapPin, Clock } from "lucide-react";

const jobs = [
  { title: "Assistant Professor - Computer Science", location: "Remote", type: "Full-time" },
  { title: "Academic Counselor", location: "Mumbai", type: "Full-time" },
  { title: "Content Developer", location: "Remote", type: "Full-time" },
  { title: "Student Success Manager", location: "Delhi", type: "Full-time" },
];

const Careers = () => (
  <Layout>
    <section className="hero-gradient text-primary-foreground py-20">
      <div className="container"><h1 className="text-4xl md:text-5xl font-bold mb-6">Careers at EduVerse</h1><p className="text-xl opacity-90">Join our mission to transform education</p></div>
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
