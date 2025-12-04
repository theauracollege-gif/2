import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const programs = [
  { name: "Diploma in Hotel Management", path: "/programs/dhm", desc: "12 Months - 10th Pass" },
  { name: "Advance Diploma in Hotel Management", path: "/programs/adhm", desc: "18 Months - 12th Pass" },
  { name: "P.G. Diploma in Hotel Management", path: "/programs/pgdhm", desc: "12 Months - Any Degree" },
  { name: "Diploma in Food Production", path: "/programs/dfp", desc: "12 Months - 10th Pass" },
  { name: "Diploma in Bartending", path: "/programs/db", desc: "12 Months - 10th Pass" },
];

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Programs", path: "/programs", hasDropdown: true },
  { name: "Admissions", path: "/admissions" },
  { name: "Contact", path: "/contact" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [showPrograms, setShowPrograms] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <nav
        className={cn(
          "transition-all duration-300 bg-blue-600",
          scrolled && "shadow-md"
        )}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-14">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center text-white hover:opacity-80 transition-opacity"
            >
              <img
                src="/aura-logo.png"
                alt="Aura College logo"
                className="h-14 w-auto object-contain transform scale-150 origin-left"
              />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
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
                      "text-sm font-normal transition-colors relative text-white",
                      location.pathname === link.path
                        ? "text-white"
                        : "text-white/80 hover:text-white"
                    )}
                  >
                    {link.name}
                    {location.pathname === link.path && (
                      <span className="absolute -bottom-1 left-0 right-0 h-[1px] bg-white" />
                    )}
                    {link.hasDropdown && (
                      <ChevronDown className="inline-block ml-1 h-3 w-3" />
                    )}
                  </Link>

                  {/* Programs Dropdown */}
                  {link.hasDropdown && showPrograms && (
                    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-80 bg-white/95 backdrop-blur-xl rounded-lg shadow-lg border border-black/5 p-2 animate-fade-in-down">
                      <div className="space-y-1">
                        {programs.map((program) => (
                          <Link
                            key={program.path}
                            to={program.path}
                            className="block px-4 py-3 rounded hover:bg-black/5 transition-colors"
                            onClick={() => setShowPrograms(false)}
                          >
                            <span className="text-sm font-medium text-foreground block">
                              {program.name}
                            </span>
                            <span className="text-xs text-foreground/60 mt-0.5 block">
                              {program.desc}
                            </span>
                          </Link>
                        ))}
                        <Link
                          to="/programs"
                          className="block px-4 py-2 mt-2 text-center text-sm text-foreground/70 hover:text-foreground hover:bg-black/5 rounded transition-colors"
                          onClick={() => setShowPrograms(false)}
                        >
                          View All Programs →
                        </Link>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden md:block">
              <Link
                to="/apply"
                className="text-sm font-normal text-white/90 hover:text-white transition-colors"
              >
                Apply
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 -mr-2 text-white/80 hover:text-white transition-colors"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden bg-blue-600/95 backdrop-blur-xl border-t border-black/10">
            <div className="container mx-auto px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <div key={link.name}>
                  <Link
                    to={link.path}
                    className={cn(
                      "block px-4 py-3 text-sm font-normal transition-colors rounded text-white",
                      location.pathname === link.path
                        ? "bg-white/10"
                        : "text-white/80 hover:text-white hover:bg-white/10"
                    )}
                    onClick={() => {
                      setIsOpen(false);
                      setShowPrograms(false);
                    }}
                  >
                    {link.name}
                  </Link>
                  {link.hasDropdown && (
                    <div className="pl-4 space-y-1">
                      {programs.map((program) => (
                        <Link
                          key={program.path}
                          to={program.path}
                          className="block px-4 py-2 text-sm text-white/70 hover:text-white hover:bg-white/10 rounded transition-colors"
                          onClick={() => setIsOpen(false)}
                        >
                          {program.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Link
                to="/apply"
                className="block px-4 py-3 mt-2 text-sm font-normal text-white/80 hover:text-white hover:bg-white/10 rounded transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Apply
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
