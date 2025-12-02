import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Index from "./pages/Index";
import About from "./pages/About";
import Programs from "./pages/Programs";
import MBA from "./pages/programs/MBA";
import MCA from "./pages/programs/MCA";
import BBA from "./pages/programs/BBA";
import BCA from "./pages/programs/BCA";
import BCom from "./pages/programs/BCom";
import BA from "./pages/programs/BA";
import MCom from "./pages/programs/MCom";
import MA from "./pages/programs/MA";
import Admissions from "./pages/Admissions";
import Placements from "./pages/Placements";
import Contact from "./pages/Contact";
import Apply from "./pages/Apply";
import FeeStructure from "./pages/FeeStructure";
import Scholarships from "./pages/Scholarships";
import Faculty from "./pages/Faculty";
import FAQs from "./pages/FAQs";
import StudentLogin from "./pages/StudentLogin";
import Alumni from "./pages/Alumni";
import Recognitions from "./pages/Recognitions";
import StudentSupport from "./pages/StudentSupport";
import Careers from "./pages/Careers";
import Blog from "./pages/Blog";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/programs" element={<Programs />} />
          <Route path="/programs/mba" element={<MBA />} />
          <Route path="/programs/mca" element={<MCA />} />
          <Route path="/programs/bba" element={<BBA />} />
          <Route path="/programs/bca" element={<BCA />} />
          <Route path="/programs/bcom" element={<BCom />} />
          <Route path="/programs/ba" element={<BA />} />
          <Route path="/programs/mcom" element={<MCom />} />
          <Route path="/programs/ma" element={<MA />} />
          <Route path="/admissions" element={<Admissions />} />
          <Route path="/placements" element={<Placements />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/apply" element={<Apply />} />
          <Route path="/fee-structure" element={<FeeStructure />} />
          <Route path="/scholarships" element={<Scholarships />} />
          <Route path="/faculty" element={<Faculty />} />
          <Route path="/faqs" element={<FAQs />} />
          <Route path="/student-login" element={<StudentLogin />} />
          <Route path="/alumni" element={<Alumni />} />
          <Route path="/recognitions" element={<Recognitions />} />
          <Route path="/student-support" element={<StudentSupport />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/distance-education" element={<About />} />
          <Route path="/lms" element={<StudentLogin />} />
          <Route path="/exam-schedule" element={<FAQs />} />
          <Route path="/results" element={<FAQs />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
