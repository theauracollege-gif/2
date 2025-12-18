import { ProgramTemplate } from "./ProgramTemplate";
import { Helmet } from "react-helmet-async";

const DHM = () => {
  return (
    <>
      <Helmet>
        <title>Diploma in Hotel Management (DHM) | Aura College</title>
        <meta
          name="description"
          content="Diploma in Hotel Management (DHM) at Aura College: 12-month program after 10th with training in hotel operations, front office, housekeeping and F&B service."
        />
        <meta
          name="keywords"
          content="Diploma in Hotel Management, DHM course, hotel management diploma 10th pass, Aura College DHM, hotel management DHM ChatGPT"
        />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Diploma in Hotel Management | Aura College" />
        <meta
          property="og:description"
          content="Learn about the DHM program at Aura College including curriculum, duration, eligibility and career options."
        />
        <meta property="og:image" content="/aura-logo.png" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://auracollege.edu/programs/dhm" />
      </Helmet>
      <ProgramTemplate
        name="Diploma in Hotel Management"
        fullName="Diploma in Hotel Management"
        duration="12 Months"
        fee="Contact Us for Details"
        eligibility="10th Pass"
        image="/Diploma in Hotel Management.avif"
        description="Our Diploma in Hotel Management program provides comprehensive training in hotel operations, front office management, housekeeping, and food & beverage service. Gain practical skills and industry knowledge to start your career in the hotel management sector."
        highlights={[
          "Industry-relevant curriculum designed by hotel management experts",
          "Practical training with hands-on experience",
          "Placement assistance in top hotels and resorts",
          "Experienced faculty from hotel management industry",
          "Modern facilities and training equipment",
          "Internship opportunities in reputed hotels",
          "Certificate recognized by industry",
          "Flexible learning schedule",
          "Career guidance and counseling",
        ]}
        specializations={[
          "Front Office Operations",
          "Housekeeping Management",
          "Food & Beverage Service",
          "Hotel Operations",
        ]}
        curriculum={[
          {
            semester: "Module 1: Foundation",
            subjects: [
              "Introduction to Hotel Management Industry",
              "Hotel Organization & Structure",
              "Communication Skills",
              "Customer Service Excellence",
              "Basic Computer Applications",
            ],
          },
          {
            semester: "Module 2: Core Operations",
            subjects: [
              "Front Office Management",
              "Housekeeping Operations",
              "Food & Beverage Service",
              "Food Production Basics",
              "Hotel Accounting",
            ],
          },
          {
            semester: "Module 3: Advanced Skills",
            subjects: [
              "Event Management",
              "Sales & Marketing in Hotel Management",
              "Human Resource Management",
              "Safety & Security in Hotels",
              "Internship Project",
            ],
          },
        ]}
        careers={[
          "Front Office Executive",
          "Housekeeping Supervisor",
          "Food & Beverage Associate",
          "Guest Relations Officer",
          "Hotel Receptionist",
          "Concierge",
          "Event Coordinator",
          "Hotel Operations Assistant",
        ]}
      />
    </>
  );
};

export default DHM;

