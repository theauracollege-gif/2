import { Award, Star, Trophy, Medal } from "lucide-react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";

const rankings = [
  {
    icon: Trophy,
    rank: "#1",
    title: "Hotel Management Institute",
    org: "National Hotel School Rankings 2025",
    color: "from-sky-400 to-blue-600",
  },
  {
    icon: Star,
    rank: "5★",
    title: "Student Experience",
    org: "Learner Satisfaction Score",
    color: "from-sky-400 to-blue-500",
  },
  {
    icon: Award,
    rank: "A++",
    title: "NAAC Accreditation",
    org: "National Assessment & Accreditation Council",
    color: "from-emerald-400 to-emerald-600",
  },
  {
    icon: Medal,
    rank: "Top 10",
    title: "Placement Outcomes",
    org: "Hotel Management & Tourism Category",
    color: "from-violet-400 to-indigo-600",
  },
];

interface RankingCardProps {
  item: typeof rankings[0];
  index: number;
}

function RankingCard({ item, index }: RankingCardProps) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <div
      ref={ref}
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-border/70 bg-card/80 p-5 md:p-6 text-center shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      )}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className={`absolute inset-x-6 -top-12 h-24 rounded-full bg-gradient-to-r ${item.color} blur-3xl`} />
      </div>

      <div className="relative mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-background to-muted shadow-sm group-hover:shadow-md">
        <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${item.color} text-white`}>
          <item.icon className="h-5 w-5" />
        </div>
      </div>

      <div className="relative mb-1 text-2xl md:text-3xl font-semibold text-primary">
        {item.rank}
      </div>
      <h3 className="mb-1 text-sm md:text-base font-medium text-foreground">
        {item.title}
      </h3>
      <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
        {item.org}
      </p>
    </div>
  );
}

export function RankingsSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <section ref={ref} className="py-20 bg-muted/40">
      <div className="container">
        <div className={cn(
          "text-center mb-12 transition-all duration-700",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        )}>
          <span className="inline-block px-4 py-2 mb-3 rounded-full border border-primary/10 bg-primary/5 text-xs md:text-sm font-medium text-primary">
            Rankings & Accreditations
          </span>
          <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-3">
            Trusted by students,{" "}
            <span className="text-primary">backed by rankings</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Recognized for quality in hotel management education, student experience and placement
            outcomes by leading accreditation and ranking bodies.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {rankings.map((item, index) => (
            <RankingCard key={index} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
