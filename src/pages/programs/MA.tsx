import { ProgramTemplate } from "./ProgramTemplate";

const MA = () => {
  return (
    <ProgramTemplate
      name="MA"
      fullName="Master of Arts"
      duration="2 Years (4 Semesters)"
      fee="₹70,000 (EMI Available)"
      eligibility="Bachelor's degree with 50% marks"
      description="Our MA program provides advanced study in humanities and social sciences. Perfect for those pursuing academic careers, research, civil services, or content-related professions."
      highlights={[
        "UGC entitled postgraduate program",
        "Research-intensive curriculum",
        "NET/SET exam preparation",
        "Civil services guidance",
        "Academic writing training",
        "Expert faculty from top universities",
        "Publication opportunities",
        "Ph.D. pathway preparation",
        "Diverse specialization options",
      ]}
      specializations={["English", "Economics", "Political Science", "History", "Sociology", "Public Administration"]}
      curriculum={[
        { semester: "Semester 1", subjects: ["Core Theory I", "Core Theory II", "Research Methodology", "Critical Analysis", "Academic Writing"] },
        { semester: "Semester 2", subjects: ["Core Theory III", "Core Theory IV", "Comparative Studies", "Field Work", "Seminar Presentation"] },
        { semester: "Semester 3", subjects: ["Advanced Topics I", "Specialization I", "Specialization II", "Research Project", "Internship"] },
        { semester: "Semester 4", subjects: ["Advanced Topics II", "Specialization III", "Contemporary Issues", "Dissertation", "Viva Voce"] },
      ]}
      careers={["Professor/Lecturer", "Researcher", "Civil Services Officer", "Content Strategist", "Policy Analyst", "Journalist", "Editor", "NGO Director", "Consultant", "Author/Writer"]}
    />
  );
};

export default MA;
