import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Clock, Users, Award, ArrowRight, CheckCircle, BookOpen, Briefcase, Download, Calendar } from "lucide-react";

interface ProgramProps {
  name: string;
  fullName: string;
  duration: string;
  fee: string;
  eligibility: string;
  description: string;
  highlights: string[];
  curriculum: { semester: string; subjects: string[] }[];
  specializations: string[];
  careers: string[];
  image?: string;
}

export function ProgramTemplate({
  name,
  fullName,
  duration,
  fee,
  eligibility,
  description,
  highlights,
  curriculum,
  specializations,
  careers,
  image,
}: ProgramProps) {
  return (
    <Layout>
      {/* Hero */}
      <section className="hero-gradient text-primary-foreground py-16 md:py-20">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <span className="inline-block px-4 py-2 bg-primary-foreground/20 rounded-full text-sm font-medium mb-4">
                UGC Entitled Program
              </span>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">{name} Online</h1>
              <p className="text-xl opacity-90 mb-6">{fullName}</p>
              <p className="opacity-80 mb-8">{description}</p>
              <div className="flex flex-wrap gap-4">
                <Link to="/apply">
                  <Button variant="white" size="lg">
                    Apply Now <ArrowRight className="h-5 w-5" />
                  </Button>
                </Link>
                <Button variant="heroOutline" size="lg">
                  <Download className="h-5 w-5" /> Download Brochure
                </Button>
              </div>
            </div>
            <div className="space-y-6">
              {image && (
                <div 
                  className="bg-card/10 backdrop-blur-sm rounded-2xl overflow-hidden h-64 relative"
                  style={{
                    backgroundImage: `url(${image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-black/40 rounded-2xl"></div>
                </div>
              )}
              <div className="bg-card/10 backdrop-blur-sm rounded-2xl p-6 text-primary-foreground">
              <h3 className="text-xl font-semibold mb-6">Program Highlights</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <Clock className="h-6 w-6" />
                  <div>
                    <div className="font-medium">Duration</div>
                    <div className="text-sm opacity-80">{duration}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Award className="h-6 w-6" />
                  <div>
                    <div className="font-medium">Total Fee</div>
                    <div className="text-sm opacity-80">{fee}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <BookOpen className="h-6 w-6" />
                  <div>
                    <div className="font-medium">Eligibility</div>
                    <div className="text-sm opacity-80">{eligibility}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Calendar className="h-6 w-6" />
                  <div>
                    <div className="font-medium">Next Batch</div>
                    <div className="text-sm opacity-80">January 2026</div>
                  </div>
                </div>
              </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Highlights */}
      <section className="py-16 bg-card">
        <div className="container">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8">Why Choose {name} at EduVerse?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {highlights.map((highlight, i) => (
              <div key={i} className="flex items-start gap-3">
                <CheckCircle className="h-6 w-6 text-accent shrink-0" />
                <span className="text-muted-foreground">{highlight}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specializations */}
      <section className="py-16 bg-background">
        <div className="container">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8">Specializations</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {specializations.map((spec, i) => (
              <div key={i} className="bg-card rounded-xl p-5 card-shadow hover:card-shadow-hover transition-all text-center">
                <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <BookOpen className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground">{spec}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Curriculum */}
      <section className="py-16 bg-muted/50">
        <div className="container">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8">Curriculum</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {curriculum.map((sem, i) => (
              <div key={i} className="bg-card rounded-xl p-6 card-shadow">
                <h3 className="font-semibold text-lg text-foreground mb-4">{sem.semester}</h3>
                <ul className="space-y-2">
                  {sem.subjects.map((subject, j) => (
                    <li key={j} className="flex items-center gap-2 text-muted-foreground">
                      <div className="h-2 w-2 rounded-full bg-primary" />
                      {subject}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Career Opportunities */}
      <section className="py-16 bg-background">
        <div className="container">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8">Career Opportunities</h2>
          <div className="flex flex-wrap gap-3">
            {careers.map((career, i) => (
              <div key={i} className="flex items-center gap-2 bg-card px-4 py-2 rounded-full card-shadow">
                <Briefcase className="h-4 w-4 text-primary" />
                <span className="text-foreground">{career}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 hero-gradient text-primary-foreground">
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your {name} Journey?</h2>
          <p className="text-lg opacity-90 mb-8 max-w-xl mx-auto">
            Application deadline: December 31, 2025. Limited seats available with 20% early bird scholarship.
          </p>
          <Link to="/apply">
            <Button variant="white" size="xl">
              Apply Now <ArrowRight className="h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
