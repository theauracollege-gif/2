import { ProgramTemplate } from "./ProgramTemplate";
import { Helmet } from "react-helmet-async";

const PGDHM = () => {
  return (
    <>
      <Helmet>
        <title>P.G. Diploma in Hotel Management (PGDHM) | Aura College</title>
        <meta
          name="description"
          content="P.G. Diploma in Hotel Management (PGDHM) at Aura College: 12-month postgraduate program for graduates looking to build leadership careers in hotel management."
        />
        <meta
          name="keywords"
          content="PGDHM, Post Graduate Diploma in Hotel Management, hotel management after graduation, Aura College PGDHM, PGDHM course ChatGPT"
        />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="P.G. Diploma in Hotel Management | Aura College" />
        <meta
          property="og:description"
          content="Explore the PGDHM program at Aura College with advanced hotel management curriculum and executive career opportunities."
        />
        <meta property="og:image" content="/aura-logo.png" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://auracollege.edu/programs/pgdhm" />
      </Helmet>
      <ProgramTemplate
        name="P.G. Diploma in Hotel Management"
        fullName="Post Graduate Diploma in Hotel Management"
        duration="12 Months"
        fee="Contact Us for Details"
        eligibility="Any Degree"
        image="/P.G. Diploma in Hotel Management.avif"
        description="The Post Graduate Diploma in Hotel Management is designed for graduates who want to transition into the hotel management industry or advance their careers. This program provides advanced management skills and strategic knowledge for leadership positions in hotels and hotel management organizations."
        highlights={[
          "Postgraduate level program for degree holders",
          "Advanced management and leadership training",
          "Strategic hotel management business knowledge",
          "Industry partnerships with leading hotel chains",
          "Executive-level placement assistance",
          "International hotel management exposure",
          "Research and analytical skills development",
          "Networking with hotel management professionals",
          "Career transition support for graduates",
        ]}
        specializations={[
          "Strategic Hotel Management",
          "Revenue & Yield Management",
          "International Hotel Operations",
          "Hotel Management Entrepreneurship",
          "Luxury Hotel Management",
        ]}
        curriculum={[
          {
            semester: "Term 1: Core Management",
            subjects: [
              "Strategic Hotel Management",
              "Financial Management for Hotels",
              "Marketing & Brand Management",
              "Human Resource Management",
              "Operations Management",
              "Research Methodology",
            ],
          },
          {
            semester: "Term 2: Advanced Specialization",
            subjects: [
              "Revenue Management & Pricing Strategies",
              "International Hotel Operations",
              "Customer Experience Management",
              "Digital Marketing in Hotel Management",
              "Sustainable Hotel Management Practices",
              "Leadership & Team Management",
            ],
          },
          {
            semester: "Term 3: Capstone & Industry",
            subjects: [
              "Strategic Business Planning",
              "Hotel Management Entrepreneurship",
              "Global Hotel Management Trends",
              "Industry Research Project",
              "Executive Internship",
              "Thesis/Dissertation",
            ],
          },
        ]}
        careers={[
          "Hotel General Manager",
          "Operations Manager",
          "Revenue Manager",
          "Marketing Manager",
          "Human Resources Manager",
          "Food & Beverage Director",
          "Event Management Director",
          "Hotel Management Consultant",
          "Hotel Chain Executive",
          "Entrepreneur (Hotel/Restaurant Owner)",
        ]}
      />
    </>
  );
};

export default PGDHM;

