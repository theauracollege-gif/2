import { ProgramTemplate } from "./ProgramTemplate";

const MBA = () => {
  return (
    <ProgramTemplate
      name="MBA"
      fullName="Master of Business Administration"
      duration="2 Years (4 Semesters)"
      fee="₹1,20,000 (EMI Available)"
      eligibility="Bachelor's degree with 50% marks"
      description="Our MBA program is designed to develop future business leaders with a blend of theoretical knowledge and practical skills. Learn from industry experts and gain hands-on experience through live projects and case studies."
      highlights={[
        "UGC entitled and AICTE approved",
        "Industry-relevant curriculum updated annually",
        "Live projects with Fortune 500 companies",
        "Dedicated placement assistance",
        "Global faculty from top B-schools",
        "Flexible online learning with weekend live sessions",
        "Alumni network of 20,000+ professionals",
        "Specialization options in 8+ domains",
        "International exchange program opportunities",
      ]}
      specializations={[
        "Finance",
        "Marketing",
        "Human Resources",
        "Operations Management",
        "Business Analytics",
        "International Business",
        "Entrepreneurship",
        "IT Management",
      ]}
      curriculum={[
        {
          semester: "Semester 1",
          subjects: [
            "Principles of Management",
            "Business Economics",
            "Financial Accounting",
            "Business Communication",
            "Quantitative Methods",
          ],
        },
        {
          semester: "Semester 2",
          subjects: [
            "Marketing Management",
            "Human Resource Management",
            "Operations Management",
            "Business Research Methods",
            "Corporate Finance",
          ],
        },
        {
          semester: "Semester 3",
          subjects: [
            "Strategic Management",
            "Business Analytics",
            "Specialization Elective 1",
            "Specialization Elective 2",
            "Industry Project",
          ],
        },
        {
          semester: "Semester 4",
          subjects: [
            "Entrepreneurship Development",
            "International Business",
            "Specialization Elective 3",
            "Capstone Project",
            "Dissertation",
          ],
        },
      ]}
      careers={[
        "Business Manager",
        "Marketing Manager",
        "Financial Analyst",
        "HR Manager",
        "Operations Director",
        "Management Consultant",
        "Product Manager",
        "Business Development Manager",
        "Investment Banker",
        "CEO / Entrepreneur",
      ]}
    />
  );
};

export default MBA;
