import { ProgramTemplate } from "./ProgramTemplate";

const BBA = () => {
  return (
    <ProgramTemplate
      name="BBA"
      fullName="Bachelor of Business Administration"
      duration="3 Years (6 Semesters)"
      fee="₹90,000 (EMI Available)"
      eligibility="10+2 with 50% marks"
      description="Our BBA program provides a strong foundation in business management, preparing you for leadership roles in the corporate world. Develop essential skills in marketing, finance, HR, and entrepreneurship."
      highlights={[
        "UGC entitled undergraduate program",
        "Industry-integrated curriculum",
        "Internship opportunities with top companies",
        "Business simulation projects",
        "Soft skills and leadership training",
        "Guest lectures from industry leaders",
        "Entrepreneurship incubation support",
        "Global exposure through virtual exchange",
        "Career guidance and placement support",
      ]}
      specializations={[
        "Marketing",
        "Finance",
        "Human Resources",
        "International Business",
        "Retail Management",
        "Digital Marketing",
      ]}
      curriculum={[
        {
          semester: "Semester 1",
          subjects: [
            "Principles of Management",
            "Business Mathematics",
            "Business Communication",
            "Microeconomics",
            "IT for Business",
          ],
        },
        {
          semester: "Semester 2",
          subjects: [
            "Financial Accounting",
            "Business Statistics",
            "Macroeconomics",
            "Organizational Behavior",
            "Business Environment",
          ],
        },
        {
          semester: "Semester 3",
          subjects: [
            "Marketing Management",
            "Financial Management",
            "Human Resource Management",
            "Business Law",
            "Cost Accounting",
          ],
        },
        {
          semester: "Semester 4",
          subjects: [
            "Operations Management",
            "Management Accounting",
            "Consumer Behavior",
            "Business Ethics",
            "Summer Internship",
          ],
        },
        {
          semester: "Semester 5",
          subjects: [
            "Strategic Management",
            "E-Commerce",
            "Specialization Elective 1",
            "Specialization Elective 2",
            "Industry Project",
          ],
        },
        {
          semester: "Semester 6",
          subjects: [
            "Entrepreneurship Development",
            "International Business",
            "Specialization Elective 3",
            "Research Project",
            "Final Dissertation",
          ],
        },
      ]}
      careers={[
        "Business Executive",
        "Marketing Coordinator",
        "HR Associate",
        "Sales Manager",
        "Operations Associate",
        "Business Analyst",
        "Entrepreneur",
        "Bank Officer",
        "Retail Manager",
        "Management Trainee",
      ]}
    />
  );
};

export default BBA;
