import { ProgramTemplate } from "./ProgramTemplate";

const BCom = () => {
  return (
    <ProgramTemplate
      name="B.Com"
      fullName="Bachelor of Commerce"
      duration="3 Years (6 Semesters)"
      fee="₹60,000 (EMI Available)"
      eligibility="10+2 with 50% marks"
      description="Our B.Com program provides comprehensive knowledge of commerce, accounting, and finance. Ideal for students aspiring to careers in banking, accounting, taxation, and business."
      highlights={[
        "UGC entitled undergraduate program",
        "Practical accounting software training",
        "Preparation for CA/CS/CMA exams",
        "Industry-relevant curriculum",
        "Banking and finance exposure",
        "Tally and SAP training included",
        "Internship with accounting firms",
        "Career guidance for competitive exams",
        "Direct pathway to M.Com program",
      ]}
      specializations={[
        "Accounting & Finance",
        "Banking & Insurance",
        "Taxation",
        "Business Analytics",
        "E-Commerce",
        "Investment Management",
      ]}
      curriculum={[
        { semester: "Semester 1", subjects: ["Financial Accounting I", "Business Economics I", "Business Mathematics", "Business Communication", "Principles of Management"] },
        { semester: "Semester 2", subjects: ["Financial Accounting II", "Business Economics II", "Business Statistics", "Corporate Law", "Business Environment"] },
        { semester: "Semester 3", subjects: ["Corporate Accounting", "Cost Accounting", "Banking & Finance", "Income Tax", "IT in Business"] },
        { semester: "Semester 4", subjects: ["Management Accounting", "Auditing", "E-Commerce", "Goods & Services Tax", "Summer Internship"] },
        { semester: "Semester 5", subjects: ["Financial Management", "International Business", "Specialization Elective 1", "Specialization Elective 2", "Project"] },
        { semester: "Semester 6", subjects: ["Investment Management", "Entrepreneurship", "Specialization Elective 3", "Research Project", "Dissertation"] },
      ]}
      careers={["Accountant", "Tax Consultant", "Bank Officer", "Financial Analyst", "Auditor", "Business Analyst", "GST Practitioner", "Investment Advisor", "CA/CS/CMA", "Entrepreneur"]}
    />
  );
};

export default BCom;
