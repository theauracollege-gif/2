import { ProgramTemplate } from "./ProgramTemplate";

const DB = () => {
  return (
    <ProgramTemplate
      name="Diploma in Bartending"
      fullName="Diploma in Bartending"
      duration="12 Months"
      fee="Contact Us for Details"
      eligibility="10th Pass"
      image="/Diploma in Bartending.avif"
      description="The Diploma in Bartending program provides comprehensive training in mixology, beverage service, bar operations, and customer service. Learn to create classic and modern cocktails, manage bar inventory, and provide exceptional beverage service in hotels, restaurants, and bars."
      highlights={[
        "Comprehensive mixology training",
        "Learn classic and modern cocktails",
        "Bar operations and management",
        "Wine and spirits knowledge",
        "Customer service excellence",
        "Practical training in bar setup",
        "Industry-standard techniques",
        "Placement in premium bars and hotels",
        "International bartending methods",
      ]}
      specializations={[
        "Mixology & Cocktails",
        "Wine & Spirits",
        "Bar Management",
        "Beverage Service",
      ]}
      curriculum={[
        {
          semester: "Module 1: Foundation",
          subjects: [
            "Introduction to Bartending",
            "Bar Setup & Equipment",
            "Basic Mixing Techniques",
            "Alcohol Safety & Responsible Service",
            "Customer Service Skills",
            "Bar Hygiene & Sanitation",
          ],
        },
        {
          semester: "Module 2: Core Skills",
          subjects: [
            "Classic Cocktails",
            "Modern Mixology",
            "Wine Knowledge & Service",
            "Spirits & Liqueurs",
            "Beer & Cider",
            "Non-Alcoholic Beverages",
          ],
        },
        {
          semester: "Module 3: Advanced & Management",
          subjects: [
            "Advanced Mixology Techniques",
            "Bar Inventory Management",
            "Cost Control & Pricing",
            "Menu Development",
            "Event Bartending",
            "Industry Training",
          ],
        },
      ]}
      careers={[
        "Bartender",
        "Mixologist",
        "Bar Supervisor",
        "Beverage Manager",
        "Bar Manager",
        "Sommelier Assistant",
        "Cocktail Server",
        "Event Bartender",
        "Beverage Consultant",
        "Bar Owner/Entrepreneur",
      ]}
    />
  );
};

export default DB;

