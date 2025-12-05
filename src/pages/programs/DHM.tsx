import { ProgramTemplate } from "./ProgramTemplate";

const DHM = () => {
  return (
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
  );
};

export default DHM;

