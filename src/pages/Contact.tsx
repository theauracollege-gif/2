import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail, MapPin, Clock, MessageCircle, Send } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { cn } from "@/lib/utils";
import { Helmet } from "react-helmet-async";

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

// Animated Contact Info Card Component
function ContactInfoCard({ item, index }: { item: typeof contactInfo[0]; index: number }) {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });
  return (
    <a
      ref={ref}
      key={index}
      href={item.href}
      className={cn(
        "bg-background rounded-xl md:rounded-2xl p-4 md:p-6 text-center card-shadow hover:card-shadow-hover transition-all duration-500 group block",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      )}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="h-10 w-10 md:h-14 md:w-14 bg-primary/10 rounded-lg md:rounded-xl flex items-center justify-center mx-auto mb-3 md:mb-4 group-hover:bg-primary transition-colors">
        <item.icon className="h-5 w-5 md:h-7 md:w-7 text-primary group-hover:text-primary-foreground transition-colors" />
      </div>
      <h3 className="font-semibold text-xs md:text-base text-foreground mb-1">{item.title}</h3>
      <p className="text-primary font-medium text-xs md:text-base">{item.value}</p>
      <p className="text-xs md:text-sm text-muted-foreground mt-1">{item.subtitle}</p>
    </a>
  );
}

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const { toast } = useToast();
  const formRef = useScrollAnimation({ threshold: 0.2 });
  const mapRef = useScrollAnimation({ threshold: 0.2 });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch("https://formspree.io/f/xykggoay", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          formName: "Contact Form",
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          subject: formData.subject,
          message: formData.message,
        }),
      });

      if (response.ok) {
        toast({
          title: "Message Sent!",
          description: "We'll get back to you within 24 hours.",
        });
        setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
      } else {
        toast({
          title: "Something went wrong",
          description: "Please try again in a few minutes.",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Formspree error:", error);
      toast({
        title: "Network error",
        description: "Please check your connection and try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <Layout>
      <Helmet>
        <title>Contact Aura College | Hotel Management College Contact Details</title>
        <meta
          name="description"
          content="Contact Aura College for admissions, programs, placements and support. View phone numbers, address and send us a message online."
        />
        <meta
          name="keywords"
          content="Aura College contact, hotel management college contact, Aura College phone number, Aura College address, contact hotel management college, contact Aura College ChatGPT"
        />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Contact Aura College" />
        <meta
          property="og:description"
          content="Reach Aura College via phone, email or campus visit for all hotel management course and admission queries."
        />
        <meta property="og:image" content="/aura-logo.png" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://auracollege.edu/contact" />
      </Helmet>
      {/* Hero */}
      <section className="relative text-white py-12 md:py-16 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')"
          }}
        ></div>
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="container relative z-10">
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
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {contactInfo.map((item, i) => (
              <ContactInfoCard key={i} item={item} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-20 bg-background">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <div ref={formRef.ref} className={cn(
              "bg-card rounded-2xl p-8 card-shadow transition-all duration-700",
              formRef.isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            )}>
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
            <div ref={mapRef.ref} className={cn(
              "bg-muted rounded-2xl overflow-hidden transition-all duration-700",
              mapRef.isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            )} style={{ transitionDelay: "200ms" }}>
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

    </Layout>
  );
};

export default Contact;
