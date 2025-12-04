import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin, Clock, MessageCircle, Send } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const contactInfo = [
  { icon: Phone, title: "College Director", value: "+91 79818 44032", subtitle: "Anuganti Mahesh Goud", href: "tel:+917981844032" },
  { icon: Phone, title: "Principal", value: "+91 77027 87674", subtitle: "Santosh Chinthala", href: "tel:+917702787674" },
  {
    icon: MapPin,
    title: "College Address",
    value: "HNO:6-5-93, Machili Bazar, Near Bustand",
    subtitle: "Opp. Birthright by Rainbow Hospital, Hanumakonda City, 506011",
    href: "#",
  },
  { icon: Clock, title: "Office Hours", value: "Mon - Sat", subtitle: "9:00 AM - 6:00 PM", href: "#" },
];

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "We'll get back to you within 24 hours.",
    });
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="hero-gradient text-primary-foreground py-20">
        <div className="container">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Contact Us</h1>
            <p className="text-xl opacity-90">
              Have questions? We're here to help. Reach out to us through any of the channels below.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-16 bg-card">
        <div className="container">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((item, i) => (
              <a
                key={i}
                href={item.href}
                className="bg-background rounded-2xl p-6 text-center card-shadow hover:card-shadow-hover transition-all group"
              >
                <div className="h-14 w-14 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary transition-colors">
                  <item.icon className="h-7 w-7 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                <p className="text-primary font-medium">{item.value}</p>
                <p className="text-sm text-muted-foreground">{item.subtitle}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <div className="bg-card rounded-2xl p-8 card-shadow">
              <div className="flex items-center gap-3 mb-6">
                <MessageCircle className="h-6 w-6 text-primary" />
                <h2 className="text-2xl font-bold text-foreground">Send us a Message</h2>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1 block">Full Name *</label>
                    <Input
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1 block">Email *</label>
                    <Input
                      type="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1 block">Phone *</label>
                    <Input
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1 block">Subject *</label>
                    <Input
                      placeholder="Admission Inquiry"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-1 block">Message *</label>
                  <Textarea
                    placeholder="Tell us how we can help..."
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                  />
                </div>
                <Button type="submit" size="lg" className="w-full">
                  <Send className="h-5 w-5" /> Send Message
                </Button>
              </form>
            </div>

            {/* Map Placeholder */}
            <div className="bg-muted rounded-2xl overflow-hidden">
              <div className="h-full min-h-[400px] flex items-center justify-center bg-gradient-to-br from-primary/10 to-accent/10">
                <div className="text-center p-8">
                  <MapPin className="h-16 w-16 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-foreground mb-2">Visit Our Campus</h3>
                  <p className="text-muted-foreground mb-4">
                    HNO:6-5-93, Machili Bazar<br />
                    Near Bustand, Hanumakonda City<br />
                    Opposite to Birthright by Rainbow Hospital<br />
                    Postal Code: 506011
                  </p>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary font-medium hover:underline"
                  >
                    Get Directions →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-16 bg-muted/50">
        <div className="container">
          <h2 className="text-2xl font-bold text-foreground mb-6 text-center">Quick Links</h2>
          <div className="grid md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {[
              { label: "Admissions", path: "/admissions" },
              { label: "Programs", path: "/programs" },
              { label: "Fee Structure", path: "/fee-structure" },
              { label: "FAQs", path: "/faqs" },
            ].map((link, i) => (
              <a
                key={i}
                href={link.path}
                className="bg-card rounded-xl p-4 text-center card-shadow hover:card-shadow-hover hover:bg-primary hover:text-primary-foreground transition-all"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
