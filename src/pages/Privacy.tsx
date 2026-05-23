import React from "react";
import { motion } from "motion/react";
import { Shield } from "lucide-react";

export default function Privacy() {
  return (
    <div className="bg-white min-h-screen">
      <section className="bg-brand-blue pt-40 pb-24 relative overflow-hidden text-center">
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-20 h-20 bg-brand-orange rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-xl"
          >
            <Shield className="text-white" size={40} />
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl font-black text-white leading-tight tracking-tighter mb-4 uppercase italic"
          >
            Politica de <span className="text-brand-orange">Confidențialitate.</span>
          </motion.h1>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-sm">Ultima actualizare: Mai 2026</p>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-6 lg:px-12 max-w-4xl">
          <div className="prose prose-lg max-w-none text-gray-500 font-medium">
            <h2 className="text-3xl font-black italic uppercase text-brand-blue mb-6">Confidențialitatea ta este Prioritatea Noastră</h2>
            <p className="mb-8">
              La Bardi Services, ne angajăm să îți protejăm confidențialitatea. Această Politică de Confidențialitate explică modul în care colectăm, utilizăm și protejăm informațiile tale personale atunci când folosești site-ul sau serviciile noastre.
            </p>
            
            <h3 className="text-xl font-black uppercase text-brand-orange mb-4">Informații pe Care le Colectăm</h3>
            <p className="mb-8">
              Colectăm informații pe care ni le oferi direct, cum ar fi atunci când programezi un serviciu, ne contactezi sau te înscrii în programul nostru de membru. Acestea pot include numele tău, adresa, numărul de telefon și adresa de email.
            </p>

            <h3 className="text-xl font-black uppercase text-brand-orange mb-4">Cum Folosim Informațiile Tale</h3>
            <p className="mb-8">
              Folosim informațiile tale pentru a oferi și îmbunătăți serviciile noastre, pentru a comunica cu tine despre programări și pentru a-ți trimite actualizări importante sau oferte promoționale legate de nevoile de întreținere ale casei tale.
            </p>

            <h3 className="text-xl font-black uppercase text-brand-orange mb-4">Securitate</h3>
            <p className="mb-8">
              Luăm măsuri rezonabile pentru a proteja informațiile tale personale de accesul, utilizarea sau dezvăluirea neautorizată. Cu toate acestea, nicio metodă de transmitere prin internet sau stocare electronică nu este 100% sigură.
            </p>

            <p className="mt-12 text-sm text-gray-400">
              Dacă ai întrebări despre Politica noastră de Confidențialitate, te rugăm să ne contactezi la service@bardi.com.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
