import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, Phone, Mail, MapPin, MessageCircle } from "lucide-react";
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
  const [showMobilePrograms, setShowMobilePrograms] = useState(false);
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
          "transition-all duration-300 relative overflow-hidden",
          scrolled && "shadow-md"
        )}
        style={{
          backgroundImage: 'url("/header-background.jpeg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        {/* Preload background image */}
        <img 
          src="/header-background.jpeg" 
          alt="" 
          className="sr-only" 
          loading="eager"
          decoding="async"
          fetchPriority="high"
        />
        {/* Overlay for better text readability */}
        <div className={cn(
          "absolute inset-0 transition-all duration-300",
          scrolled ? "bg-white/95 backdrop-blur-md" : "bg-white/85 backdrop-blur-sm"
        )}></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex items-center justify-between h-12 md:h-14 overflow-hidden">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center hover:opacity-80 transition-opacity flex-shrink-0"
            >
              <img
                src="/logo.png"
                alt="Aura College logo"
                className="h-16 w-auto md:h-20 object-contain flex-shrink-0 drop-shadow-lg brightness-110 contrast-125"
                width="480"
                height="80"
                fetchPriority="high"
                decoding="async"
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
                      "text-sm font-normal transition-colors relative text-gray-800",
                      location.pathname === link.path
                        ? "text-blue-600"
                        : "text-gray-700 hover:text-blue-600"
                    )}
                  >
                    {link.name}
                    {location.pathname === link.path && (
                      <span className="absolute -bottom-1 left-0 right-0 h-[1px] bg-blue-600" />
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
                className="text-sm font-normal text-white bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-md transition-colors"
              >
                Apply
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 -mr-2 text-gray-700 hover:text-gray-900 transition-colors"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden fixed inset-0 top-12 md:top-14 bg-white z-50 overflow-y-auto">
            <div className="relative min-h-full">
              {/* Close Button */}
              <button
                className="absolute top-4 right-4 z-10 p-2 text-gray-600 hover:text-gray-900 transition-colors"
                onClick={() => setIsOpen(false)}
                aria-label="Close menu"
              >
                <X className="h-6 w-6" />
              </button>

              {/* Navigation Links */}
              <div className="px-4 pt-6 pb-4 space-y-1">
                {navLinks.map((link) => (
                  <div key={link.name}>
                    {link.hasDropdown ? (
                      <>
                        <button
                          className={cn(
                            "w-full flex items-center justify-between px-4 py-3 text-sm font-normal transition-colors rounded text-gray-800 hover:bg-gray-100",
                            location.pathname === link.path && "bg-gray-100"
                          )}
                          onClick={() => setShowMobilePrograms(!showMobilePrograms)}
                        >
                          <span>{link.name}</span>
                          <ChevronDown
                            className={cn(
                              "h-4 w-4 transition-transform duration-200",
                              showMobilePrograms && "rotate-180"
                            )}
                          />
                        </button>
                        {showMobilePrograms && (
                          <div className="mt-1 ml-2 border-l-2 border-gray-200 pl-3 space-y-1">
                            {programs.map((program) => (
                              <Link
                                key={program.path}
                                to={program.path}
                                className="block px-3 py-2.5 text-sm text-gray-700 hover:text-gray-900 hover:bg-gray-50 rounded transition-colors"
                                onClick={() => {
                                  setIsOpen(false);
                                  setShowMobilePrograms(false);
                                }}
                              >
                                <div className="font-medium">{program.name}</div>
                                <div className="text-xs text-gray-500 mt-0.5">{program.desc}</div>
                              </Link>
                            ))}
                            <Link
                              to="/programs"
                              className="block px-3 py-2 mt-1 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-50 rounded transition-colors font-medium"
                              onClick={() => {
                                setIsOpen(false);
                                setShowMobilePrograms(false);
                              }}
                            >
                              View All Programs →
                            </Link>
                          </div>
                        )}
                      </>
                    ) : (
                      <Link
                        to={link.path}
                        className={cn(
                          "block px-4 py-3 text-sm font-normal transition-colors rounded text-gray-800 hover:bg-gray-100",
                          location.pathname === link.path && "bg-gray-100"
                        )}
                        onClick={() => {
                          setIsOpen(false);
                          setShowMobilePrograms(false);
                        }}
                      >
                        {link.name}
                      </Link>
                    )}
                  </div>
                ))}
                <Link
                  to="/apply"
                  className="block px-4 py-3 mt-2 text-sm font-normal text-gray-800 hover:bg-gray-100 rounded transition-colors"
                  onClick={() => {
                    setIsOpen(false);
                    setShowMobilePrograms(false);
                  }}
                >
                  Apply
                </Link>
              </div>

              {/* Contact Us Section */}
              <div className="bg-gray-50 mt-4 px-4 py-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Us</h3>
                
                <div className="space-y-4">
                  {/* Phone Numbers */}
                  <a
                    href="tel:+917981844032"
                    className="flex items-start gap-3 text-gray-700 hover:text-gray-900 transition-colors"
                  >
                    <Phone className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">+91 79818 44032</span>
                  </a>
                  <a
                    href="tel:+917702787674"
                    className="flex items-start gap-3 text-gray-700 hover:text-gray-900 transition-colors"
                  >
                    <Phone className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">+91 77027 87674</span>
                  </a>

                  {/* Email */}
                  <a
                    href="mailto:info@auracollege.com"
                    className="flex items-start gap-3 text-gray-700 hover:text-gray-900 transition-colors"
                  >
                    <Mail className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">info@auracollege.com</span>
                  </a>

                  {/* Address */}
                  <div className="flex items-start gap-3 text-gray-700">
                    <MapPin className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <div className="text-sm">
                      <div>HNO:6-5-93, Machili Bazar, Near Bustand</div>
                      <div>Opp. Birthright by Rainbow Hospital</div>
                      <div>Hanumakonda City, 506011</div>
                    </div>
                  </div>

                  {/* WhatsApp */}
                  <a
                    href="https://wa.me/917981844032"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-gray-700 hover:text-gray-900 transition-colors"
                  >
                    <MessageCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                    <span className="text-sm">WhatsApp Us</span>
                  </a>
                </div>

                {/* Google Maps */}
                <div className="mt-6 rounded-lg overflow-hidden border border-gray-200">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.5!2d79.55!3d18.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDAwJzAwLjAiTiA3OcKwMzMnMDAuMCJF!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin&q=HNO:6-5-93,+Machili+Bazar,+Near+Bustand,+Hanumakonda+City,+506011"
                    width="100%"
                    height="200"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full"
                    title="College Location"
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
