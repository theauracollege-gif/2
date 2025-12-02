import { ProgramTemplate } from "./ProgramTemplate";

const MCom = () => {
  return (
    <ProgramTemplate
      name="M.Com"
      fullName="Master of Commerce"
      duration="2 Years (4 Semesters)"
      fee="₹80,000 (EMI Available)"
      eligibility="B.Com/BBA with 50% marks"
      description="Our M.Com program offers advanced knowledge in commerce, accounting, and finance. Ideal for those seeking expertise in financial management, banking, and corporate accounting."
      highlights={[
        "UGC entitled postgraduate program",
        "Advanced financial analysis skills",
        "Research-oriented curriculum",
        "NET/SET exam preparation",
        "Industry expert faculty",
        "Advanced accounting software training",
        "Case study-based learning",
        "Academic career pathway",
        "Corporate finance specialization",
      ]}
      specializations={["Advanced Accounting", "Finance", "Banking & Insurance", "Taxation", "Business Analytics", "Corporate Governance"]}
      curriculum={[
        { semester: "Semester 1", subjects: ["Advanced Financial Accounting", "Managerial Economics", "Business Research Methods", "Corporate Financial Management", "Business Statistics"] },
        { semester: "Semester 2", subjects: ["Corporate Accounting", "Strategic Management", "Financial Markets", "Advanced Cost Accounting", "Tax Planning"] },
        { semester: "Semester 3", subjects: ["International Finance", "Specialization I", "Specialization II", "Research Methodology", "Industry Project"] },
        { semester: "Semester 4", subjects: ["Corporate Governance", "Specialization III", "Contemporary Issues", "Dissertation", "Viva Voce"] },
      ]}
      careers={["Finance Manager", "Chief Accountant", "Tax Consultant", "Financial Controller", "Professor/Lecturer", "Research Analyst", "Investment Banker", "Auditor", "CFO", "Business Consultant"]}
    />
  );
};

export default MCom;
