import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { CheckCircle, ArrowRight, Shield, Clock, Award } from "lucide-react";
import { Helmet } from "react-helmet-async";

const programs = [
  "Diploma in Hotel Management (12 Months - 10th Pass)",
  "Advance Diploma in Hotel Management (18 Months - 12th Pass)",
  "P.G. Diploma in Hotel Management (12 Months - Any Degree)",
  "Diploma in Food Production (12 Months - 10th Pass)",
  "Diploma in Bartending (12 Months - 10th Pass)",
];

const Apply = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: "", lastName: "", email: "", phone: "", dob: "",
    program: "", qualification: "", percentage: "", address: "", city: "", state: "", pincode: "",
  });
  const { toast } = useToast();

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
          formName: "Application Form",
          ...formData,
        }),
      });

      if (response.ok) {
        toast({
          title: "Application Submitted!",
          description: "Our team will contact you within 24 hours.",
        });
        // Optionally reset form and step
        // setStep(1);
        // setFormData({
        //   firstName: "", lastName: "", email: "", phone: "", dob: "",
        //   program: "", qualification: "", percentage: "", address: "", city: "", state: "", pincode: "",
        // });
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
        <title>Apply Online | Aura College Hotel Management Application Form</title>
        <meta
          name="description"
          content="Fill out the Aura College online application form for hotel management, food production and bartending diploma programs. Quick 5-minute secure process."
        />
        <meta
          name="keywords"
          content="Aura College application form, apply online hotel management, hotel management online application, Aura College admission form, apply Aura College ChatGPT"
        />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Apply Online - Aura College Hotel Management" />
        <meta
          property="og:description"
          content="Submit your application for Aura College hotel management diploma programs in minutes."
        />
        <meta property="og:image" content="/aura-logo.png" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://auracollege.edu/apply" />
      </Helmet>
      {/* Hero */}
      <section className="relative text-white py-10 md:py-12 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1501504905252-473c47e087f8?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')"
          }}
        ></div>
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Apply for Admission</h1>
            <p className="text-lg opacity-90">
              Complete your application in just 5 minutes. Our team will guide you through the rest.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-8 bg-card border-b border-border">
        <div className="container">
          <div className="flex flex-wrap justify-center gap-8">
            {[
              { icon: Clock, text: "Quick 5-minute process" },
              { icon: Shield, text: "100% secure & encrypted" },
              { icon: Award, text: "20% early bird scholarship" },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2 text-sm">
                <item.icon className="h-5 w-5 text-primary" />
                <span className="text-muted-foreground">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section className="py-16 bg-background">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            {/* Progress Steps */}
            <div className="flex items-center justify-between mb-12">
              {["Personal Info", "Program Selection", "Address"].map((label, i) => (
                <div key={i} className="flex items-center">
                  <div className={`h-10 w-10 rounded-full flex items-center justify-center font-semibold ${
                    step > i + 1 ? "bg-accent text-accent-foreground" : 
                    step === i + 1 ? "hero-gradient text-primary-foreground" : "bg-muted text-muted-foreground"
                  }`}>
                    {step > i + 1 ? <CheckCircle className="h-5 w-5" /> : i + 1}
                  </div>
                  <span className={`ml-2 text-sm hidden md:block ${step === i + 1 ? "text-foreground font-medium" : "text-muted-foreground"}`}>
                    {label}
                  </span>
                  {i < 2 && <div className={`w-12 md:w-24 h-1 mx-2 rounded ${step > i + 1 ? "bg-accent" : "bg-muted"}`} />}
                </div>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="bg-card rounded-2xl p-8 card-shadow">
              {step === 1 && (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold text-foreground mb-4">Personal Information</h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1 block">First Name *</label>
                      <Input
                        placeholder="John"
                        value={formData.firstName}
                        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1 block">Last Name *</label>
                      <Input
                        placeholder="Doe"
                        value={formData.lastName}
                        onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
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
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1 block">Phone *</label>
                      <Input
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1 block">Date of Birth *</label>
                    <Input
                      type="date"
                      value={formData.dob}
                      onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                      required
                    />
                  </div>
                  <Button type="button" onClick={() => setStep(2)} className="w-full" size="lg">
                    Continue <ArrowRight className="h-5 w-5" />
                  </Button>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold text-foreground mb-4">Program Selection</h2>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1 block">Select Program *</label>
                    <Select value={formData.program} onValueChange={(val) => setFormData({ ...formData, program: val })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Choose your program" />
                      </SelectTrigger>
                      <SelectContent>
                        {programs.map((p) => (
                          <SelectItem key={p} value={p}>{p}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1 block">Highest Qualification *</label>
                      <Select value={formData.qualification} onValueChange={(val) => setFormData({ ...formData, qualification: val })}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select qualification" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="10+2">10+2 / Intermediate</SelectItem>
                          <SelectItem value="graduation">Graduation</SelectItem>
                          <SelectItem value="postgraduation">Post Graduation</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1 block">Percentage *</label>
                      <Input
                        placeholder="75%"
                        value={formData.percentage}
                        onChange={(e) => setFormData({ ...formData, percentage: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Button type="button" variant="outline" onClick={() => setStep(1)} className="flex-1" size="lg">
                      Back
                    </Button>
                    <Button type="button" onClick={() => setStep(3)} className="flex-1" size="lg">
                      Continue <ArrowRight className="h-5 w-5" />
                    </Button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-6">
                  <h2 className="text-xl font-semibold text-foreground mb-4">Address Details</h2>
                  <div>
                    <label className="text-sm font-medium text-foreground mb-1 block">Address *</label>
                    <Input
                      placeholder="Street address"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      required
                    />
                  </div>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1 block">City *</label>
                      <Input
                        placeholder="Mumbai"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1 block">State *</label>
                      <Input
                        placeholder="Maharashtra"
                        value={formData.state}
                        onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1 block">PIN Code *</label>
                      <Input
                        placeholder="400001"
                        value={formData.pincode}
                        onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Button type="button" variant="outline" onClick={() => setStep(2)} className="flex-1" size="lg">
                      Back
                    </Button>
                    <Button type="submit" className="flex-1" size="lg">
                      Submit Application
                    </Button>
                  </div>
                </div>
              )}
            </form>

            <p className="text-center text-sm text-muted-foreground mt-6">
              By submitting, you agree to our Terms of Service and Privacy Policy.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Apply;
