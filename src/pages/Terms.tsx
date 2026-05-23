import React from "react";
import { motion } from "motion/react";
import { FileText } from "lucide-react";

export default function Terms() {
  return (
    <div className="bg-white min-h-screen">
      <section className="bg-brand-blue pt-40 pb-24 relative overflow-hidden text-center">
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-20 h-20 bg-brand-orange rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-xl"
          >
            <FileText className="text-white" size={40} />
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl font-black text-white leading-tight tracking-tighter mb-4 uppercase italic"
          >
            Termeni de <span className="text-brand-orange">Serviciu.</span>
          </motion.h1>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-sm">Ultima actualizare: Mai 2026</p>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-6 lg:px-12 max-w-4xl">
          <div className="prose prose-lg max-w-none text-gray-500 font-medium">
            <h2 className="text-3xl font-black italic uppercase text-brand-blue mb-6">Acord privind Termenii</h2>
            <p className="mb-8">
              Prin accesarea sau utilizarea Bardi Services, ești de acord să respecți acești Termeni de Serviciu. Dacă nu ești de acord cu orice parte a acestor termeni, nu poți utiliza serviciile noastre.
            </p>
            
            <h3 className="text-xl font-black uppercase text-brand-orange mb-4">Excelența Serviciului</h3>
            <p className="mb-8">
              Deși tindem spre perfecțiune, toate serviciile depind de disponibilitate și de evaluarea noastră profesională a locului lucrării. Ne rezervăm dreptul de a refuza serviciul din orice motiv care ar putea compromite siguranța tehnicienilor noștri sau integritatea muncii noastre.
            </p>

            <h3 className="text-xl font-black uppercase text-brand-orange mb-4">Prețuri și Plată</h3>
            <p className="mb-8">
              Oferim prețuri clare pentru toate serviciile standard. Pot apărea costuri suplimentare dacă se descoperă complicații neprevăzute în timpul execuției lucrării. Plata se face la finalizarea serviciului, cu excepția cazului în care s-au făcut aranjamente prealabile de finanțare.
            </p>

            <h3 className="text-xl font-black uppercase text-brand-orange mb-4">Răspundere</h3>
            <p className="mb-8">
              Bardi Services este complet licențiată și asigurată. Răspunderea noastră este limitată la repararea oricărei daune cauzate direct de neglijența profesională a tehnicienilor noștri în timpul execuției serviciilor contractate.
            </p>

            <p className="mt-12 text-sm text-gray-400">
              Pentru orice întrebări referitoare la acești termeni, te rugăm să ne contactezi la (404) 555-0123.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
