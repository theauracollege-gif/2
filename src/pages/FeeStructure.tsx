import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle, CreditCard, Percent, Shield } from "lucide-react";
import { Helmet } from "react-helmet-async";

const fees = [
  { program: "Diploma in Hotel Management", duration: "12 Months", total: "Contact Us", perSem: "-", emi: "-" },
  { program: "Advance Diploma in Hotel Management", duration: "18 Months", total: "Contact Us", perSem: "-", emi: "-" },
  { program: "P.G. Diploma in Hotel Management", duration: "12 Months", total: "Contact Us", perSem: "-", emi: "-" },
  { program: "Diploma in Food Production", duration: "12 Months", total: "Contact Us", perSem: "-", emi: "-" },
  { program: "Diploma in Bartending", duration: "12 Months", total: "Contact Us", perSem: "-", emi: "-" },
];

const paymentOptions = [
  { icon: CreditCard, title: "One-Time Payment", desc: "Pay full fee and get 5% discount", highlight: "5% OFF" },
  { icon: Shield, title: "Semester-Wise", desc: "Pay at the start of each semester", highlight: "Flexible" },
  { icon: Percent, title: "Easy EMI", desc: "0% interest EMI up to 24 months", highlight: "0% Interest" },
];

const FeeStructure = () => {
  return (
    <Layout>
      <Helmet>
        <title>Fee Structure | Aura College Hotel Management Fees & Payment Options</title>
        <meta
          name="description"
          content="View Aura College hotel management program fees, payment options, EMI plans and inclusions. Affordable fee structure with flexible payments."
        />
        <meta
          name="keywords"
          content="Aura College fee structure, hotel management course fees, hotel management fee details, Aura College EMI, hotel management fees ChatGPT"
        />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Aura College Fee Structure" />
        <meta
          property="og:description"
          content="Check detailed fee structure and payment plans for Aura College hotel management diploma programs."
        />
        <meta property="og:image" content="/aura-logo.png" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://auracollege.edu/fee-structure" />
      </Helmet>
      {/* Hero */}
      <section className="relative text-white py-12 md:py-14 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')"
          }}
        ></div>
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Fee Structure</h1>
            <p className="text-xl opacity-90">
              Affordable education with flexible payment options. No hidden charges.
            </p>
          </div>
        </div>
      </section>

      {/* Payment Options */}
      <section className="py-12 bg-card">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-6">
            {paymentOptions.map((option, i) => (
              <div key={i} className="bg-background rounded-xl p-6 card-shadow text-center">
                <div className="h-12 w-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <option.icon className="h-6 w-6 text-primary" />
                </div>
                <span className="inline-block px-3 py-1 bg-accent/10 text-accent text-xs font-semibold rounded-full mb-2">
                  {option.highlight}
                </span>
                <h3 className="font-semibold text-foreground">{option.title}</h3>
                <p className="text-sm text-muted-foreground">{option.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fee Table */}
      <section className="py-16 bg-background">
        <div className="container">
          <h2 className="text-2xl font-bold text-foreground mb-8">Program-wise Fee Details</h2>
          <div className="overflow-x-auto">
            <table className="w-full bg-card rounded-xl overflow-hidden card-shadow">
              <thead className="hero-gradient text-primary-foreground">
                <tr>
                  <th className="px-6 py-4 text-left">Program</th>
                  <th className="px-6 py-4 text-left">Duration</th>
                  <th className="px-6 py-4 text-left">Total Fee</th>
                  <th className="px-6 py-4 text-left">Per Semester</th>
                  <th className="px-6 py-4 text-left">EMI Option</th>
                  <th className="px-6 py-4 text-left">Action</th>
                </tr>
              </thead>
              <tbody>
                {fees.map((fee, i) => (
                  <tr key={i} className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors">
                    <td className="px-6 py-4 font-semibold text-foreground">{fee.program}</td>
                    <td className="px-6 py-4 text-muted-foreground">{fee.duration}</td>
                    <td className="px-6 py-4 text-primary font-semibold">{fee.total}</td>
                    <td className="px-6 py-4 text-muted-foreground">{fee.perSem}</td>
                    <td className="px-6 py-4 text-accent font-medium">{fee.emi}</td>
                    <td className="px-6 py-4">
                      <Link to="/apply">
                        <Button size="sm">Apply</Button>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Inclusions */}
      <section className="py-16 bg-muted/50">
        <div className="container">
          <h2 className="text-2xl font-bold text-foreground mb-8">What's Included in the Fee?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              "All course materials & e-books",
              "Live online classes access",
              "Recorded lecture videos",
              "Assignment & project support",
              "Exam fees (all attempts)",
              "Digital library access",
              "Career counseling sessions",
              "Placement assistance",
              "Industry certification courses",
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 bg-card p-4 rounded-lg">
                <CheckCircle className="h-5 w-5 text-accent shrink-0" />
                <span className="text-foreground">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 hero-gradient text-primary-foreground">
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Invest in Your Future?</h2>
          <p className="text-lg opacity-90 mb-8">Apply now and avail 20% early bird scholarship</p>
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

export default FeeStructure;
