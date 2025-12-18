import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle, FileText, CreditCard, UserCheck, GraduationCap, Calendar, Clock, Phone, Sparkles } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";
import { Helmet } from "react-helmet-async";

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

// Animated Date Card Component
function DateCard({ icon: Icon, label, value, index, isAccent = false }: { icon: any; label: string; value: string; index: number; isAccent?: boolean }) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });
  return (
    <div 
      ref={ref}
      className={cn(
        "group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-b from-blue-50 via-blue-50/50 to-white p-4 md:p-6 text-center shadow-md hover:shadow-xl transition-all duration-500 hover:-translate-y-1",
        isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-12 scale-95"
      )}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Subtle Glow Effect on Hover */}
      <div className={cn(
        "absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-10 transition-opacity duration-300",
        isAccent ? "from-yellow-400 to-yellow-500" : "from-blue-500 to-blue-600"
      )}></div>
      
      {/* Icon */}
      <div className="relative mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-white/80 shadow-sm group-hover:shadow-md group-hover:scale-110 transition-all duration-300">
        <div className={cn(
          "flex h-10 w-10 items-center justify-center rounded-lg text-white shadow-md bg-gradient-to-br",
          isAccent ? "from-yellow-400 to-yellow-500" : "from-blue-500 to-blue-600"
        )}>
          <Icon className="h-5 w-5" />
        </div>
      </div>

      {/* Label */}
      <div className="relative text-xs md:text-sm font-semibold text-muted-foreground mb-1.5 group-hover:text-foreground transition-colors">
        {label}
      </div>
      
      {/* Value */}
      <div className={cn(
        "relative text-lg md:text-xl font-bold bg-gradient-to-r bg-clip-text text-transparent",
        isAccent 
          ? "from-yellow-500 to-yellow-600" 
          : "from-primary to-blue-600"
      )}>
        {value}
      </div>
    </div>
  );
}

// Animated Step Card Component
function StepCard({ step, index }: { step: typeof steps[0]; index: number }) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });
  return (
    <div 
      ref={ref}
      key={index} 
      className={cn(
        "relative group transition-all duration-500",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      )}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* Step Card */}
      <div className="relative bg-card rounded-xl md:rounded-2xl p-4 md:p-6 lg:p-8 card-shadow hover:card-shadow-hover transition-all duration-300 hover:-translate-y-2 border border-border/50 hover:border-primary/30 overflow-hidden">
        {/* Background Gradient on Hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        
        {/* Step Number Badge */}
        <div className="relative z-10 flex items-center justify-between mb-4 md:mb-6">
          <div className="relative">
            <div className="h-10 w-10 md:h-12 md:w-12 rounded-lg md:rounded-xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center text-white font-bold text-base md:text-lg shadow-lg group-hover:scale-110 transition-transform duration-300">
              {index + 1}
            </div>
            {/* Pulse Effect */}
            <div className="absolute inset-0 rounded-lg md:rounded-xl bg-primary/30 animate-ping opacity-0 group-hover:opacity-100"></div>
          </div>
          
          {/* Arrow Connector - Desktop Only */}
          {index < steps.length - 1 && index % 2 === 0 && (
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
  );
}

// Animated Eligibility Card Component
function EligibilityCard({ item, index }: { item: typeof eligibility[0]; index: number }) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });
  return (
    <div 
      ref={ref}
      key={index} 
      className={cn(
        "group relative overflow-hidden rounded-xl border border-border/30 bg-gradient-to-b from-blue-50 via-blue-50/50 to-white p-5 md:p-6 shadow-md hover:shadow-xl transition-all duration-500 hover:-translate-y-1",
        isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-8 scale-95"
      )}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Subtle Glow Effect on Hover */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-blue-500/5 to-blue-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      
      {/* Check Icon */}
      <div className="relative flex items-start gap-4">
        <div className="flex-shrink-0 mt-1">
          <div className="h-10 w-10 rounded-lg bg-white/80 shadow-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            <div className="h-8 w-8 rounded-md bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-md">
              <CheckCircle className="h-5 w-5 text-white" />
            </div>
          </div>
        </div>
        
        <div className="flex-1">
          <h3 className="font-semibold text-sm md:text-base text-foreground mb-2 group-hover:text-primary transition-colors">
            {item.program}
          </h3>
          <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
            {item.criteria}
          </p>
        </div>
      </div>
    </div>
  );
}

// Animated Document Item Component
function DocumentItem({ doc, index }: { doc: string; index: number }) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });
  return (
    <li 
      ref={ref}
      key={index} 
      className={cn(
        "flex items-center gap-3 transition-all duration-500",
        isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
      )}
      style={{ transitionDelay: `${index * 50}ms` }}
    >
      <CheckCircle className="h-5 w-5 text-accent shrink-0" />
      <span className="text-foreground">{doc}</span>
    </li>
  );
}

