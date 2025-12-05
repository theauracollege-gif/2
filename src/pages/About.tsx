import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Users, Award, Globe, Target, Eye, Heart, ArrowRight, CheckCircle, Sparkles, Building2, TrendingUp, Rocket } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";

const stats = [
  { value: "10,000+", label: "Students Enrolled" },
  { value: "5+", label: "Programs Offered" },
  { value: "50+", label: "Expert Faculty" },
  { value: "95%", label: "Placement Rate" },
];

const values = [
  { icon: Target, title: "Excellence", desc: "Committed to delivering world-class hotel management education" },
  { icon: Eye, title: "Innovation", desc: "Embracing modern hotel management practices and industry trends" },
  { icon: Heart, title: "Student-Centric", desc: "Putting students at the heart of everything we do" },
  { icon: Globe, title: "Industry Partnerships", desc: "Strong connections with leading hotel chains worldwide" },
];

// Animated Stat Card Component
function StatCard({ stat, index }: { stat: typeof stats[0]; index: number }) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });
  return (
    <div 
      ref={ref}
      className={cn(
        "text-center transition-all duration-700",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      )}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="text-4xl md:text-5xl font-bold text-primary mb-2">{stat.value}</div>
      <div className="text-muted-foreground">{stat.label}</div>
    </div>
  );
}

// Animated Milestone Card Component
function MilestoneCard({ item, index }: { item: any; index: number }) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });
  return (
    <div 
      ref={ref}
      key={index} 
      className={cn(
        `group relative overflow-hidden rounded-xl ${item.bgColor} p-5 border border-border/50 hover:border-primary/30 transition-all duration-500 hover:shadow-lg hover:-translate-y-1`,
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      )}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Background Gradient Effect */}
      <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
      
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div className={`h-12 w-12 rounded-lg bg-gradient-to-br ${item.color} flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300`}>
            <item.icon className="h-6 w-6 text-white" />
          </div>
          <span className="px-3 py-1 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm text-primary font-bold text-sm rounded-full shadow-sm">
            {item.year}
          </span>
        </div>
        <p className="text-foreground font-medium leading-relaxed text-sm md:text-base">
          {item.event}
        </p>
      </div>
      
      {/* Decorative Corner */}
      <div className={`absolute -bottom-4 -right-4 h-24 w-24 bg-gradient-to-br ${item.color} opacity-10 rounded-full blur-2xl group-hover:opacity-20 transition-opacity`}></div>
    </div>
  );
}

// Animated Value Card Component
function ValueCard({ value, index }: { value: typeof values[0]; index: number }) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });
  return (
    <div 
      ref={ref}
      key={index} 
      className={cn(
        "bg-card rounded-xl md:rounded-2xl p-4 md:p-6 text-center card-shadow hover:card-shadow-hover transition-all duration-500",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      )}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="h-10 w-10 md:h-14 md:w-14 bg-primary/10 rounded-lg md:rounded-xl flex items-center justify-center mx-auto mb-3 md:mb-4">
        <value.icon className="h-5 w-5 md:h-7 md:w-7 text-primary" />
      </div>
      <h3 className="font-semibold text-sm md:text-lg text-foreground mb-1 md:mb-2">{value.title}</h3>
      <p className="text-xs md:text-sm text-muted-foreground">{value.desc}</p>
    </div>
  );
}

