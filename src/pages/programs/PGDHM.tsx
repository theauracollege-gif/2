import { ProgramTemplate } from "./ProgramTemplate";

const PGDHM = () => {
  return (
    <ProgramTemplate
      name="P.G. Diploma in Hotel Management"
      fullName="Post Graduate Diploma in Hotel Management"
      duration="12 Months"
      fee="Contact Us for Details"
      eligibility="Any Degree"
      image="/P.G. Diploma in Hotel Management.avif"
      description="The Post Graduate Diploma in Hotel Management is designed for graduates who want to transition into the hospitality industry or advance their careers. This program provides advanced management skills and strategic knowledge for leadership positions in hotels and hospitality organizations."
      highlights={[
        "Postgraduate level program for degree holders",
        "Advanced management and leadership training",
        "Strategic hospitality business knowledge",
        "Industry partnerships with leading hotel chains",
        "Executive-level placement assistance",
        "International hospitality exposure",
        "Research and analytical skills development",
        "Networking with hospitality professionals",
        "Career transition support for graduates",
      ]}
      specializations={[
        "Strategic Hotel Management",
        "Revenue & Yield Management",
        "International Hospitality Operations",
        "Hospitality Entrepreneurship",
        "Luxury Hotel Management",
      ]}
      curriculum={[
        {
          semester: "Term 1: Core Management",
          subjects: [
            "Strategic Hospitality Management",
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
            "International Hospitality Operations",
            "Customer Experience Management",
            "Digital Marketing in Hospitality",
            "Sustainable Hospitality Practices",
            "Leadership & Team Management",
          ],
        },
        {
          semester: "Term 3: Capstone & Industry",
          subjects: [
            "Strategic Business Planning",
            "Hospitality Entrepreneurship",
            "Global Hospitality Trends",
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
        "Hospitality Consultant",
        "Hotel Chain Executive",
        "Entrepreneur (Hotel/Restaurant Owner)",
      ]}
    />
  );
};

export default PGDHM;

