import { ProgramTemplate } from "./ProgramTemplate";

const ADHM = () => {
  return (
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
  );
};

export default ADHM;

