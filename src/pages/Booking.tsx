import React, { useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useBusiness } from "../hooks/useBusiness";
import { 
  Waves, 
  Droplets, 
  ChevronRight, 
  ChevronLeft, 
  CheckCircle, 
  Calendar, 
  Clock, 
  User, 
  Mail, 
  Phone, 
  Home, 
  AlertCircle,
  MessageCircle,
  Siren
} from "lucide-react";

export default function Booking() {
  const { business, loading } = useBusiness();

  useEffect(() => {
    if (business) {
      document.title = `Book Now - ${business.name}`;
    }
  }, [business]);

  if (loading || !business) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-white">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-orange mx-auto mb-4"></div>
          <p className="text-gray-500">Loading...</p>
        </div>
      </div>
    );
  }
    <div className="min-h-screen bg-brand-light pt-32 pb-20">
      <div className="container mx-auto px-6 max-w-4xl text-center">
        <motion.h1 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-5xl md:text-7xl font-black tracking-tighter mb-6 italic uppercase text-brand-dark"
        >
          SKIP THE FORM, <br /> <span className="text-brand-orange">CHAT WITH US NOW.</span>
        </motion.h1>
        <p className="text-xl text-gray-500 mb-12 max-w-2xl mx-auto font-semibold">
          For the fastest plumbing service in {business.city}, shoot us a message on WhatsApp or call us directly. Most inquiries receive a response in under 5 minutes.
        </p>

        <div className="grid md:grid-cols-2 gap-8 mt-12">
          {/* WhatsApp Card */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white p-10 rounded-[3rem] shadow-2xl border border-gray-100 flex flex-col items-center group hover:-translate-y-2 transition-all duration-500"
          >
             <div className="w-20 h-20 bg-[#25D366]/10 text-[#25D366] rounded-3xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <MessageCircle size={40} fill="currentColor" />
             </div>
             <h3 className="text-3xl font-black mb-4 uppercase italic tracking-tighter text-brand-dark">Chat on WhatsApp</h3>
             <p className="text-gray-500 font-bold mb-8 text-center leading-relaxed">
               Send photos of your plumbing issue and get an instant quote or response from our dispatch team.
             </p>
             <a 
               href={`https://wa.me/${business.whatsapp}`} 
               target="_blank" 
               rel="noopener noreferrer" 
               className="w-full bg-[#25D366] text-white py-6 rounded-2xl text-xl font-black hover:bg-[#20bd5a] transition-all shadow-xl uppercase italic tracking-tight"
             >
               Start WhatsApp Chat
             </a>
          </motion.div>

          {/* Call Card */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-brand-dark p-10 rounded-[3rem] shadow-2xl text-white flex flex-col items-center group hover:-translate-y-2 transition-all duration-500"
          >
             <div className="w-20 h-20 bg-brand-orange/20 text-brand-orange rounded-3xl flex items-center justify-center mb-8 border border-brand-orange/30 group-hover:scale-110 transition-transform">
                <Siren size={40} />
             </div>
             <h3 className="text-3xl font-black mb-4 uppercase italic tracking-tighter">Direct Hotline</h3>
             <p className="text-white/60 font-bold mb-8 text-center leading-relaxed">
               Speak directly with a master plumber. Perfect for emergencies, gas line issues, or complex quotes.
             </p>
             <a 
               href={`tel:${business.phoneRaw}`} 
               className="w-full bg-brand-orange text-white py-6 rounded-2xl text-xl font-black hover:bg-brand-orange/90 transition-all flex items-center justify-center gap-3 shadow-xl uppercase italic tracking-tight"
             >
                <Phone size={24} fill="currentColor" /> {business.phone}
             </a>
          </motion.div>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-center gap-8 text-gray-400 font-black uppercase tracking-[0.3em] text-xs">
          <span className="flex items-center gap-2"><CheckCircle size={14} className="text-brand-orange" /> Licensed</span>
          <span className="flex items-center gap-2"><CheckCircle size={14} className="text-brand-orange" /> Insured</span>
          <span className="flex items-center gap-2"><CheckCircle size={14} className="text-brand-orange" /> Same Day Arrival</span>
          <span className="flex items-center gap-2"><CheckCircle size={14} className="text-brand-orange" /> Master Plumbers</span>
        </div>
      </div>
    </div>
  );
}