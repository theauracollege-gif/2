import { Award, Star, Trophy, Medal } from "lucide-react";

const rankings = [
  {
    icon: Trophy,
    rank: "#1",
    title: "World University Rankings",
    org: "THE Rankings 2026",
    color: "bg-yellow-500",
  },
  {
    icon: Star,
    rank: "5★",
    title: "QS Star Rating",
    org: "QS World Rankings",
    color: "bg-blue-500",
  },
  {
    icon: Award,
    rank: "A++",
    title: "NAAC Accreditation",
    org: "National Assessment",
    color: "bg-green-500",
  },
  {
    icon: Medal,
    rank: "#5",
    title: "NIRF India Rankings",
    org: "Ministry of Education",
    color: "bg-purple-500",
  },
];

export function RankingsSection() {
  return (
    <section className="py-16 bg-card">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Rankings & <span className="text-gradient">Accreditations</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Recognized globally for academic excellence and innovation in education
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {rankings.map((item, index) => (
            <div
              key={index}
              className="bg-background rounded-2xl p-6 text-center card-shadow hover:card-shadow-hover transition-all duration-300 hover:-translate-y-1"
            >
              <div className={`h-14 w-14 ${item.color} rounded-xl flex items-center justify-center mx-auto mb-4`}>
                <item.icon className="h-7 w-7 text-white" />
              </div>
              <div className="text-3xl font-bold text-primary mb-2">{item.rank}</div>
              <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.org}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
