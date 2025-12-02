import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, ChevronDown, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const programs = [
  { name: "MBA", path: "/programs/mba", desc: "Master of Business Administration" },
  { name: "MCA", path: "/programs/mca", desc: "Master of Computer Applications" },
  { name: "M.Com", path: "/programs/mcom", desc: "Master of Commerce" },
  { name: "MA", path: "/programs/ma", desc: "Master of Arts" },
  { name: "BBA", path: "/programs/bba", desc: "Bachelor of Business Administration" },
  { name: "BCA", path: "/programs/bca", desc: "Bachelor of Computer Applications" },
  { name: "B.Com", path: "/programs/bcom", desc: "Bachelor of Commerce" },
  { name: "BA", path: "/programs/ba", desc: "Bachelor of Arts" },
];

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Programs", path: "/programs", hasDropdown: true },
  { name: "Admissions", path: "/admissions" },
  { name: "Placements", path: "/placements" },
  { name: "Contact", path: "/contact" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [showPrograms, setShowPrograms] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Bar */}
      <div className="hero-gradient text-primary-foreground py-2 px-4">
        <div className="container flex items-center justify-between text-sm">
          <div className="flex items-center gap-6">
            <Link to="/distance-education" className="hover:underline hidden md:block">Distance Education</Link>
            <Link to="/recognitions" className="hover:underline hidden md:block">Recognitions</Link>
            <Link to="/alumni" className="hover:underline hidden md:block">Alumni Advantage</Link>
          </div>
          <div className="flex items-center gap-4">
            <a href="tel:+1800123456" className="flex items-center gap-2 hover:underline">
              <Phone className="h-4 w-4" />
              <span className="hidden sm:inline">1800-123-456</span>
            </a>
            <Link to="/careers" className="hover:underline hidden md:block">Careers</Link>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="bg-card/95 backdrop-blur-md border-b border-border shadow-sm">
        <div className="container flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="h-10 w-10 md:h-12 md:w-12 rounded-full hero-gradient flex items-center justify-center">
              <GraduationCap className="h-6 w-6 md:h-7 md:w-7 text-primary-foreground" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl md:text-2xl font-bold text-primary">EduVerse</span>
              <span className="text-xs text-muted-foreground hidden sm:block">Online Education</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <div
                key={link.name}
                className="relative"
                onMouseEnter={() => link.hasDropdown && setShowPrograms(true)}
                onMouseLeave={() => link.hasDropdown && setShowPrograms(false)}
              >
                <Link
                  to={link.path}
                  className={cn(
                    "px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-1",
                    location.pathname === link.path
                      ? "text-primary bg-primary/10"
                      : "text-foreground hover:text-primary hover:bg-muted"
                  )}
                >
                  {link.name}
                  {link.hasDropdown && <ChevronDown className="h-4 w-4" />}
                </Link>

                {/* Programs Dropdown */}
                {link.hasDropdown && showPrograms && (
                  <div className="absolute top-full left-0 mt-1 w-72 bg-card rounded-xl shadow-xl border border-border p-2 animate-fade-in-down">
                    <div className="grid gap-1">
                      {programs.map((program) => (
                        <Link
                          key={program.path}
                          to={program.path}
                          className="flex flex-col px-4 py-3 rounded-lg hover:bg-muted transition-colors"
                        >
                          <span className="font-semibold text-foreground">{program.name}</span>
                          <span className="text-sm text-muted-foreground">{program.desc}</span>
                        </Link>
                      ))}
                      <Link
                        to="/programs"
                        className="mt-2 px-4 py-2 text-center text-primary font-medium hover:bg-primary/10 rounded-lg transition-colors"
                      >
                        View All Programs →
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <Link to="/student-login">
              <Button variant="outline" size="sm">Student Login</Button>
            </Link>
            <Link to="/apply">
              <Button variant="hero" size="sm">Apply Now</Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 rounded-lg hover:bg-muted"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden bg-card border-t border-border animate-slide-down">
            <div className="container py-4 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={cn(
                    "block px-4 py-3 rounded-lg font-medium transition-colors",
                    location.pathname === link.path
                      ? "text-primary bg-primary/10"
                      : "text-foreground hover:bg-muted"
                  )}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 flex flex-col gap-2">
                <Link to="/student-login" onClick={() => setIsOpen(false)}>
                  <Button variant="outline" className="w-full">Student Login</Button>
                </Link>
                <Link to="/apply" onClick={() => setIsOpen(false)}>
                  <Button variant="hero" className="w-full">Apply Now</Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
