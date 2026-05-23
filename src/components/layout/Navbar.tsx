import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Phone, Menu, X, Calendar, ChevronDown, MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../../lib/utils";
import { useBusiness } from "../../hooks/useBusiness";

export default function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const location = useLocation();
  const { business, loading } = useBusiness();

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (loading || !business) {
    return <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 h-24" />;
  }

  const navLinks = [
    { name: "Rezidențial", href: "/services/residential", hasSub: true },
    { name: "Urgențe", href: "/services/emergency", hasSub: true },
    { name: "Comercial", href: "/services/commercial", hasSub: true },
    { name: "Povestea Noastră", href: "/about", hasSub: false },
    { name: "Recenzii", href: "/reviews", hasSub: false },
    { name: "Contact", href: "/contact", hasSub: false },
  ];

  return (
    <nav 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled ? "bg-white shadow-md" : "bg-white/95"
      )}
    >
      <div className="container mx-auto px-4 md:px-8 py-3 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-0 group pt-1 lg:ml-12">
          <span className="text-[48px] font-black tracking-[-0.05em] text-brand-blue leading-none flex items-baseline italic uppercase">
            {business.shortName}
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8 font-bold text-[15px] text-brand-blue">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.href}
              className={cn(
                "relative flex items-center gap-1 hover:text-brand-orange transition-colors py-2 uppercase tracking-tight",
                location.pathname === link.href ? "text-brand-orange underline underline-offset-4 decoration-2" : ""
              )}
            >
              {link.name}
              {link.hasSub && <ChevronDown size={14} className="text-brand-orange" />}
            </Link>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-4">
          <a 
            href={`tel:${business.phoneRaw}`} 
            className="flex items-center gap-2 font-black text-lg hover:text-brand-orange transition-colors italic uppercase tracking-tighter"
          >
            <Phone size={20} className="text-brand-orange" fill="currentColor" />
            {business.phone}
          </a>
          <a 
            href={`https://wa.me/${business.whatsapp}`} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="bg-[#25D366] text-white px-6 py-2 rounded-full font-black flex items-center gap-2 hover:bg-[#20bd5a] transition-all shadow-lg shadow-green-500/20 uppercase text-xs tracking-widest italic"
          >
            <MessageCircle size={20} fill="currentColor" />
            Scrie-ne pe WhatsApp
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden p-2 rounded-lg text-brand-dark"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden absolute top-full left-0 right-0 bg-white shadow-2xl p-6 text-brand-dark border-t border-gray-100"
          >
            <div className="flex flex-col gap-6 font-black text-2xl uppercase italic tracking-tighter">
              {navLinks.map((link) => (
                <Link key={link.name} to={link.href} onClick={() => setIsOpen(false)}>
                  {link.name}
                </Link>
              ))}
              <div className="pt-6 border-t border-gray-100 flex flex-col gap-4">
                <a href={`tel:${business.phoneRaw}`} className="flex items-center gap-2 text-brand-orange">
                  <Phone size={24} fill="currentColor" />
                  {business.phone}
                </a>
                <a 
                  href={`https://wa.me/${business.whatsapp}`} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="bg-[#25D366] text-white py-4 rounded-xl font-black flex items-center justify-center gap-2 uppercase italic tracking-widest text-sm"
                  onClick={() => setIsOpen(false)}
                >
                   <MessageCircle size={24} fill="currentColor" />
                   Scrie-ne pe WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}