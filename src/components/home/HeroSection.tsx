import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Award, Users, BookOpen } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 hero-gradient opacity-95" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.05%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')] opacity-30" />

      <div className="container relative py-16 md:py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8 text-primary-foreground">
            <div className="inline-flex items-center gap-2 bg-primary-foreground/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium">
              <Award className="h-4 w-4" />
              <span>UGC Entitled University | NAAC A++ Accredited</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Transform Your Future with{" "}
              <span className="text-secondary">Online Education</span>
            </h1>

            <p className="text-lg md:text-xl opacity-90 max-w-xl">
              Join 50,000+ students learning from India's top-ranked university. 
              Get UGC-recognized degrees with flexible learning and industry-ready curriculum.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/apply">
                <Button variant="white" size="xl" className="w-full sm:w-auto">
                  Apply Now <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link to="/programs">
                <Button variant="heroOutline" size="xl" className="w-full sm:w-auto">
                  <Play className="h-5 w-5" /> Explore Programs
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-primary-foreground/20">
              <div>
                <div className="text-3xl md:text-4xl font-bold">50K+</div>
                <div className="text-sm opacity-80">Students Enrolled</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold">100+</div>
                <div className="text-sm opacity-80">Programs Offered</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold">95%</div>
                <div className="text-sm opacity-80">Placement Rate</div>
              </div>
            </div>
          </div>

          {/* Image/Visual */}
          <div className="relative hidden lg:block">
            <div className="relative z-10">
              <div className="bg-card rounded-2xl shadow-2xl p-6 animate-float">
                <div className="flex items-center gap-4 mb-4">
                  <div className="h-12 w-12 rounded-full hero-gradient flex items-center justify-center">
                    <BookOpen className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">Admissions Open</div>
                    <div className="text-sm text-muted-foreground">January 2026 Batch</div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Application Deadline</span>
                    <span className="font-semibold text-primary">Dec 31, 2025</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div className="h-full w-3/4 hero-gradient rounded-full" />
                  </div>
                  <p className="text-xs text-muted-foreground">75% seats filled</p>
                </div>
              </div>
            </div>

            {/* Floating Cards */}
            <div className="absolute -top-4 -right-4 bg-card rounded-xl shadow-lg p-4 animate-pulse-slow">
              <div className="flex items-center gap-3">
                <Users className="h-8 w-8 text-primary" />
                <div>
                  <div className="text-2xl font-bold text-foreground">2,500+</div>
                  <div className="text-xs text-muted-foreground">Live Students</div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-4 -left-4 bg-accent text-accent-foreground rounded-xl shadow-lg p-4">
              <div className="flex items-center gap-2">
                <Award className="h-6 w-6" />
                <span className="font-semibold">20% Scholarship</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
