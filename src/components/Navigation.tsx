import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import techxeraLogo from "@/assets/techxera-logo.png";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: "Home", href: "#home" },
    { name: "Projects", href: "#projects" },
    { name: "Roadmaps", href: "#roadmaps" },
    { name: "Members", href: "#members" },
    { name: "Alumni", href: "#alumni" },
    { name: "Events", href: "#events" },
    { name: "Contact", href: "#contact" }
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md cyber-border border-t-0 border-l-0 border-r-0">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full overflow-hidden flex items-center justify-center bg-transparent">
              <img src={techxeraLogo} alt="TECHXERA" className="w-full h-full object-contain" />
            </div>
            <div className="text-xl font-bold cyber-text-lg">
              TECHXERA
            </div>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-foreground hover:text-primary transition-colors duration-200"
              >
                {item.name}
              </a>
            ))}
          </div>
          
          {/* Join Button */}
          <div className="hidden md:block">
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground cyber-glow">
              Join Us
            </Button>
          </div>
          
          {/* Mobile Menu Button */}
          <button
            className="md:hidden cyber-text"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        
        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-4 cyber-border border-b-0 border-l-0 border-r-0">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="block text-foreground hover:text-primary transition-colors duration-200"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </a>
            ))}
            <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground cyber-glow">
              Join Us
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;