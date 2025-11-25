import { Link } from "react-router-dom";
import { GraduationCap, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "./button";

export const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Registration", path: "/registration" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-black/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-gradient-to-br from-secondary to-accent p-2 rounded-lg group-hover:shadow-[0_0_20px_rgba(212,175,55,0.5)] transition-all">
              <GraduationCap className="w-8 h-8 text-black" />
            </div>
            <div className="hidden md:flex flex-col">
              <span className="font-bold text-xl text-secondary">SCHOLARS HOME TUITION</span>
              <span className="text-xs text-muted-foreground">Ujjain</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-white hover:text-secondary transition-colors font-medium text-base"
              >
                {link.name}
              </Link>
            ))}
            <a href="tel:8120753982">
              <Button className="bg-gradient-to-r from-secondary to-accent text-black font-bold hover:shadow-[0_0_30px_rgba(212,175,55,0.6)] transition-all">
                Call Now
              </Button>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-foreground"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-border bg-black">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="block py-3 text-white hover:text-secondary transition-colors text-base"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <a href="tel:8120753982" className="block pt-3">
              <Button className="w-full bg-gradient-to-r from-secondary to-accent text-black font-bold">
                Call Now
              </Button>
            </a>
          </div>
        )}
      </div>
    </nav>
  );
};
