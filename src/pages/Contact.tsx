import React, { useEffect } from "react";
import { motion } from "motion/react";
import { Phone, Mail, MapPin, Clock, Send, MessageCircle, Map as MapIcon, ChevronRight } from "lucide-react";
import { useBusiness } from "../hooks/useBusiness";

export default function Contact() {
  const { business, loading } = useBusiness();

  useEffect(() => {
    if (business) {
      document.title = `Contact ${business.name}`;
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

  const whatsappUrl = `https://wa.me/${business.whatsapp}`;

  return (
    <div className="bg-white min-h-screen pt-32">
      <section className="py-24">
         <div className="container mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-20">
            <div className="space-y-12">
               <div>
                  <motion.span 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-brand-orange font-black uppercase tracking-[0.4em] text-sm block mb-4"
                  >
                    Contactează-ne
                  </motion.span>
                  <motion.h1 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-6xl md:text-8xl font-black leading-none tracking-tighter mb-8 italic uppercase text-brand-dark"
                  >
                     SĂ VORBIM DESPRE <br /> <span className="text-brand-orange">INSTALAȚII.</span>
                  </motion.h1>
                  <p className="text-xl text-gray-500 font-semibold leading-relaxed">
                     Aveți o întrebare sau aveți nevoie de asistență de urgență? Echipa noastră de maeștri instalatori este pregătită 24/7 să rezolve problemele instalațiilor din locuința dumneavoastră.
                  </p>
               </div>

               <div className="grid sm:grid-cols-2 gap-8">
                  <div className="bg-brand-light p-8 rounded-[2rem] space-y-4 hover:shadow-xl transition-all border border-gray-100 group">
                     <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-brand-orange shadow-md group-hover:bg-brand-orange group-hover:text-white transition-all">
                        <Phone size={24} />
                     </div>
                     <h4 className="text-xl font-black italic uppercase text-brand-dark leading-none">Sunați-ne acum</h4>
                     <a href={`tel:${business.phoneRaw}`} className="text-brand-dark font-bold hover:text-brand-orange transition-colors">{business.phone}</a>
                  </div>
                  <div className="bg-brand-light p-8 rounded-[2rem] space-y-4 hover:shadow-xl transition-all border border-gray-100 group">
                     <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-brand-orange shadow-md group-hover:bg-brand-orange group-hover:text-white transition-all">
                        <Mail size={24} />
                     </div>
                     <h4 className="text-xl font-black italic uppercase text-brand-dark leading-none">Trimite-ne un e-mail</h4>
                     <a href={`mailto:${business.email}`} className="text-brand-dark font-bold hover:text-brand-orange transition-colors">{business.email}</a>
                  </div>
                   <div className="bg-brand-light p-8 rounded-[2rem] space-y-4 hover:shadow-xl transition-all border border-gray-100 group">
                     <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-brand-orange shadow-md group-hover:bg-brand-orange group-hover:text-white transition-all">
                        <MapPin size={24} />
                     </div>
                     <h4 className="text-xl font-black italic uppercase text-brand-dark leading-none">Vizitați Biroul</h4>
                     <p className="text-gray-500 font-semibold leading-none">{business.address}</p>
                  </div>
                   <div className="bg-brand-light p-8 rounded-[2rem] space-y-4 hover:shadow-xl transition-all border border-gray-100 group">
                     <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-[#25D366] shadow-md group-hover:bg-[#25D366] group-hover:text-white transition-all">
                        <MessageCircle size={24} fill="currentColor" />
                     </div>
                     <h4 className="text-xl font-black italic uppercase text-brand-dark leading-none">WhatsApp</h4>
                     <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-brand-dark font-bold hover:text-[#25D366] transition-colors leading-none">Discută cu noi acum</a>
                  </div>
               </div>

               <div className="p-8 bg-brand-dark rounded-[3rem] text-white space-y-6 shadow-2xl">
                  <div className="flex items-center gap-4">
                     <Clock className="text-brand-orange" size={28} />
                     <h4 className="text-2xl font-black uppercase italic tracking-tighter">Program de Lucru</h4>
                  </div>
                  <div className="space-y-2 font-semibold">
                     <div className="flex justify-between border-b border-white/5 pb-2">
                        <span className="text-gray-400">Luni - Vineri</span>
                        <span>07:00 - 21:00</span>
                     </div>
                     <div className="flex justify-between border-b border-white/5 pb-2">
                        <span className="text-gray-400">Sâmbătă</span>
                        <span>08:00 - 17:00</span>
                     </div>
                     <div className="flex justify-between">
                        <span className="text-gray-400">Duminică</span>
                        <span className="text-brand-orange">Doar Urgențe</span>
                     </div>
                  </div>
               </div>
            </div>

            <div className="bg-brand-light p-10 md:p-16 rounded-[4rem] shadow-2xl relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-64 h-64 bg-brand-orange/10 blur-[100px] transform translate-x-1/2 -translate-y-1/2"></div>
               <h2 className="text-4xl font-black tracking-tighter mb-8 uppercase italic text-brand-dark">TRIMITE UN <span className="text-brand-orange">MESAJ.</span></h2>
               <form className="space-y-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid sm:grid-cols-2 gap-6">
                     <div className="space-y-2">
                        <label className="block text-sm font-bold uppercase tracking-widest text-gray-500 ml-1">Numele Tău</label>
                        <input type="text" className="w-full bg-white border-0 rounded-2xl py-5 px-6 focus:ring-2 focus:ring-brand-orange transition-all font-semibold outline-none" placeholder="Ion Popescu" />
                     </div>
                     <div className="space-y-2">
                        <label className="block text-sm font-bold uppercase tracking-widest text-gray-500 ml-1">Adresa de Email</label>
                        <input type="email" className="w-full bg-white border-0 rounded-2xl py-5 px-6 focus:ring-2 focus:ring-brand-orange transition-all font-semibold outline-none" placeholder="ion.popescu@example.com" />
                     </div>
                  </div>
                  <div className="space-y-2">
                     <label className="block text-sm font-bold uppercase tracking-widest text-gray-500 ml-1">Număr de Telefon</label>
                     <input type="tel" className="w-full bg-white border-0 rounded-2xl py-5 px-6 focus:ring-2 focus:ring-brand-orange transition-all font-semibold outline-none" placeholder={business.phone} />
                  </div>
                  <div className="space-y-2">
                     <label className="block text-sm font-bold uppercase tracking-widest text-gray-500 ml-1">Serviciul Solicitat</label>
                     <select className="w-full bg-white border-0 rounded-2xl py-5 px-6 focus:ring-2 focus:ring-brand-orange transition-all font-bold text-gray-400 outline-none">
                        <option>Instalații Sanitare Rezidențiale</option>
                        <option>Instalații Sanitare Comerciale</option>
                        <option>Servicii de Urgență 24/7</option>
                        <option>Curățare & Desfundare Scurgere</option>
                        <option>Altele</option>
                     </select>
                  </div>
                  <div className="space-y-2">
                     <label className="block text-sm font-bold uppercase tracking-widest text-gray-500 ml-1">Mesajul Tău</label>
                     <textarea rows={4} className="w-full bg-white border-0 rounded-2xl py-5 px-6 focus:ring-2 focus:ring-brand-orange transition-all font-semibold outline-none" placeholder="Cum vă putem ajuta?"></textarea>
                  </div>
                  <button className="w-full btn-primary !py-5 text-xl font-black flex items-center justify-center gap-3 uppercase shadow-lg shadow-orange-500/30">
                     Trimite Mesaj <Send size={24} />
                  </button>
               </form>
            </div>
         </div>
      </section>

      {/* Map Section */}
      <section className="h-[500px] bg-gray-200 relative overflow-hidden flex items-center justify-center group">
         <div className="absolute inset-0 grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000">
            <img 
               src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=2000" 
               alt="Harta Birou" 
               className="w-full h-full object-cover"
               referrerPolicy="no-referrer"
            />
         </div>
         <div className="relative z-10 bg-white p-10 rounded-[3rem] shadow-2xl text-center max-w-sm border border-brand-orange/20">
            <MapIcon className="text-brand-orange mx-auto mb-4" size={48} />
            <h3 className="text-2xl font-black mb-2 tracking-tight italic text-brand-dark uppercase">Mândrie Locală</h3>
            <p className="text-gray-500 font-semibold mb-6 uppercase text-sm tracking-widest leading-relaxed">
               Oferim servicii de instalații de 5 stele în întreaga zonă metropolitană {business.city}.
            </p>
            <button className="text-brand-orange font-black flex items-center justify-center gap-2 mx-auto uppercase text-xs tracking-widest italic group">
               Obține Indicații <ChevronRight size={20} className="group-hover:translate-y-1 transition-transform" />
            </button>
         </div>
      </section>
    </div>
  );
}