const Admissions = () => {
  const processHeaderRef = useScrollAnimation({ threshold: 0.2 });
  const eligibilityHeaderRef = useScrollAnimation({ threshold: 0.2 });
  const documentsLeftRef = useScrollAnimation({ threshold: 0.2 });
  const documentsRightRef = useScrollAnimation({ threshold: 0.2 });
  const ctaRef = useScrollAnimation({ threshold: 0.2 });

  return (
    <Layout>
      <Helmet>
        <title>Admissions | Aura College Hotel Management Admissions 2025-26</title>
        <meta
          name="description"
          content="Apply for Aura College hotel management programs for the 2025-26 academic year. Check eligibility, important dates, required documents and simple 4-step admission process."
        />
        <meta
          name="keywords"
          content="Aura College admissions, hotel management admissions 2025, hotel management admission process, hotel management eligibility, hotel management documents required, Aura College admission form, hotel management admissions ChatGPT"
        />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Aura College Hotel Management Admissions" />
        <meta
          property="og:description"
          content="Start your journey in hotel management with Aura College. Learn about eligibility, documents and how to apply."
        />
        <meta property="og:image" content="/aura-logo.png" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://auracollege.edu/admissions" />
      </Helmet>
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
      <section className="py-10 md:py-12 relative overflow-hidden bg-gradient-to-b from-white to-blue-50/30">
        {/* Decorative Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-0 w-96 h-96 bg-blue-100/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
        </div>

        <div className="container relative z-10">
          <div className="text-center mb-8">
            <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-3">
              Important Dates
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
              Key <span className="bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">Information</span>
            </h2>
            <p className="text-sm md:text-base text-muted-foreground max-w-2xl mx-auto">
              Mark these important dates and don't miss out on early bird offers
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            <DateCard icon={Calendar} label="Application Deadline" value="December 31, 2025" index={0} />
            <DateCard icon={GraduationCap} label="Session Starts" value="January 15, 2026" index={1} />
            <DateCard icon={Clock} label="Early Bird Offer" value="20% Scholarship till Dec 15" index={2} isAccent={true} />
          </div>
        </div>
      </section>

      {/* Admission Process */}
      <section className="py-20 bg-gradient-to-b from-background to-muted/30">
        <div className="container">
          <div ref={processHeaderRef.ref} className={cn(
            "text-center mb-16 transition-all duration-700",
            processHeaderRef.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}>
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
                <StepCard key={i} step={step} index={i} />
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
      <section className="py-16 md:py-20 relative overflow-hidden bg-gradient-to-b from-blue-50/30 to-white">
        {/* Decorative Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
        </div>

        <div className="container relative z-10">
          <div ref={eligibilityHeaderRef.ref} className={cn(
            "text-center mb-10 transition-all duration-700",
            eligibilityHeaderRef.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}>
            <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
              Eligibility Requirements
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
              Eligibility <span className="bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">Criteria</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Check if you meet the eligibility requirements for your desired program
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
            {eligibility.map((item, i) => (
              <EligibilityCard key={i} item={item} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Documents Required */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div ref={documentsLeftRef.ref} className={cn(
              "transition-all duration-700",
              documentsLeftRef.isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            )}>
              <h2 className="text-3xl font-bold text-foreground mb-6">Documents Required</h2>
              <p className="text-muted-foreground mb-8">Keep these documents ready before starting your application. Scanned copies are accepted.</p>
              <ul className="space-y-3">
                {documents.map((doc, i) => (
                  <DocumentItem key={i} doc={doc} index={i} />
                ))}
              </ul>
            </div>
            <div ref={documentsRightRef.ref} className={cn(
              "bg-card rounded-2xl p-8 card-shadow transition-all duration-700",
              documentsRightRef.isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            )} style={{ transitionDelay: "200ms" }}>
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
      <section className="py-8 md:py-10 relative overflow-hidden">
        {/* Enhanced Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-blue-600 to-blue-700"></div>
        
        {/* Animated Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/30 via-primary/30 to-blue-600/30"></div>
        
        {/* Pattern Overlay */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.08%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')] opacity-40" />
        
        {/* Decorative Orbs */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-300/20 rounded-full blur-3xl"></div>

        <div className="container relative z-10 text-center">
          <div ref={ctaRef.ref} className={cn(
            "max-w-3xl mx-auto text-primary-foreground transition-all duration-700",
            ctaRef.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/20 backdrop-blur-sm rounded-full text-xs font-semibold mb-3 border border-white/30">
              <Sparkles className="h-3 w-3" />
              <span>Limited Seats Available</span>
            </div>
            
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3 leading-tight">
              Ready to Begin Your Journey?
            </h2>
            
            <p className="text-sm md:text-base opacity-95 mb-4 max-w-2xl mx-auto">
              Application deadline: December 31, 2025 | Early bird scholarship: 20% off
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 justify-center mb-4">
              <Link to="/apply">
                <Button 
                  variant="white" 
                  size="xl" 
                  className="group w-full sm:w-auto bg-white text-primary hover:bg-white/90 shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 font-semibold px-8 py-6"
                >
                  Apply Now 
                  <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button 
                  variant="heroOutline" 
                  size="xl" 
                  className="w-full sm:w-auto border-2 border-white/50 hover:border-white hover:bg-white/10 backdrop-blur-sm hover:scale-105 transition-all duration-300 font-semibold px-8 py-6"
                >
                  <Phone className="h-5 w-5 mr-2" /> Talk to Counselor
                </Button>
              </Link>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 text-xs md:text-sm">
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/20">
                <Calendar className="h-4 w-4" />
                <span className="font-medium">Next Batch: January 2026</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/20">
                <span className="font-semibold">20% Early Bird Scholarship</span>
                <span>Available</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Admissions;
