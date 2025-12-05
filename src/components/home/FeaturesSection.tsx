import { Laptop, Award, Users, Briefcase, Globe, Clock, BookOpen, HeadphonesIcon } from "lucide-react";

const features = [
  {
    icon: Laptop,
    title: "100% Online Learning",
    description: "Study from anywhere with our flexible online platform. Access lectures, materials, and support 24/7.",
  },
  {
    icon: Award,
    title: "UGC Recognized Degrees",
    description: "All our degrees are recognized by UGC and equivalent to regular campus degrees.",
  },
  {
    icon: Users,
    title: "Expert Faculty",
    description: "Learn from industry experts and experienced academicians with real-world knowledge.",
  },
  {
    icon: Briefcase,
    title: "Career Support",
    description: "Dedicated placement assistance with 500+ recruiting partners for career growth.",
  },
  {
    icon: Globe,
    title: "Global Recognition",
    description: "Degrees accepted worldwide for higher studies and employment opportunities.",
  },
  {
    icon: Clock,
    title: "Flexible Schedule",
    description: "Balance work, life, and studies with self-paced learning modules.",
  },
  {
    icon: BookOpen,
    title: "Industry Curriculum",
    description: "Updated curriculum aligned with industry trends and requirements.",
  },
  {
    icon: HeadphonesIcon,
    title: "24/7 Support",
    description: "Round-the-clock student support for academic and technical assistance.",
  },
];

export function FeaturesSection() {
  return (
    <section className="py-20 bg-muted/50">
      <div className="container">
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
            Why Choose Us
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            The EduVerse <span className="text-gradient">Advantage</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Experience world-class education with cutting-edge technology and comprehensive support
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-card rounded-xl md:rounded-2xl p-4 md:p-6 card-shadow hover:card-shadow-hover transition-all duration-300 hover:-translate-y-1 group"
            >
              <div className="h-10 w-10 md:h-12 md:w-12 bg-primary/10 rounded-lg md:rounded-xl flex items-center justify-center mb-3 md:mb-4 group-hover:bg-primary group-hover:scale-110 transition-all">
                <feature.icon className="h-5 w-5 md:h-6 md:w-6 text-primary group-hover:text-primary-foreground transition-colors" />
              </div>
              <h3 className="font-semibold text-sm md:text-lg text-foreground mb-1 md:mb-2 line-clamp-2">{feature.title}</h3>
              <p className="text-xs md:text-sm text-muted-foreground leading-relaxed line-clamp-3">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