const About = () => {
  const storyLeftRef = useScrollAnimation({ threshold: 0.2 });
  const storyRightRef = useScrollAnimation({ threshold: 0.2 });
  const visionRef = useScrollAnimation({ threshold: 0.2 });
  const missionRef = useScrollAnimation({ threshold: 0.2 });
  const valuesHeaderRef = useScrollAnimation({ threshold: 0.2 });
  const ctaRef = useScrollAnimation({ threshold: 0.2 });

  const milestones = [
    { year: "2010", event: "Aura College founded with 5 programs", icon: Rocket, color: "from-blue-500 to-cyan-500", bgColor: "bg-blue-50 dark:bg-blue-950/20" },
    { year: "2015", event: "UGC entitled status received", icon: Award, color: "from-purple-500 to-pink-500", bgColor: "bg-purple-50 dark:bg-purple-950/20" },
    { year: "2018", event: "NAAC A++ accreditation achieved", icon: Building2, color: "from-green-500 to-emerald-500", bgColor: "bg-green-50 dark:bg-green-950/20" },
    { year: "2020", event: "Crossed 5,000 students", icon: Users, color: "from-orange-500 to-red-500", bgColor: "bg-orange-50 dark:bg-orange-950/20" },
    { year: "2023", event: "Partnership with leading hotel chains", icon: Globe, color: "from-indigo-500 to-blue-500", bgColor: "bg-indigo-50 dark:bg-indigo-950/20" },
    { year: "2024", event: "10,000+ students enrolled", icon: TrendingUp, color: "from-yellow-500 to-orange-500", bgColor: "bg-yellow-50 dark:bg-yellow-950/20" },
  ];

  return (
    <Layout>
      {/* Hero */}
      <section className="relative text-white py-12 md:py-16 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1497633762265-9d179a990aa6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')"
          }}
        ></div>
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About Aura College</h1>
            <p className="text-xl opacity-90">
              Transforming lives through quality hotel management education since 2010. 
              We're India's leading hotel management college, committed to making world-class hotel management education accessible to all.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-card">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <StatCard key={i} stat={stat} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div ref={storyLeftRef.ref} className={cn(
              "transition-all duration-700",
              storyLeftRef.isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            )}>
              <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
                Our Story
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Pioneering Hotel Management Education in India
              </h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Founded in 2010, Aura College began with a simple mission: to make quality hotel management education accessible 
                  to every aspiring student regardless of their location or circumstances.
                </p>
                <p>
                  Over the years, we've grown from a small initiative to India's most trusted hotel management college, 
                  serving thousands of students across hotel management, food production, and bartending programs. Our journey has been marked by continuous 
                  innovation, academic excellence, and unwavering commitment to student success.
                </p>
                <p>
                  Today, we stand as a UGC-entitled, NAAC A++ accredited institution, recognized globally 
                  for our quality hotel management education and partnerships with leading hotel chains.
                </p>
              </div>
              <Link to="/programs" className="inline-block mt-6">
                <Button size="lg">
                  Explore Programs <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
            </div>
            <div ref={storyRightRef.ref} className={cn(
              "space-y-6 transition-all duration-700",
              storyRightRef.isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            )} style={{ transitionDelay: "200ms" }}>
              {/* Header */}
              <div className="flex items-center gap-3 mb-6">
                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-md">
                  <Award className="h-6 w-6 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground">Milestones</h3>
                  <p className="text-sm text-muted-foreground">Our Journey Through Time</p>
                </div>
              </div>

              {/* Card Grid Layout */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {milestones.map((item, i) => (
                  <MilestoneCard key={i} item={item} index={i} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-muted/50">
        <div className="container">
          <div className="grid grid-cols-2 gap-4 md:gap-8">
            <div ref={visionRef.ref} className={cn(
              "bg-card rounded-xl md:rounded-2xl p-4 md:p-8 card-shadow transition-all duration-700",
              visionRef.isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            )}>
              <div className="h-10 w-10 md:h-14 md:w-14 hero-gradient rounded-lg md:rounded-xl flex items-center justify-center mb-4 md:mb-6">
                <Eye className="h-5 w-5 md:h-7 md:w-7 text-primary-foreground" />
              </div>
              <h3 className="text-lg md:text-2xl font-bold text-foreground mb-2 md:mb-4">Our Vision</h3>
              <p className="text-xs md:text-base text-muted-foreground leading-relaxed">
                To be India's most trusted hotel management college, empowering 
                students to achieve their dreams in the hotel management industry through quality education, 
                practical training, and industry partnerships.
              </p>
            </div>
            <div ref={missionRef.ref} className={cn(
              "bg-card rounded-xl md:rounded-2xl p-4 md:p-8 card-shadow transition-all duration-700",
              missionRef.isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            )} style={{ transitionDelay: "200ms" }}>
              <div className="h-10 w-10 md:h-14 md:w-14 hero-gradient rounded-lg md:rounded-xl flex items-center justify-center mb-4 md:mb-6">
                <Target className="h-5 w-5 md:h-7 md:w-7 text-primary-foreground" />
              </div>
              <h3 className="text-lg md:text-2xl font-bold text-foreground mb-2 md:mb-4">Our Mission</h3>
              <p className="text-xs md:text-base text-muted-foreground leading-relaxed">
                To provide comprehensive, industry-relevant hotel management education that 
                prepares students for successful careers in hotel management, food production, and bartending while fostering practical skills, 
                innovation, and professional excellence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-background">
        <div className="container">
          <div ref={valuesHeaderRef.ref} className={cn(
            "text-center mb-12 transition-all duration-700",
            valuesHeaderRef.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Core Values</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {values.map((value, i) => (
              <ValueCard key={i} value={value} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 hero-gradient text-primary-foreground">
        <div className="container text-center">
          <div ref={ctaRef.ref} className={cn(
            "transition-all duration-700",
            ctaRef.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Join Aura College?</h2>
            <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              Take the first step towards your dream career. Apply now for our January 2026 batch.
            </p>
            <Link to="/apply">
              <Button variant="white" size="xl">
                Apply Now <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
