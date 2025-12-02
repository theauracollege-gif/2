import { ProgramTemplate } from "./ProgramTemplate";

const BCA = () => {
  return (
    <ProgramTemplate
      name="BCA"
      fullName="Bachelor of Computer Applications"
      duration="3 Years (6 Semesters)"
      fee="₹85,000 (EMI Available)"
      eligibility="10+2 with 50% marks"
      description="Our BCA program is designed to build strong programming and IT skills from the ground up. Perfect for aspiring software developers, web developers, and IT professionals."
      highlights={[
        "UGC entitled undergraduate program",
        "Hands-on coding from day one",
        "Industry-standard tools and technologies",
        "Free access to coding platforms",
        "Hackathons and coding competitions",
        "Internship opportunities with IT companies",
        "Certification courses included",
        "Project-based learning approach",
        "Direct pathway to MCA program",
      ]}
      specializations={[
        "Web Development",
        "Mobile Applications",
        "Data Analytics",
        "Cloud Computing",
        "Cybersecurity Basics",
        "Game Development",
      ]}
      curriculum={[
        {
          semester: "Semester 1",
          subjects: [
            "Programming Fundamentals (C)",
            "Computer Fundamentals",
            "Mathematics I",
            "Digital Electronics",
            "English Communication",
          ],
        },
        {
          semester: "Semester 2",
          subjects: [
            "Data Structures",
            "Object-Oriented Programming (C++)",
            "Mathematics II",
            "Database Concepts",
            "Web Technologies Basics",
          ],
        },
        {
          semester: "Semester 3",
          subjects: [
            "Java Programming",
            "Operating Systems",
            "Computer Networks",
            "Software Engineering",
            "Mini Project",
          ],
        },
        {
          semester: "Semester 4",
          subjects: [
            "Python Programming",
            "DBMS with SQL",
            "Web Development (HTML/CSS/JS)",
            "Computer Organization",
            "Summer Project",
          ],
        },
        {
          semester: "Semester 5",
          subjects: [
            "Advanced Web Technologies",
            "Mobile App Development",
            "Specialization Elective 1",
            "Specialization Elective 2",
            "Industry Project",
          ],
        },
        {
          semester: "Semester 6",
          subjects: [
            "Cloud Computing",
            "Information Security",
            "Specialization Elective 3",
            "Major Project",
            "Internship/Dissertation",
          ],
        },
      ]}
      careers={[
        "Software Developer",
        "Web Developer",
        "Mobile App Developer",
        "Database Administrator",
        "System Analyst",
        "IT Support Specialist",
        "Junior Data Analyst",
        "QA Tester",
        "Technical Support",
        "Freelance Developer",
      ]}
    />
  );
};

export default BCA;
