import React, { useEffect } from "react";
import { motion } from "motion/react";
import { 
  ArrowRight, 
  ShieldCheck, 
  Clock, 
  Star, 
  ThumbsUp, 
  Wind, 
  Droplets, 
  Zap, 
  Wrench,
  Facebook,
  ChevronLeft,
  ChevronRight,
  TrendingDown,
  CalendarCheck,
  Phone,
  ArrowUp,
  Truck,
  Smartphone,
  Users,
  BookOpen
} from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "../lib/utils";
import { useBusiness } from "../hooks/useBusiness";
import PipelineSimulator from "../components/PipelineSimulator";

export default function Home() {
  const { business, loading } = useBusiness();

  useEffect(() => {
    if (business) {
      document.title = business.name;
    }
  }, [business]);

  if (loading || !business) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-white">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-orange mx-auto mb-4"></div>
          <p className="text-gray-500">Loading business data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden bg-white">
      {/* Hero Section - Official Bardi Aesthetic */}
      <section className="relative min-h-[95vh] flex items-center bg-brand-dark overflow-hidden py-20 lg:py-32">
        {/* Background Image Container */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=2400" 
            alt={`${business.name} Services`}
            className="w-full h-full object-cover object-center opacity-25"
            referrerPolicy="no-referrer"
          />
          {/* Rich gradients for text legibility */}
          <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/60 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-transparent"></div>
        </div>

        <div className="container mx-auto px-6 lg:px-16 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 xl:gap-12 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-8">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="bg-brand-orange/10 border border-brand-orange/30 text-brand-orange px-4 py-2 rounded-full w-fit flex items-center gap-2"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-orange opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-orange"></span>
                </span>
                <span className="text-[10px] md:text-xs font-black uppercase tracking-widest italic">Intervenții rapide 24/7 în {business.city}</span>
              </motion.div>

              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="text-4xl md:text-6xl xl:text-[70px] font-black text-white leading-[1.05] tracking-tighter drop-shadow-xl"
              >
                {business.heroTitle}
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-lg md:text-2xl text-gray-200 font-bold tracking-tight max-w-2xl"
              >
                {business.tagline}
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-5"
              >
                <a 
                  href={`https://wa.me/${business.whatsapp}`} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="bg-[#25D366] text-white flex items-center justify-center gap-4 text-[16px] font-black px-10 py-5 rounded-full shadow-2xl hover:bg-[#20bd5a] hover:scale-102 transition-all uppercase tracking-wide group"
                >
                  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.414 0 .004 5.412.001 12.049a11.82 11.82 0 001.592 5.922L0 24l6.117-1.605a11.801 11.801 0 005.925 1.586h.005c6.637 0 12.05-5.412 12.053-12.05a11.85 11.85 0 00-3.486-8.486z"/>
                  </svg>
                  SCRIE-NE PE WHATSAPP
                </a>
                <a href={`tel:${business.phoneRaw}`} className="border-2 border-white text-white flex items-center justify-center gap-4 text-[20px] font-black px-10 py-5 rounded-full hover:bg-white/10 hover:scale-102 transition-all group backdrop-blur-sm">
                  <Phone size={24} className="text-brand-orange group-hover:scale-110 transition-transform" fill="currentColor" />
                  {business.phone}
                </a>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="flex items-center gap-2 text-white font-black uppercase tracking-[0.2em] text-[13px] group cursor-pointer w-fit pt-4"
                onClick={() => window.scrollTo({ top: window.innerHeight * 0.95, behavior: 'smooth' })}
              >
                <span>Explorează Toate Serviciile de Instalații</span>
                <ChevronRight size={18} className="rotate-90 text-brand-orange group-hover:translate-y-1 transition-transform" />
              </motion.div>
            </div>

            {/* Right Interactive Simulator Column */}
            <motion.div 
              initial={{ opacity: 0, x: 50, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-5 w-full flex justify-center"
            >
              <PipelineSimulator />
            </motion.div>

          </div>
        </div>
      </section>

      {/* Trust Section - Official Bardi Content */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-5xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
             <h2 className="text-3xl md:text-[44px] font-bold text-brand-blue tracking-tight leading-tight">
              Cei mai de încredere experți în instalații și <br className="hidden md:block" /> canalizare din {business.city}
            </h2>
            
            <h3 className="text-2xl md:text-[32px] font-bold text-brand-blue font-sans">
              În sprijinul proprietarilor din {business.yearFounded}
            </h3>

            <p className="text-[#4A5568] text-lg md:text-[19px] leading-[1.6] font-medium max-w-4xl mx-auto px-4">
              De {new Date().getFullYear() - (business.yearFounded || 1989)} ani, {business.name} consideră {business.state} a fi acasă. Știm cum este să te confrunți cu urgențe de instalații și probleme cu boilerele în propriile case – astăzi, suntem în continuare o companie <span className="text-brand-dark font-black">deținută și administrată local</span> care înțelege cât de important este confortul vecinilor noștri.
            </p>
          </motion.div>

          <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8 lg:gap-16">
            {[
              { 
                title: "Instalatori Experți", 
                description: "Tehnicienii noștri sunt profesioniști calificați, licențiați și verificați, cu o atenție deosebită pentru calitate și servicii excepționale.",
                img: "https://plus.unsplash.com/premium_photo-1663045495725-89f23b57cfc5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cGx1bWJlcnN8ZW58MHx8MHx8fDA%3D" 
              },
              { 
                title: "Rădăcini Locale", 
                description: "Ca afacere locală de familie, ne iubim orașul și oferim servicii calde, prietenoase și personalizate pentru fiecare proiect în parte.",
                img: "https://images.unsplash.com/photo-1545193329-4a052e14eb8f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHBsdW1iZXJzfGVufDB8fDB8fHww" 
              },
              { 
                title: "Servicii în Aceeași Zi", 
                description: `Cu instalatori în întregul oraș ${business.city}, oferim răspunsul rapid de care are nevoie locuința ta, adesea în doar câteva ore.`,
                img: "https://images.unsplash.com/photo-1542013936693-884638332954?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
              }
            ].map((pillar, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2, duration: 0.8 }}
                className="flex flex-col items-center text-center group"
              >
                {/* Image Frame with Orange Backdrop */}
                <div className="relative w-full aspect-square max-w-[280px] mb-8">
                  {/* Circle Backdrop */}
                  <div className="absolute inset-0 bg-brand-orange rounded-full transform translate-x-4 translate-y-4 transition-transform group-hover:scale-105 group-hover:translate-x-6 group-hover:translate-y-6 duration-700"></div>
                  
                  {/* Technician Photo popping out */}
                  <div className="absolute inset-0 z-10 flex items-center justify-center rounded-full overflow-hidden border-4 border-white shadow-2xl bg-gray-100">
                    <img 
                      src={pillar.img} 
                      alt={pillar.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>

                {/* Text Content */}
                <h3 className="text-2xl md:text-3xl font-black text-brand-blue mb-2 px-4 leading-tight">
                  {pillar.title}
                </h3>
                
                {/* Thick Orange Underline Accent */}
                <div className="w-4/5 h-[6px] bg-brand-orange mb-8 rounded-full"></div>

                <p className="text-[#4A5568] text-[17px] font-medium leading-[1.6] max-w-[320px] px-2">
                  {pillar.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      {/* Main Service Grid - Editorial Aesthetic */}
      <section className="py-24 bg-[#F9FAFB]">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8">
            <div className="max-w-2xl">
              <motion.span 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="text-brand-orange font-black uppercase tracking-[0.2em] text-[10px] block mb-4"
              >
                EXPERTIZA NOASTRĂ DE BAZĂ
              </motion.span>
              <h2 className="text-5xl md:text-7xl font-black leading-[1.1] tracking-tighter text-brand-dark">
                Soluții Premium <br />
                pentru Siguranța Casei.
              </h2>
            </div>
            <p className="text-xl text-gray-400 max-w-md pb-2 font-medium leading-relaxed">
              Instalatori Experți Autorizați care oferă servicii de excelență garantată pentru orice locuință și afacere.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {serviceCategories.map((service, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="group relative overflow-hidden rounded-[2.5rem] bg-white aspect-[4/5] p-10 flex flex-col justify-between border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500"
              >
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center text-brand-orange mb-8 group-hover:bg-brand-orange group-hover:text-white transition-all duration-300">
                    <service.icon size={32} strokeWidth={2.5} />
                  </div>
                  <h3 className="text-3xl font-black tracking-tight mb-4 text-brand-dark">
                    {service.title}
                  </h3>
                  <ul className="space-y-3">
                    {service.points.map((p, i) => (
                      <li key={i}>
                        <Link 
                          to={p.href} 
                          className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.15em] text-gray-400 hover:text-brand-orange transition-colors"
                        >
                          <div className="w-1.5 h-1.5 bg-brand-orange rounded-full"></div>
                          {p.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative z-10">
                  <Link 
                    to={service.href} 
                    className="inline-flex items-center gap-3 font-black text-[11px] uppercase tracking-[0.2em] text-brand-dark group-hover:text-brand-orange transition-all"
                  >
                    Explorează Serviciul <ArrowRight size={18} />
                  </Link>
                </div>

                {/* Subtle Image Reveal on Hover */}
                <div className="absolute inset-0 z-0 opacity-0 group-hover:opacity-10 transition-opacity duration-700 pointer-events-none">
                  <img 
                    src={service.image} 
                    alt="" 
                    className="w-full h-full object-cover grayscale" 
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Meeting Your Home's Needs Section - Official repairs layout */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center mb-20">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-[54px] font-black text-brand-blue tracking-tighter mb-4"
            >
              Satisfacem Nevoile Casei Tale
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-xl md:text-[32px] font-bold text-brand-blue max-w-4xl mx-auto"
            >
              {business.name} știe exact de ce are nevoie sistemul tău și cum să facă totul corect.
            </motion.p>
          </div>
          
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
            {/* Left Image */}
            <div className="w-full lg:w-1/2">
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="rounded-[2rem] overflow-hidden shadow-2xl relative group"
              >
                <img 
                  src="https://plus.unsplash.com/premium_photo-1664301972519-506636f0245d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8cGx1bWJlcnN8ZW58MHx8MHx8fDA%3D" 
                  alt={`${business.name} technician repairing pipe`}
                  className="w-full h-auto transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute inset-0 border-[16px] border-white/10 pointer-events-none rounded-[2rem]"></div>
              </motion.div>
            </div>
            
            {/* Right Text */}
            <div className="w-full lg:w-1/2 space-y-8">
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-3 text-gray-400 font-black uppercase tracking-[0.2em] text-[13px]"
              >
                <Wrench size={20} />
                <span>Reparații Experte</span>
              </motion.div>
              
              <motion.h3 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-[62px] font-black leading-[1] text-brand-blue tracking-tighter"
              >
                Reparații Rapide și de <br className="hidden xl:block" /> Înaltă Calitate pentru <br className="hidden xl:block" /> Confortul Casei
              </motion.h3>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-[#4A5568] text-lg md:text-[21px] leading-relaxed font-medium"
              >
                Atunci când boilerul, scurgerea, conducta de gaz, <span className="text-brand-orange border-b-2 border-brand-orange pb-0.5 font-bold">sistemul de canalizare</span> sau orice alt modul dă greș, înțelegem de ce ai nevoie de o soluție rapidă și excelentă. Specialistii noștri sunt special instruiți să execute reparații durabile și sigure de prima dată.
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <a href={`tel:${business.phoneRaw}`} className="inline-block bg-brand-orange text-white font-black px-12 py-5 rounded-full hover:bg-brand-orange/90 transition-all text-[15px] tracking-widest uppercase shadow-xl shadow-orange-500/10">
                  Sună Acum
                </a>
                <a href={`https://wa.me/${business.whatsapp}`} target="_blank" rel="noopener noreferrer" className="inline-block bg-[#25D366] text-white font-black px-12 py-5 rounded-full hover:bg-[#20bd5a] transition-all text-[15px] tracking-widest uppercase shadow-xl shadow-green-500/10">
                  WhatsApp
                </a>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Installations & Replacements Section */}
      <section className="py-24 bg-white overflow-hidden border-t border-gray-100">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row-reverse items-center gap-16 lg:gap-24">
            {/* Right Image */}
            <div className="w-full lg:w-1/2">
              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="rounded-[2rem] overflow-hidden shadow-2xl relative group"
              >
                <img 
                  src="https://plus.unsplash.com/premium_photo-1726862763100-9a7fcd6009be?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Njl8fHBsdW1iZXJzfGVufDB8fDB8fHww" 
                  alt="Quality Installation" 
                  className="w-full h-auto transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </motion.div>
            </div>
            
            {/* Left Text */}
            <div className="w-full lg:w-1/2 space-y-8">
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-3 text-gray-400 font-black uppercase tracking-[0.2em] text-[13px]"
              >
                <Users size={20} />
                <span>Instalări & Înlocuiri</span>
              </motion.div>
              
              <motion.h3 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-[62px] font-black leading-[1] text-brand-blue tracking-tighter"
              >
                Echipamente Fiabile și Durabile <br /> Instalate cu Precizie
              </motion.h3>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-[#4A5568] text-lg md:text-[21px] leading-relaxed font-medium"
              >
                Nu ești mulțumit de rețelele tale de apă, de filtrarea apei sau de canalizare? Oferim servicii personalizate de instalare și înlocuire adaptate nevoilor tale de siguranță. Prin atenția noastră riguroasă la detalii, echipamente din categoria premium și garanție, îți garantăm rezultate impecabile.
              </motion.p>
              
              <p className="text-gray-400 text-sm font-medium">Devize gratuite pentru instalări selectate. S-ar putea să nu se aplice altor servicii. Sunați pentru detalii.</p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <a href={`tel:${business.phoneRaw}`} className="inline-block border-[3px] border-brand-orange text-brand-orange font-black px-12 py-5 rounded-full hover:bg-brand-orange hover:text-white transition-all text-[15px] tracking-widest uppercase shadow-xl shadow-orange-500/10">
                  Discută cu un Instalator Expert
                </a>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Maintenance Section */}
      <section className="py-24 bg-white overflow-hidden border-t border-gray-100">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
            {/* Left Image */}
            <div className="w-full lg:w-1/2">
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="rounded-[2rem] overflow-hidden shadow-2xl relative group"
              >
                <img 
                  src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200" 
                  alt="Plumbing Maintenance" 
                  className="w-full h-auto transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
              </motion.div>
            </div>
            
            {/* Right Text */}
            <div className="w-full lg:w-1/2 space-y-8">
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-3 text-gray-400 font-black uppercase tracking-[0.2em] text-[13px]"
              >
                <Truck size={20} />
                <span>Întreținere de Rutină</span>
              </motion.div>
              
              <motion.h3 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-[62px] font-black leading-[1] text-brand-blue tracking-tighter"
              >
                Prelungește Viața Sistemului și <br /> Redu Facturile la Utilități
              </motion.h3>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-[#4A5568] text-lg md:text-[21px] leading-relaxed font-medium"
              >
                Una dintre cele mai bune căi de a-ți păstra liniștea și confortul este revizia periodică a instalațiilor, boilerelor și sistemelor de scurgere. Scapă de griji cu planurile noastre accesibile! Inspectăm mii de case anual pentru a ne asigura că totul decurge în siguranță, eficient și corect.
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <Link to="/membership" className="inline-block border-[3px] border-brand-orange text-brand-orange font-black px-12 py-5 rounded-full hover:bg-brand-orange hover:text-white transition-all text-[15px] tracking-widest uppercase shadow-xl shadow-orange-500/10">
                  Devino Membru VIP
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Online Scheduling & Tracking Section */}
      <section className="py-24 bg-white overflow-hidden border-t border-gray-100">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row-reverse items-center gap-16 lg:gap-24">
            {/* Right Image/Graphic Overlay */}
            <div className="w-full lg:w-1/2 relative">
              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative"
              >
                <img 
                  src="https://images.unsplash.com/photo-1621275471769-e6aa344546d5?auto=format&fit=crop&q=80&w=1200" 
                  alt="Realtime Technician Tracking" 
                  className="rounded-[2rem] shadow-2xl"
                  referrerPolicy="no-referrer"
                />
                {/* Simulated Phone Mockup Overlay */}
                <div className="absolute -bottom-10 -right-4 md:right-10 w-48 md:w-64 bg-brand-dark p-1 rounded-[2.5rem] shadow-2xl border-[6px] border-gray-800 rotate-3 z-20">
                  <div className="bg-brand-blue h-full w-full rounded-[2.2rem] overflow-hidden p-4">
                     <div className="flex items-center gap-2 mb-4">
                        <Smartphone size={16} className="text-white" />
                        <span className="text-[10px] text-white/70 font-bold">{(business.shortName || 'APP').toUpperCase()} GO APP</span>
                     </div>
                     <div className="bg-white/10 rounded-xl p-3 mb-4">
                        <div className="w-8 h-8 rounded-full bg-brand-orange mb-2"></div>
                        <div className="h-1.5 w-full bg-white/20 rounded-full mb-1"></div>
                        <div className="h-1.5 w-2/3 bg-white/20 rounded-full"></div>
                     </div>
                     <div className="h-24 w-full bg-white/5 rounded-xl flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-brand-orange animate-ping"></div>
                     </div>
                  </div>
                </div>
              </motion.div>
            </div>
            
            {/* Left Text */}
            <div className="w-full lg:w-1/2 space-y-8">
              <motion.h3 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-[62px] font-black leading-[1.1] text-brand-blue tracking-tighter"
              >
                Programare Simplă Online, Plus Urmărirea Tehnicianului în Timp Real
              </motion.h3>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-[#4A5568] text-lg md:text-[21px] leading-relaxed font-medium"
              >
                {business.name} folosește cea mai nouă tehnologie pentru a-ți facilita programarea serviciilor în aceeași zi și urmărirea traseului tehnicianului direct de pe telefon!
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <a href={`tel:${business.phoneRaw}`} className="inline-block bg-brand-orange text-white font-black px-12 py-5 rounded-full hover:bg-brand-orange/90 transition-all text-[15px] tracking-widest uppercase shadow-xl shadow-orange-500/20">
                  Programare Telefonică
                </a>
                <a href="https://wa.me/1{business.phoneRaw}" target="_blank" rel="noopener noreferrer" className="inline-block bg-[#25D366] text-white font-black px-12 py-5 rounded-full hover:bg-[#20bd5a] transition-all text-[15px] tracking-widest uppercase shadow-xl shadow-green-500/20">
                  Dispecerat WhatsApp
                </a>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Your Comfort. Our Commitment. - Wide Banner */}
      <section className="relative h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1585338107529-13afc5f02586?auto=format&fit=crop&q=80&w=2400" 
            alt="Reliable plumbing environment" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="max-w-3xl">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-8xl font-black text-white mb-6 leading-tight tracking-tighter"
            >
              Satisfacția Ta. <br /> Angajamentul Nostru.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-xl md:text-2xl text-white/90 mb-10 max-w-xl font-medium leading-relaxed"
            >
              Dedicat îmbunătățirii vieții familiilor, angajaților și comunității din {business.city} de peste {new Date().getFullYear() - (business.yearFounded || 1989)} ani.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a href={`tel:${business.phoneRaw}`} className="inline-block bg-brand-orange text-white font-black px-12 py-6 rounded-full hover:bg-brand-orange/90 transition-all text-lg tracking-wider uppercase shadow-2xl">
                Sună pentru Programare
              </a>
              <a href={`https://wa.me/${business.whatsapp}`} target="_blank" rel="noopener noreferrer" className="inline-block bg-[#25D366] text-white font-black px-12 py-6 rounded-full hover:bg-[#20bd5a] transition-all text-lg tracking-wider uppercase shadow-2xl">
                Conectare WhatsApp
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Reviews From Our Customers Section - Circular background aesthetic */}
      <section className="py-32 bg-[#F6F9FC] relative overflow-hidden">
        {/* Large Circular Graphic in Background */}
        <div className="absolute top-1/2 left-[-20%] w-[1500px] h-[1500px] bg-white rounded-full -translate-y-1/2 z-0"></div>
        
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-4xl">
              <motion.h2 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-[60px] font-black text-brand-blue mb-6 tracking-tight leading-none"
              >
                Recenzii Clienți
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-xl md:text-[34px] font-bold text-brand-blue leading-tight opacity-90 max-w-4xl tracking-tight"
              >
                Iată ce spun vecinii din zona {business.city} despre tehnicienii și serviciile remarcabile ale {business.name}.
              </motion.p>
            </div>
            
            {/* Nav Arrows */}
            <div className="hidden md:flex items-center bg-white shadow-2xl rounded-full px-6 py-4 gap-6 border border-gray-100">
              <button className="text-gray-300 hover:text-brand-blue transition-colors cursor-pointer">
                <ChevronLeft size={36} strokeWidth={2.5} />
              </button>
              <div className="w-[1px] h-10 bg-gray-100"></div>
              <button className="text-brand-orange hover:scale-110 transition-transform cursor-pointer">
                <ChevronRight size={36} strokeWidth={3} />
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((review, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15 }}
                className="bg-white p-12 rounded-[2.5rem] shadow-[0_20px_60px_-15px_rgba(0,50,100,0.08)] flex flex-col h-full border border-gray-50 group hover:-translate-y-2 transition-all duration-500"
              >
                <div className="flex justify-between items-start mb-8">
                  <h4 className="text-[26px] font-black text-brand-blue tracking-tight">{review.author}</h4>
                  <div className="text-3xl text-brand-blue">
                    {review.platform === 'google' && (
                      <span className="flex items-center gap-1 scale-90">
                        <span className="text-[#4285F4] font-black tracking-tighter">G</span>
                        <span className="text-[#EA4335] font-black tracking-tighter">o</span>
                        <span className="text-[#FBBC05] font-black tracking-tighter">o</span>
                        <span className="text-[#4285F4] font-black tracking-tighter">g</span>
                        <span className="text-[#34A853] font-black tracking-tighter">l</span>
                        <span className="text-[#EA4335] font-black tracking-tighter">e</span>
                      </span>
                    )}
                    {review.platform === 'facebook' && <Facebook size={32} className="text-[#1877F2]" fill="currentColor" />}
                    {review.platform === 'yelp' && (
                      <div className="text-[#D32323] p-1.5 bg-[#F8F9FA] rounded-md">
                        <Star size={24} fill="currentColor" />
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="flex gap-1.5 mb-8">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={22} className="fill-[#FFB800] text-[#FFB800]" />
                  ))}
                </div>
                
                <p className="text-[#4A5568] text-[18px] leading-[1.7] font-medium italic mb-4">
                  "{review.text}"
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-10 left-10 z-[60] flex flex-col gap-4">
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="w-14 h-14 bg-brand-blue text-white rounded-lg flex items-center justify-center shadow-2xl"
        >
          <ArrowUp size={30} strokeWidth={3} />
        </motion.button>
      </div>

      {/* Why Choose Us */}
      <section className="py-24 bg-brand-dark text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-orange/5 blur-[100px] rounded-full transform translate-x-1/2 -translate-y-1/2"></div>
        <div className="container mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-20 items-center">
          <div>
             <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-brand-orange font-black uppercase tracking-[0.2em] text-sm block mb-4"
            >
              Diferența {business.shortName}
            </motion.span>
            <h2 className="text-5xl md:text-7xl font-black leading-[0.9] tracking-tighter mb-10">
              DE CE {business.city.toUpperCase()} <br />
              ARE ÎNCREDERE ÎN {business.name.toUpperCase()}.
            </h2>
            
            <div className="grid sm:grid-cols-2 gap-10">
              {[
                { title: "Servicii în Aceeași Zi", desc: "Sunați până la ora 10 AM și venim astăzi.", icon: Clock },
                { title: "Instalatori Experți", desc: "Specialiști autorizați în multiple domenii ale instalațiilor.", icon: ShieldCheck },
                { title: "Prețuri Transparente", desc: "Fără taxe ascunse. Aprobați devizul înainte de a începe.", icon: ThumbsUp },
                { title: "Garanție Garantată", desc: "Garanții de top pe toate piesele și pe manoperă.", icon: ThumbsUp }
              ].map((item, idx) => (
                <div key={idx} className="space-y-4">
                  <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-brand-orange">
                    <item.icon size={24} />
                  </div>
                  <h4 className="text-xl font-bold tracking-tight">{item.title}</h4>
                  <p className="text-gray-400 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <div className="rounded-[3rem] overflow-hidden shadow-2xl relative z-10">
               <img 
                src="https://images.unsplash.com/photo-1504307651254-35682f456ff0?auto=format&fit=crop&q=80&w=1000" 
                alt="Expert Workmanship" 
                className="w-full aspect-square object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 bg-brand-orange p-10 rounded-[2rem] z-20 shadow-2xl max-w-xs">
              <span className="text-5xl font-black block mb-2 leading-none">35+</span>
              <p className="text-white font-bold text-lg uppercase tracking-wider leading-tight">
                Ani de Servicii Locale Premiate
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Financing & Membership CTA */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12 grid md:grid-cols-2 gap-8">
          <div className="bg-brand-light p-12 rounded-[3rem] flex flex-col justify-between">
            <div>
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-brand-orange shadow-xl mb-8">
                <TrendingDown size={28} />
              </div>
              <h3 className="text-4xl font-black tracking-tight mb-4">Finanțare Flexibilă</h3>
              <p className="text-gray-500 text-lg mb-8 leading-relaxed">
                Înlocuiește-ți echipamentele acum și plătește eșalonat. Oferim rate extrem de competitive și aprobare instantă pentru orice buget.
              </p>
            </div>
            <Link to="/financing" className="btn-secondary w-fit flex items-center gap-2">
              Aplică în Câteva Secunde <ArrowRight size={20} />
            </Link>
          </div>

          <div className="bg-brand-orange p-12 rounded-[3rem] text-white flex flex-col justify-between">
            <div>
              <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-white mb-8 border border-white/30">
                <CalendarCheck size={28} />
              </div>
              <h3 className="text-4xl font-black tracking-tight mb-4">Abonament VIP</h3>
              <p className="text-white/80 text-lg mb-8 leading-relaxed">
                Uită de grija instalațiilor sanitare, boilerului sau scurgerilor. Revizii anuale gratuite, servicii prioritare și reduceri exclusive.
              </p>
            </div>
            <Link to="/membership" className="btn-secondary !bg-white !text-brand-dark w-fit flex items-center gap-2">
              Alătură-te Clubului Serviciilor VIP <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Promo Section */}
      <section className="py-24 bg-brand-light overflow-hidden">
        <div className="container mx-auto px-6 lg:px-12">
           <div className="text-center mb-16">
            <span className="text-brand-orange font-black uppercase tracking-[0.2em] text-sm block mb-4">Oferte pe Termen Limitat</span>
            <h2 className="text-5xl md:text-7xl font-black leading-tight tracking-tighter">
              ECONOMII URIAȘE, <br /> MAI MULTĂ SIGURANȚĂ.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Inspecție Completă a Casei la 99$", desc: "Tarif standard: 149$. Optimizează-ți instalațiile pentru noul sezon.", code: "CHECK99" },
              { title: "Reducere de 250$ pentru orice Reparație de Canalizare", desc: "Când complexitatea întâlnește atenția la detalii. Serviciu profesional.", code: "PIPE250" },
              { title: "Detector Inteligent de Scurgeri Gratuit", desc: "La orice lucrare majoră de instalații sanitare. Păstrează-ți liniștea.", code: "LEAKSAFE" }
            ].map((promo, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                className="bg-white border border-gray-200 p-8 rounded-[2rem] shadow-xl shadow-gray-200/50 flex flex-col justify-between"
              >
                <div>
                  <div className="bg-brand-orange/10 text-brand-orange px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest w-fit mb-6">
                    COD OFERTĂ: {promo.code}
                  </div>
                  <h4 className="text-2xl font-black mb-4 leading-tight">{promo.title}</h4>
                  <p className="text-gray-500 mb-8">{promo.desc}</p>
                </div>
                <a href="https://wa.me/1{business.phoneRaw}" target="_blank" rel="noopener noreferrer" className="text-brand-orange font-black flex items-center gap-2 group">
                  Solicită Oferta pe WhatsApp <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Booking CTA Overlay */}
      <section className="py-32 relative bg-brand-dark">
         <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
         <div className="container mx-auto px-6 lg:px-12 relative z-10 text-center">
            <h2 className="text-5xl md:text-8xl font-black text-white leading-none tracking-tighter mb-12 italic">
               EȘTI GATA <br /> <span className="text-brand-orange">SĂ ÎNCEPEM?</span>
            </h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
               <a href={`tel:${business.phoneRaw}`} className="btn-primary !px-12 !py-6 text-xl shadow-[0_20px_50px_rgba(255,107,0,0.3)]">
                  Sună {business.phone}
               </a>
               <span className="text-white/50 font-bold uppercase tracking-widest">sau</span>
               <a href={`https://wa.me/${business.phoneRaw}`} target="_blank" rel="noopener noreferrer" className="bg-[#25D366] text-white px-12 py-6 rounded-full text-xl font-black shadow-[0_20px_50px_rgba(37,211,102,0.3)] hover:bg-[#20bd5a] transition-all">
                  Scrie-ne pe WhatsApp
               </a>
            </div>
         </div>
      </section>
    </div>
  );
}

const serviceCategories = [
  { 
    title: "Instalații Sanitare Rezidențiale", 
    href: "/services/residential", 
    icon: Droplets, 
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1000",
    points: [
      { name: "Reparații Canalizare", href: "/services/residential/sewer-repair" },
      { name: "Conducte de Gaz", href: "/services/residential/gas-lines" },
      { name: "Înlocuire Conducte", href: "/services/residential/repiping" },
      { name: "Inspecții Tehnice", href: "/services/residential/inspections" }
    ]
  },
  { 
    title: "Servicii de Urgență", 
    href: "/services/emergency", 
    icon: Wrench, 
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=1000",
    points: [
      { name: "Curățare Scurgeri", href: "/services/emergency/drain-cleaning" },
      { name: "Detectare Scurgeri", href: "/services/emergency/leak-detection" },
      { name: "Reparații Boilere", href: "/services/emergency/water-heaters" },
      { name: "Conducte Sparte 24/7", href: "/services/emergency" }
    ]
  },
  { 
    title: "Instalații Sanitare Comerciale", 
    href: "/services/commercial", 
    icon: ShieldCheck, 
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1000",
    points: [
      { name: "Sisteme Pompe de Sumă", href: "/services/commercial/sump-pumps" },
      { name: "Instalare Obiecte Sanitare", href: "/services/commercial/fixtures" },
      { name: "Filtrarea Apei", href: "/services/commercial/filtration" },
      { name: "Prevenire Reflux", href: "/services/commercial/backflow" }
    ]
  }
];

const reviews = [
  {
    author: "Sheila B.",
    platform: "google",
    text: "O vizită de service excelentă, ca de obicei. Isaiah a fost extrem de bine informat și de ajutor, explicând tot ce lucra și ce înseamnă fiecare rezultat. Foarte prietenos și profesionist. Vom continua să folosim acest serviciu!"
  },
  {
    author: "Julie G.",
    platform: "facebook",
    text: "Am găsit această companie locală prin recomandările vecinilor și am fost extrem de mulțumiți de seriozitatea și profesionalismul lor. Vom continua să sprijinim această afacere de familie!"
  },
  {
    author: "Laura M.",
    platform: "yelp",
    text: "Colaborăm cu ei de mulți ani. Sunt mereu la timp, pricepuți și foarte politicoși. Vă mulțumim pentru serviciile de instalații excepționale oferite casei noastre."
  }
];

const resources = [
  {
    title: "Înțelegerea Eficienței Instalațiilor Sanitare",
    description: "Redu facturile de apă și menține funcționarea perfectă a sistemelor tale. Află cum funcționează instalațiile și când este momentul pentru upgrade-uri de înaltă eficiență.",
    image: "https://images.unsplash.com/photo-1504307651254-35682f456ff0?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Ghid Complet pentru Detectoarele Inteligente de Scurgeri",
    description: "Scurgerile ascunse pot cauza pagube materiale uriașe. Află cum să îți protejezi locuința prin detectoare inteligente și robinete de închidere automată.",
    image: "https://images.unsplash.com/photo-1581092921461-7d1568637f60?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Tendințe de Urgență și Reglementări în 2025",
    description: "Se preconizează schimbări guvernamentale majore legate de standardele filtrelor de apă și boilere. Află cum te pot influența noile revizii.",
    image: "https://images.unsplash.com/photo-1581094314418-fd06fa8dc919?auto=format&fit=crop&q=80&w=800"
  }
];