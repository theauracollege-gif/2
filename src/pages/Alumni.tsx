import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Users, Globe, Award, Briefcase, ArrowRight } from "lucide-react";
import { Helmet } from "react-helmet-async";

const stats = [
  { value: "50,000+", label: "Alumni Network", icon: Users },
  { value: "40+", label: "Countries", icon: Globe },
  { value: "500+", label: "Leadership Positions", icon: Award },
  { value: "₹50 Cr+", label: "Combined Salary", icon: Briefcase },
];

const successStories = [
  { name: "Rahul Sharma", batch: "Advance Diploma in Hotel Management 2020", role: "Hotel Manager, Taj Hotels", story: "Aura College gave me the flexibility to learn while working. The hotel management program transformed my career trajectory in the hotel management industry." },
  { name: "Priya Patel", batch: "Diploma in Hotel Management 2019", role: "Restaurant Owner", story: "The entrepreneurship support at Aura College helped me launch my restaurant. Now we're a team of 50+." },
  { name: "Arun Kumar", batch: "P.G. Diploma in Hotel Management 2021", role: "General Manager, Luxury Hotel", story: "The rigorous curriculum and industry exposure prepared me for leadership roles in hotel management." },
  { name: "Sneha Reddy", batch: "Diploma in Bartending 2020", role: "Bar Manager, Five-Star Hotel", story: "The comprehensive bartending training at Aura College was excellent. Landed my dream job right after graduation." },
];

const Alumni = () => {
  return (
    <Layout>
      <Helmet>
        <title>Alumni | Aura College Hotel Management Alumni Network</title>
        <meta
          name="description"
          content="Explore Aura College's 50,000+ hotel management alumni network, success stories, global presence and alumni benefits."
        />
        <meta
          name="keywords"
          content="Aura College alumni, hotel management alumni, Aura College success stories, alumni network, Aura College alumni ChatGPT"
        />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Aura College Alumni Network" />
        <meta
          property="og:description"
          content="Discover the global alumni community of Aura College hotel management programs."
        />
        <meta property="og:image" content="/aura-logo.png" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://auracollege.edu/alumni" />
      </Helmet>
      {/* Hero */}
      <section className="relative text-white py-12 md:py-16 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')"
          }}
        ></div>
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Alumni Network</h1>
            <p className="text-xl opacity-90">
              Join a global community of 50,000+ successful professionals. 
              Our alumni are leaders, innovators, and changemakers across industries.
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

      {/* Success Stories */}
      <section className="py-20 bg-background">
        <div className="container">
          <h2 className="text-2xl font-bold text-foreground mb-8 text-center">Alumni Success Stories</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {successStories.map((alumni, i) => (
              <div key={i} className="bg-card rounded-2xl p-6 card-shadow">
                <div className="flex items-start gap-4 mb-4">
                  <div className="h-14 w-14 hero-gradient rounded-full flex items-center justify-center text-xl font-bold text-primary-foreground shrink-0">
                    {alumni.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{alumni.name}</h3>
                    <p className="text-primary text-sm">{alumni.role}</p>
                    <p className="text-muted-foreground text-xs">{alumni.batch}</p>
                  </div>
                </div>
                <p className="text-muted-foreground italic">"{alumni.story}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 bg-muted/50">
        <div className="container">
          <h2 className="text-2xl font-bold text-foreground mb-8 text-center">Alumni Benefits</h2>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { title: "Networking Events", desc: "Regular meetups, conferences, and reunions" },
              { title: "Job Portal Access", desc: "Exclusive job postings from partner companies" },
              { title: "Mentorship Program", desc: "Guide current students & build connections" },
              { title: "Lifetime Learning", desc: "Free access to new courses and webinars" },
              { title: "Alumni Directory", desc: "Connect with 50,000+ professionals globally" },
              { title: "Special Discounts", desc: "Exclusive offers from partner brands" },
            ].map((benefit, i) => (
              <div key={i} className="bg-card rounded-xl p-5 card-shadow text-center">
                <h3 className="font-semibold text-foreground mb-2">{benefit.title}</h3>
                <p className="text-muted-foreground text-sm">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 hero-gradient text-primary-foreground">
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-4">Become Part of Our Global Alumni Network</h2>
          <p className="text-lg opacity-90 mb-8">Join Aura College and connect with thousands of successful hotel management professionals</p>
          <Link to="/apply">
            <Button variant="white" size="xl">
              Apply Now <ArrowRight className="h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default Alumni;
