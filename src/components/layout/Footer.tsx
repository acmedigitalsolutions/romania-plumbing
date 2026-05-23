import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, Linkedin, Award, ShieldCheck, CheckCircle2, MessageCircle } from "lucide-react";
import { useBusiness } from "../../hooks/useBusiness";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { business, loading } = useBusiness();

  if (loading || !business) {
    return <footer className="bg-brand-dark text-white pt-24 pb-12 h-40" />;
  }

  const services = [
    { name: "Reparații Canalizare", href: "/services/residential/sewer-repair" },
    { name: "Conducte de Gaz", href: "/services/residential/gas-lines" },
    { name: "Detectare Scurgeri", href: "/services/emergency/leak-detection" },
    { name: "Curățare Scurgeri", href: "/services/emergency/drain-cleaning" },
    { name: "Boilere / Încălzitoare", href: "/services/emergency/water-heaters" },
    { name: "Instalații Comerciale", href: "/services/commercial" },
    { name: "Testare Reflux", href: "/services/commercial/backflow" },
  ];

  const company = [
    { name: "Povestea Noastră", href: "/about" },
    { name: "Blog de Specialitate", href: "/blog" },
    { name: "Recenzii Clienți", href: "/reviews" },
    { name: "Contactați-ne", href: "/contact" },
  ];

  return (
    <footer className="bg-brand-dark text-white pt-24 pb-12">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand Column */}
          <div className="space-y-8">
            <Link to="/" className="flex items-center gap-0 group">
              <span className="text-[36px] font-black tracking-[-0.05em] text-white leading-none flex items-baseline uppercase italic">
                {business.shortName}
              </span>
            </Link>
            <p className="text-gray-500 text-sm font-medium leading-relaxed max-w-xs">
              Din {business.yearFounded}, oferim servicii profesionale de instalații sanitare în comunitatea din {business.city}. {business.tagline2}
            </p>
            <div className="flex gap-4">
              {[Facebook, Instagram, Twitter, Linkedin].map((Icon, idx) => (
                <a key={idx} href="#" className="w-10 h-10 rounded-xl border border-white/5 flex items-center justify-center hover:bg-brand-orange hover:border-brand-orange transition-all duration-300">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-[0.2em] text-brand-orange mb-8">Servicii Principale</h4>
            <ul className="space-y-4">
              {services.map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className="text-gray-500 hover:text-brand-orange transition-colors text-sm font-medium">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-[0.2em] text-brand-orange mb-8">Companie</h4>
            <ul className="space-y-4">
              {company.map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className="text-gray-500 hover:text-brand-orange transition-colors text-sm font-medium">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-[0.2em] text-brand-orange mb-8">Dispecerat</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4 text-gray-500 text-sm font-medium leading-relaxed">
                <MapPin className="text-brand-orange flex-shrink-0" size={20} />
                <span>{business.address}</span>
              </li>
              <li className="flex items-center gap-4 text-gray-500 text-sm font-bold leading-relaxed">
                <div className="text-[#25D366] flex-shrink-0">
                  <MessageCircle size={20} fill="currentColor" />
                </div>
                <a href={`https://wa.me/${business.whatsapp}`} target="_blank" rel="noopener noreferrer" className="hover:text-[#25D366] transition-colors uppercase text-xs tracking-widest leading-none italic">Scrie-ne acum pe WhatsApp</a>
              </li>
              <li className="flex items-center gap-4 text-gray-500 text-sm font-bold leading-relaxed">
                <Phone className="text-brand-orange flex-shrink-0" size={20} />
                <a href={`tel:${business.phoneRaw}`} className="hover:text-brand-orange transition-colors">{business.phone}</a>
              </li>
              <li className="flex items-center gap-4 text-gray-500 text-sm font-bold leading-relaxed">
                <Mail className="text-brand-orange flex-shrink-0" size={20} />
                <a href={`mailto:${business.email}`} className="hover:text-brand-orange transition-colors">{business.email}</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-gray-600 text-[10px] font-black uppercase tracking-[0.15em]">
          <p>© {currentYear} {business.name}. {business.certifications}.</p>
          <div className="flex gap-10">
            <Link to="/privacy" className="hover:text-brand-orange transition-colors">Politica de Confidențialitate</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Termeni și Condiții</Link>
            <Link to="/accessibility" className="hover:text-white transition-colors text-brand-orange">Accesibilitate</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}