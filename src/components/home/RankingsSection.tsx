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
    rank: "15+",
    title: "College Experience",
    org: "15+ years of excellence with 10 dedicated faculty members",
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
        "group relative overflow-hidden rounded-2xl border border-border/30 p-5 md:p-6 text-center shadow-md transition-all duration-500 hover:-translate-y-2 hover:shadow-xl",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      )}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Gradient Background - Always Visible */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-50 via-blue-50/50 to-white"></div>
      
      {/* Subtle Glow Effect */}
      <div className={`absolute inset-0 bg-gradient-to-r ${item.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>

      <div className="relative mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/80 shadow-sm group-hover:shadow-md group-hover:scale-110 transition-all duration-300">
        <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${item.color} text-white shadow-md`}>
          <item.icon className="h-5 w-5" />
        </div>
      </div>

      <div className="relative mb-1 text-2xl md:text-3xl font-semibold text-black drop-shadow-[0_1px_1px_rgba(255,255,255,0.9)]">
        {item.rank}
      </div>
      <h3 className="mb-1 text-sm md:text-base font-medium text-black drop-shadow-[0_1px_1px_rgba(255,255,255,0.9)]">
        {item.title}
      </h3>
      <p className="text-xs md:text-sm text-black leading-relaxed drop-shadow-[0_1px_1px_rgba(255,255,255,0.9)]">
        {item.org}
      </p>
    </div>
  );
}

export function RankingsSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <section 
      ref={ref} 
      className="py-20 relative overflow-hidden"
      style={{
        backgroundImage: 'url("/rankings-background.jpeg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Preload background image */}
      <img 
        src="/rankings-background.jpeg" 
        alt="" 
        className="sr-only" 
        loading="lazy"
        decoding="async"
        fetchPriority="low"
      />
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/90 via-white/85 to-white/90 z-0"></div>

      <div className="container relative z-10">
        <div className={cn(
          "text-center mb-12 transition-all duration-700",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        )}>
          <span className="inline-block px-4 py-2 mb-3 rounded-full border border-primary/10 bg-white text-xs md:text-sm font-medium text-black">
            Rankings & Accreditations
          </span>
          <h2 className="text-3xl md:text-4xl font-semibold text-black mb-3 drop-shadow-[0_1px_1px_rgba(255,255,255,0.9)]">
            Trusted by students,{" "}
            <span className="text-primary">backed by rankings</span>
          </h2>
          <p className="text-black max-w-2xl mx-auto drop-shadow-[0_1px_1px_rgba(255,255,255,0.9)]">
            Recognized for quality in hotel management education, with 10 experienced faculty members
            and master classes led by international industry experts.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {rankings.map((item, index) => (
            <div
              key={index}
              className={cn(
                "transition-all duration-700",
                isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-12 scale-95"
              )}
              style={{ transitionDelay: `${index * 120}ms` }}
            >
              <RankingCard item={item} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
