import { Link } from "react-router-dom";
import { GraduationCap, Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram, Youtube } from "lucide-react";

const quickLinks = [
  { name: "About Us", path: "/about" },
  { name: "Programs", path: "/programs" },
  { name: "Admissions", path: "/admissions" },
  { name: "Fee Structure", path: "/fee-structure" },
  { name: "Scholarships", path: "/scholarships" },
  { name: "Placements", path: "/placements" },
];

const programs = [
  { name: "Diploma in Hotel Management", path: "/programs/dhm" },
  { name: "Advance Diploma in Hotel Management", path: "/programs/adhm" },
  { name: "P.G. Diploma in Hotel Management", path: "/programs/pgdhm" },
  { name: "Diploma in Food Production", path: "/programs/dfp" },
  { name: "Diploma in Bartending", path: "/programs/db" },
  { name: "All Programs", path: "/programs" },
];

const studentServices = [
  { name: "Student Login", path: "/student-login" },
  { name: "LMS Portal", path: "/lms" },
  { name: "Exam Schedule", path: "/exam-schedule" },
  { name: "Results", path: "/results" },
  { name: "Student Support", path: "/student-support" },
  { name: "FAQs", path: "/faqs" },
];

const socials = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Youtube, href: "#", label: "YouTube" },
];

export function Footer() {
  return (
    <footer className="relative bg-secondary text-white overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-100"
        style={{
          backgroundImage: 'url("/footer-background.jpeg")'
        }}
      >
        {/* Preload background image */}
        <img 
          src="/footer-background.jpeg" 
          alt="" 
          className="sr-only" 
          loading="lazy"
          decoding="async"
          fetchPriority="low"
        />
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70"></div>
      </div>

      {/* Main Footer */}
      <div className="container py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-3">
              <div className="h-[83px] w-[83px] rounded-full bg-secondary-foreground/5 flex items-center justify-center overflow-hidden">
                <img
                  src="/logo.png"
                  alt="Aura College logo"
                  className="h-[83px] w-[83px] max-h-full max-w-full object-contain"
                  width="83"
                  height="83"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-primary">Aura College</span>
                <span className="text-xs text-white/70">College of Hotel Management</span>
              </div>
            </Link>
            <p className="text-white/80 text-sm leading-relaxed">
              Empowering students with quality hotel management education. 
              UGC-entitled programs in Hotel Management, Food Production, and Bartending with industry-relevant curriculum and practical training.
            </p>
            <div className="flex gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="h-10 w-10 rounded-full bg-secondary-foreground/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-6 text-white">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-white/80 hover:text-primary transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="font-semibold text-lg mb-6 text-white">Programs</h4>
            <ul className="space-y-3">
              {programs.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-white/80 hover:text-primary transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-lg mb-6 text-white">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <span className="text-white/80 text-sm">
                  HNO:6-5-93, Machili Bazar, Near Bustand,
                  Hanumakonda City, Opp. Birthright by Rainbow Hospital,
                  Postal Code: 506011
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <div className="flex flex-col text-white/80 text-sm">
                  <a href="tel:+917981844032" className="hover:text-primary">
                    +91 79818 44032 (College Director - Anuganti Mahesh Goud)
                  </a>
                  <a href="tel:+917702787674" className="hover:text-primary">
                    +91 77027 87674 (Principal - Santosh Chinthala)
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <span className="text-white/80 text-sm">
                  Email: N/A
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 relative z-10">
        <div className="container py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/60 text-sm text-center md:text-left">
            © 2024 Aura College of Hotel Management. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm">
            <Link to="/privacy-policy" className="text-white/60 hover:text-primary">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-white/60 hover:text-primary">
              Terms of Service
            </Link>
            <Link to="/refund-policy" className="text-white/60 hover:text-primary">
              Refund Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
