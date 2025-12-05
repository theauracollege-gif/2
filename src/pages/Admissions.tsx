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
      <section className="relative text-white py-12 md:py-16 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1501504905252-473c47e087f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')"
          }}
        ></div>
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="container relative z-10">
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
      <section className="py-20 bg-gradient-to-b from-background to-muted/30">
        <div className="container">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
              <CheckCircle className="h-4 w-4" />
              <span>Quick & Easy</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Simple 4-Step Admission Process</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Complete your admission in just 4 easy steps from the comfort of your home
            </p>
          </div>

          {/* Modern Step Flow Design */}
          <div className="relative">
            {/* Connecting Line - Desktop Only */}
            <div className="hidden lg:block absolute top-24 left-0 right-0 h-1 bg-gradient-to-r from-primary/20 via-primary/40 to-primary/20"></div>
            
            <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-4">
              {steps.map((step, i) => (
                <div key={i} className="relative group">
                  {/* Step Card */}
                  <div className="relative bg-card rounded-xl md:rounded-2xl p-4 md:p-6 lg:p-8 card-shadow hover:card-shadow-hover transition-all duration-300 hover:-translate-y-2 border border-border/50 hover:border-primary/30 overflow-hidden">
                    {/* Background Gradient on Hover */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    
                    {/* Step Number Badge */}
                    <div className="relative z-10 flex items-center justify-between mb-4 md:mb-6">
                      <div className="relative">
                        <div className="h-10 w-10 md:h-12 md:w-12 rounded-lg md:rounded-xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center text-white font-bold text-base md:text-lg shadow-lg group-hover:scale-110 transition-transform duration-300">
                          {i + 1}
                        </div>
                        {/* Pulse Effect */}
                        <div className="absolute inset-0 rounded-lg md:rounded-xl bg-primary/30 animate-ping opacity-0 group-hover:opacity-100"></div>
                      </div>
                      
                      {/* Arrow Connector - Desktop Only */}
                      {i < steps.length - 1 && i % 2 === 0 && (
                        <div className="hidden lg:block absolute top-6 -right-6 z-20">
                          <div className="h-12 w-12 rounded-full bg-background border-2 border-primary/20 flex items-center justify-center shadow-md">
                            <ArrowRight className="h-5 w-5 text-primary" />
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Icon */}
                    <div className="relative z-10 mb-4 md:mb-6">
                      <div className="h-12 w-12 md:h-16 md:w-16 rounded-xl md:rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center mx-auto group-hover:bg-gradient-to-br group-hover:from-primary/20 group-hover:to-primary/10 transition-all duration-300">
                        <step.icon className="h-6 w-6 md:h-8 md:w-8 text-primary group-hover:scale-110 transition-transform duration-300" />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="relative z-10 text-center">
                      <h3 className="font-bold text-sm md:text-lg lg:text-xl text-foreground mb-2 md:mb-3 group-hover:text-primary transition-colors">
                        {step.title}
                      </h3>
                      <p className="text-xs md:text-sm lg:text-base text-muted-foreground leading-relaxed">
                        {step.desc}
                      </p>
                    </div>

                    {/* Decorative Corner */}
                    <div className="absolute -bottom-8 -right-8 h-32 w-32 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors"></div>
                  </div>
                </div>
              ))}
            </div>

            {/* Progress Indicator */}
            <div className="mt-12 flex justify-center">
              <div className="flex items-center gap-2 px-6 py-3 bg-card rounded-full border border-border/50 shadow-sm">
                <div className="flex gap-1.5">
                  {steps.map((_, i) => (
                    <div
                      key={i}
                      className="h-2 w-2 rounded-full bg-primary/30 group-hover:bg-primary transition-colors"
                    ></div>
                  ))}
                </div>
                <span className="text-xs text-muted-foreground ml-2">4 Steps Total</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Eligibility */}
      <section className="py-20 bg-muted/50">
        <div className="container">
          <h2 className="text-3xl font-bold text-foreground mb-8">Eligibility Criteria</h2>
          <div className="grid grid-cols-2 md:grid-cols-2 gap-4 md:gap-6">
            {eligibility.map((item, i) => (
              <div key={i} className="bg-card rounded-lg md:rounded-xl p-4 md:p-6 card-shadow">
                <h3 className="font-semibold text-sm md:text-base text-foreground mb-2">{item.program}</h3>
                <p className="text-xs md:text-sm text-muted-foreground">{item.criteria}</p>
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
