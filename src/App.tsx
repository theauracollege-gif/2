import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ScrollToTop } from "./components/ScrollToTop";

import Index from "./pages/Index";
import About from "./pages/About";
import Programs from "./pages/Programs";
import DHM from "./pages/programs/DHM";
import ADHM from "./pages/programs/ADHM";
import PGDHM from "./pages/programs/PGDHM";
import DFP from "./pages/programs/DFP";
import DB from "./pages/programs/DB";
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
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/programs" element={<Programs />} />
          <Route path="/programs/dhm" element={<DHM />} />
          <Route path="/programs/adhm" element={<ADHM />} />
          <Route path="/programs/pgdhm" element={<PGDHM />} />
          <Route path="/programs/dfp" element={<DFP />} />
          <Route path="/programs/db" element={<DB />} />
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
