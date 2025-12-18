import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { MessageCircle } from "lucide-react";
import { Helmet } from "react-helmet-async";

const faqs = [
  {
    category: "Admissions",
    questions: [
      { q: "What is the admission process?", a: "The admission process is simple: Fill the online application form, upload required documents, pay the application fee of ₹500, and submit. Our team will verify your documents and confirm admission within 3-5 working days." },
      { q: "What documents are required for admission?", a: "You need: 10th & 12th mark sheets, graduation certificates (for PG programs), passport photos, Aadhaar card, and category certificate if applicable." },
      { q: "Is there any entrance exam?", a: "No, there is no entrance exam. Admission is based on merit (qualifying exam marks) and document verification." },
      { q: "Can I apply for multiple programs?", a: "Yes, you can apply for multiple programs. However, you can only enroll in one program at a time." },
    ],
  },
  {
    category: "Programs & Curriculum",
    questions: [
      { q: "Are the degrees UGC recognized?", a: "Yes, all our degrees are UGC entitled and equivalent to regular campus degrees. They are recognized by all government and private organizations." },
      { q: "How are online classes conducted?", a: "Classes are conducted through our LMS platform with live sessions on weekends and recorded lectures available 24/7. You can access all materials from any device." },
      { q: "What is the duration of programs?", a: "Our Hotel Management diploma programs range from 12 to 18 months. Diploma in Hotel Management, P.G. Diploma in Hotel Management, Diploma in Food Production, and Diploma in Bartending are 12 months. Advance Diploma in Hotel Management is 18 months." },
      { q: "Can I change my specialization later?", a: "Yes, you can change your specialization until the end of the second semester by submitting a request to the academic office." },
    ],
  },
  {
    category: "Fees & Scholarships",
    questions: [
      { q: "What are the payment options?", a: "We offer three payment options: One-time full payment (5% discount), semester-wise payment, and 0% interest EMI up to 24 months." },
      { q: "Are there any hidden charges?", a: "No hidden charges. The fee includes all course materials, exam fees, library access, and placement assistance." },
      { q: "How can I apply for scholarship?", a: "Select the scholarship category during application, upload supporting documents, and our scholarship committee will review your application within 7 days." },
      { q: "Is there a refund policy?", a: "Yes, full refund within 7 days of enrollment. After that, refund is processed as per UGC guidelines with applicable deductions." },
    ],
  },
  {
    category: "Exams & Results",
    questions: [
      { q: "How are exams conducted?", a: "Exams are conducted online through a proctored exam system. You can appear for exams from anywhere with a stable internet connection." },
      { q: "What if I fail in an exam?", a: "You get up to 3 attempts per subject. Re-exam fees are included in your course fee." },
      { q: "When are results declared?", a: "Results are typically declared within 4-6 weeks after the exam. You'll be notified via email and SMS." },
      { q: "Can I get my degree certificate online?", a: "Digital degree certificates are provided. Physical certificates can be collected from the university or delivered to your address." },
    ],
  },
];

const FAQs = () => {
  return (
    <Layout>
      <Helmet>
        <title>FAQs | Aura College Hotel Management Frequently Asked Questions</title>
        <meta
          name="description"
          content="Find answers to frequently asked questions about Aura College hotel management admissions, programs, fees, exams and results."
        />
        <meta
          name="keywords"
          content="Aura College FAQs, hotel management FAQs, hotel management admission questions, Aura College common questions, hotel management FAQ ChatGPT"
        />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Aura College FAQs" />
        <meta
          property="og:description"
          content="Browse common questions and answers about studying hotel management at Aura College."
        />
        <meta property="og:image" content="/aura-logo.png" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://auracollege.edu/faqs" />
      </Helmet>
      {/* Hero */}
      <section className="relative text-white py-12 md:py-14 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')"
          }}
        ></div>
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="container relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Frequently Asked Questions</h1>
            <p className="text-xl opacity-90">
              Find answers to common questions about admissions, programs, fees, and more.
            </p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 bg-background">
        <div className="container">
          <div className="max-w-3xl mx-auto space-y-10">
            {faqs.map((category, i) => (
              <div key={i}>
                <h2 className="text-xl font-bold text-foreground mb-4">{category.category}</h2>
                <Accordion type="single" collapsible className="bg-card rounded-xl card-shadow">
                  {category.questions.map((faq, j) => (
                    <AccordionItem key={j} value={`${i}-${j}`} className="border-b border-border last:border-0">
                      <AccordionTrigger className="px-6 py-4 text-left hover:no-underline hover:bg-muted/50 rounded-t-xl">
                        <span className="font-medium text-foreground">{faq.q}</span>
                      </AccordionTrigger>
                      <AccordionContent className="px-6 pb-4 text-muted-foreground">
                        {faq.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-16 bg-muted/50">
        <div className="container">
          <div className="max-w-xl mx-auto text-center">
            <MessageCircle className="h-12 w-12 text-primary mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-foreground mb-4">Still Have Questions?</h2>
            <p className="text-muted-foreground mb-6">
              Can't find what you're looking for? Our support team is here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button size="lg">Contact Us</Button>
              </Link>
              <a href="tel:+1800123456">
                <Button variant="outline" size="lg">Call: 1800-123-456</Button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default FAQs;
