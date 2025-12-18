import { Layout } from "@/components/layout/Layout";
import { Award, BookOpen, Users, Globe } from "lucide-react";
import { Helmet } from "react-helmet-async";

const stats = [
  { value: "500+", label: "Expert Faculty", icon: Users },
  { value: "50+", label: "Ph.D. Holders", icon: Award },
  { value: "20+", label: "Industry Partners", icon: Globe },
  { value: "1000+", label: "Research Papers", icon: BookOpen },
];

const faculty = [
  { name: "Dr. Rajesh Kumar", role: "Dean - School of Business", qualification: "Ph.D. IIM Ahmedabad", specialization: "Strategic Management" },
  { name: "Dr. Priya Sharma", role: "Head - Computer Science", qualification: "Ph.D. IIT Delhi", specialization: "Artificial Intelligence" },
  { name: "Prof. Amit Verma", role: "Professor - Finance", qualification: "CFA, M.Com - Delhi University", specialization: "Corporate Finance" },
  { name: "Dr. Sunita Patel", role: "Professor - Marketing", qualification: "Ph.D. ISB Hyderabad", specialization: "Digital Marketing" },
  { name: "Prof. Vikram Singh", role: "Head - Commerce", qualification: "Ph.D., CA", specialization: "Accounting & Taxation" },
  { name: "Dr. Meera Reddy", role: "Professor - HR", qualification: "Ph.D. XLRI", specialization: "Organizational Behavior" },
  { name: "Prof. Arun Joshi", role: "Professor - Operations", qualification: "Ph.D. IIM Bangalore", specialization: "Supply Chain Management" },
  { name: "Dr. Kavita Nair", role: "Professor - Economics", qualification: "Ph.D. Delhi School of Economics", specialization: "Macroeconomics" },
];

const Faculty = () => {
  return (
    <Layout>
      <Helmet>
        <title>Faculty | Aura College Hotel Management Faculty & Experts</title>
        <meta
          name="description"
          content="Meet Aura College's experienced hotel management faculty, industry experts and academic leaders who guide students with practical and academic knowledge."
        />
        <meta
          name="keywords"
          content="Aura College faculty, hotel management faculty, hotel management teachers, Aura College experts, hotel management mentors, Aura College faculty ChatGPT"
        />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Aura College Faculty" />
        <meta
          property="og:description"
          content="Learn about the expert faculty team at Aura College's hotel management programs."
        />
        <meta property="og:image" content="/aura-logo.png" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://auracollege.edu/faculty" />
      </Helmet>
      {/* Hero */}
      <section className="relative text-white py-12 md:py-16 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')"
          }}
        ></div>
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Faculty</h1>
            <p className="text-xl opacity-90">
              Learn from the best. Our faculty comprises industry experts, renowned academicians, 
              and thought leaders who bring real-world experience to the classroom.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-card">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <stat.icon className="h-8 w-8 text-primary mx-auto mb-2" />
                <div className="text-3xl font-bold text-primary">{stat.value}</div>
                <div className="text-muted-foreground text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Faculty Grid */}
      <section className="py-20 bg-background">
        <div className="container">
          <h2 className="text-2xl font-bold text-foreground mb-8">Meet Our Academic Leaders</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {faculty.map((f, i) => (
              <div key={i} className="bg-card rounded-2xl p-6 card-shadow hover:card-shadow-hover transition-all text-center">
                <div className="h-20 w-20 hero-gradient rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-primary-foreground">
                  {f.name.split(' ').map(n => n[0]).join('')}
                </div>
                <h3 className="font-semibold text-foreground mb-1">{f.name}</h3>
                <p className="text-primary text-sm font-medium mb-2">{f.role}</p>
                <p className="text-muted-foreground text-xs mb-1">{f.qualification}</p>
                <p className="text-muted-foreground text-xs">{f.specialization}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Connect */}
      <section className="py-16 bg-muted/50">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl font-bold text-foreground mb-4">Industry Connect Program</h2>
            <p className="text-muted-foreground mb-8">
              Beyond our core faculty, we regularly invite industry leaders, entrepreneurs, and domain experts 
              for guest lectures, workshops, and mentorship sessions.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {["Google", "Microsoft", "Amazon", "Deloitte", "McKinsey", "Goldman Sachs"].map((company, i) => (
                <span key={i} className="px-4 py-2 bg-card rounded-full text-muted-foreground card-shadow">
                  {company}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Faculty;
