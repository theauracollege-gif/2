import { Layout } from "@/components/layout/Layout";
import { Award, Shield, Globe, CheckCircle } from "lucide-react";

const recognitions = [
  { title: "UGC Entitled", desc: "University Grants Commission recognized online degrees", icon: Shield },
  { title: "NAAC A++", desc: "Highest grade accreditation from NAAC", icon: Award },
  { title: "NIRF Ranked", desc: "Top 10 in NIRF India Rankings", icon: Globe },
  { title: "QS 5 Star", desc: "5-Star rating in QS World Rankings", icon: Award },
];

const Recognitions = () => (
  <Layout>
    <section className="hero-gradient text-primary-foreground py-20">
      <div className="container"><h1 className="text-4xl md:text-5xl font-bold mb-6">Recognitions & Accreditations</h1></div>
    </section>
    <section className="py-20 bg-background">
      <div className="container">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {recognitions.map((r, i) => (
            <div key={i} className="bg-card rounded-2xl p-6 text-center card-shadow">
              <r.icon className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="font-bold text-foreground mb-2">{r.title}</h3>
              <p className="text-muted-foreground text-sm">{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default Recognitions;
