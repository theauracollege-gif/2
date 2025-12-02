import { ProgramTemplate } from "./ProgramTemplate";

const BA = () => {
  return (
    <ProgramTemplate
      name="BA"
      fullName="Bachelor of Arts"
      duration="3 Years (6 Semesters)"
      fee="₹50,000 (EMI Available)"
      eligibility="10+2 with 45% marks"
      description="Our BA program offers a broad liberal arts education with specializations in humanities and social sciences. Develop critical thinking, communication, and analytical skills for diverse career paths."
      highlights={[
        "UGC entitled undergraduate program",
        "Flexible subject combinations",
        "Strong foundation in humanities",
        "Critical thinking development",
        "Research methodology training",
        "Preparation for civil services",
        "Content writing & journalism focus",
        "Direct pathway to MA program",
        "Competitive exam preparation support",
      ]}
      specializations={[
        "English Literature",
        "Political Science",
        "Economics",
        "History",
        "Sociology",
        "Psychology",
      ]}
      curriculum={[
        { semester: "Semester 1", subjects: ["English Language", "Core Subject I", "Core Subject II", "General Studies", "Communication Skills"] },
        { semester: "Semester 2", subjects: ["English Literature I", "Core Subject III", "Core Subject IV", "Environmental Studies", "Computer Basics"] },
        { semester: "Semester 3", subjects: ["English Literature II", "Specialization I", "Skill Enhancement I", "Generic Elective I", "Mini Project"] },
        { semester: "Semester 4", subjects: ["Critical Theory", "Specialization II", "Skill Enhancement II", "Generic Elective II", "Internship"] },
        { semester: "Semester 5", subjects: ["Research Methods", "Specialization III", "Discipline Elective I", "Open Elective I", "Field Work"] },
        { semester: "Semester 6", subjects: ["Contemporary Issues", "Specialization IV", "Discipline Elective II", "Dissertation", "Viva Voce"] },
      ]}
      careers={["Content Writer", "Journalist", "Civil Services Officer", "Teacher/Professor", "Social Worker", "Public Relations", "HR Professional", "Researcher", "NGO Worker", "Translator"]}
    />
  );
};

export default BA;
