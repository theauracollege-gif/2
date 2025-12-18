import { ProgramTemplate } from "./ProgramTemplate";
import { Helmet } from "react-helmet-async";

const ADHM = () => {
  return (
    <>
      <Helmet>
        <title>Advance Diploma in Hotel Management (ADHM) | Aura College</title>
        <meta
          name="description"
          content="Advance Diploma in Hotel Management (ADHM) at Aura College: 18-month advanced hotel management program after 12th for leadership roles in the industry."
        />
        <meta
          name="keywords"
          content="Advance Diploma in Hotel Management, ADHM course, hotel management after 12th, Aura College ADHM, advanced hotel management diploma ChatGPT"
        />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Advance Diploma in Hotel Management | Aura College" />
        <meta
          property="og:description"
          content="Learn about the ADHM program at Aura College including advanced curriculum, duration, eligibility and careers."
        />
        <meta property="og:image" content="/aura-logo.png" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://auracollege.edu/programs/adhm" />
      </Helmet>
      <ProgramTemplate
        name="Advance Diploma in Hotel Management"
        fullName="Advance Diploma in Hotel Management"
        duration="18 Months"
        fee="Contact Us for Details"
        eligibility="12th Pass"
        image="/Advance Diploma in Hotel Management.avif"
        description="The Advanced Diploma in Hotel Management is an intensive program designed for students who want to pursue leadership roles in the hotel management industry. This comprehensive course covers advanced hotel operations, management principles, and strategic planning."
        highlights={[
          "Advanced curriculum for leadership roles",
          "Comprehensive training in all hotel departments",
          "Management and leadership skills development",
          "Industry internships with top hotel chains",
          "Expert faculty with international experience",
          "State-of-the-art training facilities",
          "Placement support in managerial positions",
          "Networking opportunities with industry leaders",
          "Global hotel management industry exposure",
        ]}
        specializations={[
          "Hotel Operations Management",
          "Revenue Management",
          "Event Management",
          "Culinary Management",
          "Hotel Marketing",
        ]}
        curriculum={[
          {
            semester: "Semester 1: Foundation & Operations",
            subjects: [
              "Principles of Hotel Management",
              "Front Office Operations & Management",
              "Housekeeping Management",
              "Food & Beverage Operations",
              "Food Production Techniques",
              "Communication & Soft Skills",
            ],
          },
          {
            semester: "Semester 2: Management & Administration",
            subjects: [
              "Hotel Financial Management",
              "Human Resource Management",
              "Marketing & Sales in Hotel Management",
              "Event Planning & Management",
              "Hotel Law & Regulations",
              "Quality Management Systems",
            ],
          },
          {
            semester: "Semester 3: Advanced & Specialization",
            subjects: [
              "Strategic Hotel Management",
              "Revenue Management & Pricing",
              "Customer Relationship Management",
              "Sustainable Hotel Management Practices",
              "Capstone Project",
              "Industry Internship",
            ],
          },
        ]}
        careers={[
          "Assistant Hotel Manager",
          "Front Office Manager",
          "Housekeeping Manager",
          "Food & Beverage Manager",
          "Event Manager",
          "Revenue Manager",
          "Operations Manager",
          "Hotel Supervisor",
          "Guest Services Manager",
          "Hotel Management Consultant",
        ]}
      />
    </>
  );
};

export default ADHM;

