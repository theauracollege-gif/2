import { ProgramTemplate } from "./ProgramTemplate";

const DFP = () => {
  return (
    <ProgramTemplate
      name="Diploma in Food Production"
      fullName="Diploma in Food Production"
      duration="12 Months"
      fee="Contact Us for Details"
      eligibility="10th Pass"
      image="/Diploma in Food Production.avif"
      description="The Diploma in Food Production program provides comprehensive training in culinary arts, kitchen operations, food safety, and menu planning. Learn from experienced chefs and gain hands-on experience in professional kitchen environments."
      highlights={[
        "Hands-on training in professional kitchens",
        "Learn from experienced master chefs",
        "Comprehensive culinary techniques and methods",
        "Food safety and hygiene certification",
        "Menu planning and cost control",
        "International and Indian cuisines",
        "Kitchen management skills",
        "Industry-standard equipment training",
        "Placement in top restaurants and hotels",
      ]}
      specializations={[
        "Indian Cuisine",
        "Continental Cuisine",
        "Bakery & Confectionery",
        "Kitchen Management",
      ]}
      curriculum={[
        {
          semester: "Module 1: Fundamentals",
          subjects: [
            "Introduction to Culinary Arts",
            "Kitchen Organization & Equipment",
            "Basic Cooking Techniques",
            "Food Safety & Hygiene",
            "Nutrition Fundamentals",
            "Knife Skills & Safety",
          ],
        },
        {
          semester: "Module 2: Core Cuisines",
          subjects: [
            "Indian Cuisine - Regional Specialties",
            "Continental Cuisine",
            "Chinese & Asian Cuisine",
            "Bakery & Pastry",
            "Salads & Appetizers",
            "Soups & Stocks",
          ],
        },
        {
          semester: "Module 3: Advanced & Management",
          subjects: [
            "Advanced Cooking Techniques",
            "Menu Planning & Development",
            "Food Costing & Control",
            "Kitchen Management",
            "Presentation & Plating",
            "Industrial Training",
          ],
        },
      ]}
      careers={[
        "Commis Chef",
        "Line Cook",
        "Sous Chef",
        "Pastry Chef",
        "Kitchen Supervisor",
        "Food Production Manager",
        "Catering Chef",
        "Restaurant Chef",
        "Bakery Chef",
        "Food Entrepreneur",
      ]}
    />
  );
};

export default DFP;

