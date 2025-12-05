import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Award, Users, BookOpen } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/home-hero.webp')"
        }}
      ></div>
      {/* Black Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>
      {/* Gradient Overlay */}
      <div className="pointer-events-none absolute inset-x-0 -top-40 h-80 bg-gradient-to-b from-primary/15 to-transparent blur-3xl opacity-50" />

      <div className="container relative z-10 py-12 md:py-16 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Content */}
          <div className="space-y-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/10 bg-primary/5 px-3 py-1 text-xs md:text-sm text-primary">
              <Award className="h-4 w-4" />
              <span>UGC Entitled | NAAC A++ | Industry-aligned programs</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight tracking-tight text-white">
              Launch your{" "}
              <span className="text-yellow-300">Hotel Management</span>{" "}
              career with confidence.
            </h1>

            <p className="text-base md:text-lg text-white/90 max-w-xl leading-relaxed">
              Future-ready diplomas in Hotel Management, Food Production and Bartending,
              designed with 5★ hotel partners and taught by experienced industry faculty.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link to="/apply">
                <Button size="lg" className="w-full sm:w-auto">
                  Apply Now <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link to="/programs">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  <Play className="h-5 w-5" /> Explore Programs
                </Button>
              </Link>
            </div>

            {/* Stats strip */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/20 max-w-xl">
              <div className="space-y-1">
                <div className="text-2xl md:text-3xl font-semibold text-white">10K+</div>
                <div className="text-[11px] md:text-xs text-white/70 uppercase tracking-wide">
                  Hotel Management alumni
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-2xl md:text-3xl font-semibold text-white">20+</div>
                <div className="text-[11px] md:text-xs text-white/70 uppercase tracking-wide">
                  Years of expertise
                </div>
              </div>
              <div className="space-y-1">
                <div className="text-2xl md:text-3xl font-semibold text-white">95%</div>
                <div className="text-[11px] md:text-xs text-white/70 uppercase tracking-wide">
                  Placement rate
                </div>
              </div>
            </div>
          </div>

          {/* Visual side */}
          <div className="relative mt-8 lg:mt-0">
            <div className="relative rounded-3xl border border-border bg-card/60 backdrop-blur-sm shadow-lg p-5 md:p-6 lg:p-7">
              <div className="flex items-center gap-3 mb-5">
                <div className="h-11 w-11 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <BookOpen className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide text-muted-foreground">January 2026 intake</p>
                  <p className="text-sm md:text-base font-medium text-foreground">
                    Diploma programs in Hotel Management
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-dashed border-border/70 bg-muted/40 p-4 mb-5">
                <div className="flex items-center justify-between gap-4 mb-3 text-xs md:text-sm">
                  <span className="text-muted-foreground">Application deadline</span>
                  <span className="font-medium text-primary">31 Dec 2025</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-border overflow-hidden mb-2">
                  <div className="h-full w-[75%] rounded-full bg-primary" />
                </div>
                <p className="text-[11px] md:text-xs text-muted-foreground flex items-center justify-between">
                  <span>Seats filled</span>
                  <span className="font-medium text-foreground">75%</span>
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3 text-xs md:text-sm">
                <div className="rounded-xl bg-background p-3 border border-border/70">
                  <p className="text-[11px] uppercase tracking-wide text-muted-foreground mb-1">
                    Live training
                  </p>
                  <p className="font-medium text-foreground">Hotel labs</p>
                </div>
                <div className="rounded-xl bg-background p-3 border border-border/70">
                  <p className="text-[11px] uppercase tracking-wide text-muted-foreground mb-1">
                    Mode
                  </p>
                  <p className="font-medium text-foreground">Hybrid</p>
                </div>
                <div className="rounded-xl bg-background p-3 border border-border/70">
                  <p className="text-[11px] uppercase tracking-wide text-muted-foreground mb-1">
                    Duration
                  </p>
                  <p className="font-medium text-foreground">1–1.5 yrs</p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between rounded-2xl bg-primary/5 px-4 py-3 border border-primary/15">
                <div className="flex items-center gap-2 text-xs md:text-sm">
                  <Users className="h-4 w-4 text-primary" />
                  <span className="text-muted-foreground">Placed with 5★ hotel brands</span>
                </div>
                <span className="text-xs font-medium text-primary hidden sm:inline">
                  2,500+ students
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
