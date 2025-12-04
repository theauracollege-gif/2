import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle, FileText, CreditCard, UserCheck, GraduationCap, Calendar, Clock } from "lucide-react";

const steps = [
  { icon: FileText, title: "Fill Application", desc: "Complete the online application form with your personal and academic details" },
  { icon: CreditCard, title: "Pay Application Fee", desc: "Pay the nominal application fee of ₹500 (non-refundable)" },
  { icon: UserCheck, title: "Document Verification", desc: "Upload required documents for verification by our admissions team" },
  { icon: GraduationCap, title: "Get Admission", desc: "Receive admission letter and complete fee payment to confirm your seat" },
];

const documents = [
  "10th Mark Sheet & Certificate",
  "12th Mark Sheet & Certificate",
  "Graduation Mark Sheets (for PG programs)",
  "Graduation Degree/Provisional Certificate",
  "Passport Size Photographs (4)",
  "Aadhaar Card / ID Proof",
  "Category Certificate (if applicable)",
  "Work Experience Certificate (if applicable)",
];

const eligibility = [
  { program: "Diploma in Hotel Management", criteria: "10th pass from recognized board" },
  { program: "Advance Diploma in Hotel Management", criteria: "12th pass from recognized board" },
  { program: "P.G. Diploma in Hotel Management", criteria: "Any degree from recognized university" },
  { program: "Diploma in Food Production", criteria: "10th pass from recognized board" },
  { program: "Diploma in Bartending", criteria: "10th pass from recognized board" },
];

const Admissions = () => {
  return (
    <Layout>
      {/* Hero */}
      <section className="hero-gradient text-primary-foreground py-20">
        <div className="container">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Admissions 2025-26</h1>
            <p className="text-xl opacity-90 mb-8">
              Your journey to success starts here. Apply now for our January 2026 batch and avail 20% early bird scholarship.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/apply">
                <Button variant="white" size="xl">
                  Apply Now <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link to="/fee-structure">
                <Button variant="heroOutline" size="lg">View Fee Structure</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Important Dates */}
      <section className="py-12 bg-card border-b border-border">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <Calendar className="h-6 w-6 text-primary" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Application Deadline</div>
                <div className="font-semibold text-foreground">December 31, 2025</div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 bg-primary/10 rounded-xl flex items-center justify-center">
                <GraduationCap className="h-6 w-6 text-primary" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Session Starts</div>
                <div className="font-semibold text-foreground">January 15, 2026</div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 bg-accent/10 rounded-xl flex items-center justify-center">
                <Clock className="h-6 w-6 text-accent" />
              </div>
              <div>
                <div className="text-sm text-muted-foreground">Early Bird Offer</div>
                <div className="font-semibold text-accent">20% Scholarship till Dec 15</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Admission Process */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Simple 4-Step Admission Process</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">Complete your admission in just 4 easy steps from the comfort of your home</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <div key={i} className="bg-card rounded-2xl p-6 card-shadow text-center relative">
                <div className="absolute -top-3 -left-3 h-8 w-8 hero-gradient rounded-full flex items-center justify-center text-primary-foreground font-bold">
                  {i + 1}
                </div>
                <div className="h-14 w-14 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <step.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-semibold text-lg text-foreground mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Eligibility */}
      <section className="py-20 bg-muted/50">
        <div className="container">
          <h2 className="text-3xl font-bold text-foreground mb-8">Eligibility Criteria</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {eligibility.map((item, i) => (
              <div key={i} className="bg-card rounded-xl p-6 card-shadow">
                <h3 className="font-semibold text-foreground mb-2">{item.program}</h3>
                <p className="text-muted-foreground">{item.criteria}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Documents Required */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">Documents Required</h2>
              <p className="text-muted-foreground mb-8">Keep these documents ready before starting your application. Scanned copies are accepted.</p>
              <ul className="space-y-3">
                {documents.map((doc, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-accent shrink-0" />
                    <span className="text-foreground">{doc}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-card rounded-2xl p-8 card-shadow">
              <h3 className="text-xl font-semibold text-foreground mb-6">Need Help with Admission?</h3>
              <p className="text-muted-foreground mb-6">Our admission counselors are available to guide you through the process.</p>
              <div className="space-y-4">
                <a href="tel:+1800123456" className="block bg-primary/10 text-primary font-medium rounded-lg p-4 text-center hover:bg-primary/20 transition-colors">
                  Call: 1800-123-456 (Toll Free)
                </a>
                <Link to="/contact">
                  <Button className="w-full" size="lg">Schedule a Callback</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 hero-gradient text-primary-foreground">
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Begin Your Journey?</h2>
          <p className="text-lg opacity-90 mb-8">Application deadline: December 31, 2025 | Early bird scholarship: 20% off</p>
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

export default Admissions;
