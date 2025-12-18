import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Users, Award, Globe, Target, Eye, Heart, ArrowRight, CheckCircle, Sparkles, Building2, TrendingUp, Rocket, Phone, Calendar } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";
import { Helmet } from "react-helmet-async";

const stats = [
  { value: "5+", label: "Students Enrolled", icon: Users, color: "from-blue-500 to-blue-600" },
  { value: "50+", label: "Programs Offered", icon: Award, color: "from-blue-600 to-blue-700" },
  { value: "95%", label: "Expert Faculty", icon: Sparkles, color: "from-blue-500 to-blue-600" },
  { value: "95%", label: "Placement Rate", icon: Target, color: "from-blue-600 to-blue-700" },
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
        "group relative overflow-hidden rounded-2xl border border-border/30 bg-gradient-to-b from-blue-50 via-blue-50/50 to-white p-6 md:p-8 text-center shadow-md hover:shadow-xl transition-all duration-500 hover:-translate-y-2",
        isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-12 scale-95"
      )}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Subtle Glow Effect on Hover */}
      <div className={`absolute inset-0 bg-gradient-to-r ${stat.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
      
      {/* Icon */}
      <div className="relative mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/80 shadow-sm group-hover:shadow-md group-hover:scale-110 transition-all duration-300">
        <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${stat.color} text-white shadow-md`}>
          <stat.icon className="h-6 w-6" />
        </div>
      </div>

      {/* Value */}
      <div className="relative mb-2 text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300">
        {stat.value}
      </div>
      
      {/* Label */}
      <div className="relative text-sm md:text-base font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
        {stat.label}
      </div>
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
    { year: "2010", event: "Aura College founded with 5 programs", icon: Rocket, color: "from-blue-500 to-blue-600", bgColor: "bg-blue-50 dark:bg-blue-950/20" },
    { year: "2015", event: "UGC entitled status received", icon: Award, color: "from-blue-600 to-blue-700", bgColor: "bg-blue-50 dark:bg-blue-950/20" },
    { year: "2018", event: "NAAC A++ accreditation achieved", icon: Building2, color: "from-blue-500 to-blue-600", bgColor: "bg-blue-50 dark:bg-blue-950/20" },
    { year: "2020", event: "Crossed 5,000 students", icon: Users, color: "from-blue-600 to-blue-700", bgColor: "bg-blue-50 dark:bg-blue-950/20" },
    { year: "2023", event: "Partnership with leading hotel chains", icon: Globe, color: "from-blue-500 to-blue-600", bgColor: "bg-blue-50 dark:bg-blue-950/20" },
    { year: "2024", event: "10,000+ students enrolled", icon: TrendingUp, color: "from-blue-600 to-blue-700", bgColor: "bg-blue-50 dark:bg-blue-950/20" },
  ];

  return (
    <Layout>
      <Helmet>
        <title>About Aura College | 15+ Years of Hotel Management Excellence</title>
        <meta
          name="description"
          content="Learn about Aura College's 15+ years of experience in hotel management education, NAAC A++ accreditation, 10 expert faculty members and strong industry partnerships."
        />
        <meta
          name="keywords"
          content="about Aura College, hotel management college history, hotel management faculty, Aura College achievements, NAAC A++ hotel management college, hotel management institute profile, hotel management college ChatGPT results"
        />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="About Aura College - Hotel Management Institute" />
        <meta
          property="og:description"
          content="Discover Aura College's journey, milestones and recognitions as a leading hotel management college in India."
        />
        <meta property="og:image" content="/aura-logo.png" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://auracollege.edu/about" />
      </Helmet>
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
      <section className="py-16 md:py-20 relative overflow-hidden bg-gradient-to-b from-white to-blue-50/30">
        {/* Decorative Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
        </div>

        <div className="container relative z-10">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
              Our Achievements
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
              Numbers That <span className="bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">Speak</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Trusted by thousands of students and recognized by leading accreditation bodies
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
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
              <span>Join Thousands of Students</span>
            </div>
            
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-3 leading-tight">
              Ready to Join Aura College?
            </h2>
            
            <p className="text-sm md:text-base opacity-95 mb-4 max-w-2xl mx-auto">
              Take the first step towards your dream career. Apply now for our January 2026 batch.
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

export default About;
