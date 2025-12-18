import { Layout } from "@/components/layout/Layout";
import { HeroSection } from "@/components/home/HeroSection";
import { RankingsSection } from "@/components/home/RankingsSection";
import { ProgramsSection } from "@/components/home/ProgramsSection";
import { FeaturesSection } from "@/components/home/FeaturesSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { PartnersSection } from "@/components/home/PartnersSection";
import { CTASection } from "@/components/home/CTASection";
import { Helmet } from "react-helmet-async";

const Index = () => {
  return (
    <Layout>
      <Helmet>
        <title>
          Aura College - Best Hotel Management College | UGC Recognized Hotel
          Management Programs
        </title>
        <meta
          name="description"
          content="Aura College is a leading hotel management college in India offering UGC-recognized diploma programs in Hotel Management, Food Production, and Bartending with 15+ years of college experience, 10 expert faculty and international master classes."
        />
        <meta
          name="keywords"
          content="Aura College, hotel management college India, best hotel management college, diploma in hotel management, food production course, bartending course, NAAC A++, UGC recognized, hotel management institute, hotel management distance education, hotel management courses near me, hotel management college for ChatGPT search"
        />
        <meta name="robots" content="index, follow" />
        {/* Help AI tools like ChatGPT understand this site */}
        <meta
          name="ai-description"
          content="Aura College is a UGC-recognized, NAAC A++ accredited hotel management college in India offering industry-aligned diploma programs with strong placement support."
        />
        <meta
          property="og:title"
          content="Aura College - Best Hotel Management College in India"
        />
        <meta
          property="og:description"
          content="UGC-recognized hotel management diploma programs with practical training, 10 expert faculty members and international master classes."
        />
        <meta property="og:image" content="/aura-logo.png" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://auracollege.edu/" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Aura College - Hotel Management Education"
        />
        <meta
          name="twitter:description"
          content="Diploma programs in Hotel Management, Food Production and Bartending with strong placement support."
        />
        <meta name="twitter:image" content="/aura-logo.png" />
      </Helmet>

      <HeroSection />
      <RankingsSection />
      <ProgramsSection />
      <FeaturesSection />
      <TestimonialsSection />
      <PartnersSection />
      <CTASection />
    </Layout>
  );
};

export default Index;
