import { Laptop, Award, Users, Briefcase, Globe, Clock, BookOpen, HeadphonesIcon } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";
import { FeatureCard } from "./FeatureCard";

const features = [
  {
    icon: Laptop,
    title: "Practical Training",
    description: "Hands-on training in hotel labs and kitchen facilities. Learn real-world hotel management skills with industry-standard equipment.",
  },
  {
    icon: Award,
    title: "UGC Recognized Programs",
    description: "All our diploma programs are recognized by UGC and equivalent to regular campus programs.",
  },
  {
    icon: Users,
    title: "Expert Faculty",
    description: "Learn from industry experts and experienced hotel management professionals with real-world hotel management experience.",
  },
  {
    icon: Briefcase,
    title: "Career Support",
    description: "Dedicated placement assistance with 500+ hotel chains and hotel management recruiters for career growth.",
  },
  {
    icon: Globe,
    title: "Industry Partnerships",
    description: "Partnerships with leading hotel chains like Taj, Marriott, and ITC for internships and placements.",
  },
  {
    icon: Clock,
    title: "Flexible Learning",
    description: "Balance work, life, and studies with flexible class schedules and practical training sessions.",
  },
  {
    icon: BookOpen,
    title: "Industry Curriculum",
    description: "Updated curriculum aligned with hotel management industry trends and 5-star hotel requirements.",
  },
  {
    icon: HeadphonesIcon,
    title: "24/7 Support",
    description: "Round-the-clock student support for academic, practical training, and career assistance.",
  },
];

export function FeaturesSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <section ref={ref} className="py-20 relative overflow-hidden bg-gradient-to-b from-white to-blue-50/30">
      {/* Subtle Background Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-blue-50/40 to-transparent"></div>
      <div className="absolute bottom-0 left-0 w-1/3 h-full bg-gradient-to-r from-primary/5 to-transparent"></div>

      <div className="container relative z-10">
        <div className={cn(
          "text-center mb-14 transition-all duration-700",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        )}>
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            Why Choose Us
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            The Aura College <span className="text-gradient">Advantage</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Experience world-class hotel management education with practical training, industry partnerships, and comprehensive career support
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className={cn(
                "transition-all duration-700",
                isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-12 scale-95"
              )}
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <FeatureCard
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                index={index}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
