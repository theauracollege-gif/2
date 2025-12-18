import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Phone, Mail, MessageCircle, Clock, FileQuestion, BookOpen } from "lucide-react";
import { Helmet } from "react-helmet-async";

const supportOptions = [
  { icon: Phone, title: "Phone Support", desc: "1800-123-456 (Toll Free)", subtitle: "Mon-Sat, 9AM-8PM" },
  { icon: Mail, title: "Email Support", desc: "info@theauracollege.com", subtitle: "Response within 24 hours" },
  { icon: MessageCircle, title: "Live Chat", desc: "Chat with our team", subtitle: "Available 24/7" },
];

const StudentSupport = () => (
  <Layout>
    <Helmet>
      <title>Student Support | Aura College Hotel Management Support</title>
      <meta
        name="description"
        content="Get help from Aura College student support team for hotel management course, exams, LMS access and general queries."
      />
      <meta
        name="keywords"
        content="Aura College student support, hotel management support, Aura College helpdesk, hotel management student help, Aura College support ChatGPT"
      />
      <meta name="robots" content="index, follow" />
      <meta property="og:title" content="Aura College Student Support" />
      <meta
        property="og:description"
        content="Find contact options for Aura College hotel management student support team."
      />
      <meta property="og:image" content="/aura-logo.png" />
      <meta property="og:type" content="website" />
      <meta property="og:url" content="https://auracollege.edu/student-support" />
    </Helmet>
    <section className="relative text-white py-12 md:py-16 overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')"
        }}
      ></div>
      <div className="absolute inset-0 bg-black/60"></div>
      <div className="container relative z-10">
        <h1 className="text-4xl md:text-5xl font-bold mb-6">Student Support</h1>
        <p className="text-xl opacity-90">We're here to help you succeed. Reach out anytime.</p>
      </div>
    </section>
    <section className="py-16 bg-background">
      <div className="container">
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {supportOptions.map((s, i) => (
            <div key={i} className="bg-card rounded-2xl p-6 text-center card-shadow">
              <s.icon className="h-10 w-10 text-primary mx-auto mb-4" />
              <h3 className="font-bold text-foreground mb-1">{s.title}</h3>
              <p className="text-primary font-medium">{s.desc}</p>
              <p className="text-muted-foreground text-sm">{s.subtitle}</p>
            </div>
          ))}
        </div>
        <div className="text-center">
          <Link to="/faqs"><Button size="lg">View FAQs</Button></Link>
        </div>
      </div>
    </section>
  </Layout>
);

export default StudentSupport;
