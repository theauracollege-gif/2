import { ProgramTemplate } from "./ProgramTemplate";

const MCA = () => {
  return (
    <ProgramTemplate
      name="MCA"
      fullName="Master of Computer Applications"
      duration="2 Years (4 Semesters)"
      fee="₹1,00,000 (EMI Available)"
      eligibility="Bachelor's degree with Mathematics"
      description="Our MCA program prepares you for the rapidly evolving tech industry. Master cutting-edge technologies, software development, and IT management skills with hands-on projects and industry certifications."
      highlights={[
        "UGC entitled program with industry recognition",
        "Curriculum aligned with latest tech trends",
        "Hands-on coding bootcamps and hackathons",
        "Cloud certifications from AWS/Azure/GCP included",
        "Placement tie-ups with 200+ IT companies",
        "Live projects with tech startups",
        "Access to premium coding platforms",
        "Mentorship from software engineers at FAANG",
        "100% placement assistance",
      ]}
      specializations={[
        "Artificial Intelligence & ML",
        "Cloud Computing",
        "Cybersecurity",
        "Full Stack Development",
        "Data Science",
        "Mobile App Development",
        "DevOps Engineering",
        "Blockchain Technology",
      ]}
      curriculum={[
        {
          semester: "Semester 1",
          subjects: [
            "Programming Fundamentals",
            "Data Structures & Algorithms",
            "Database Management Systems",
            "Computer Networks",
            "Operating Systems",
          ],
        },
        {
          semester: "Semester 2",
          subjects: [
            "Object-Oriented Programming",
            "Web Technologies",
            "Software Engineering",
            "Cloud Computing Basics",
            "Mini Project",
          ],
        },
        {
          semester: "Semester 3",
          subjects: [
            "Machine Learning",
            "Information Security",
            "Specialization Elective 1",
            "Specialization Elective 2",
            "Industry Project",
          ],
        },
        {
          semester: "Semester 4",
          subjects: [
            "Advanced Topics in Computing",
            "Emerging Technologies",
            "Specialization Elective 3",
            "Capstone Project",
            "Internship/Dissertation",
          ],
        },
      ]}
      careers={[
        "Software Developer",
        "Data Scientist",
        "Cloud Architect",
        "Cybersecurity Analyst",
        "Full Stack Developer",
        "ML Engineer",
        "DevOps Engineer",
        "Technical Lead",
        "Solutions Architect",
        "CTO / Tech Entrepreneur",
      ]}
    />
  );
};

export default MCA;
