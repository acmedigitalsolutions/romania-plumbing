import React from "react";
import { motion } from "motion/react";
import { Accessibility as AccessIcon } from "lucide-react";

export default function Accessibility() {
  return (
    <div className="bg-white min-h-screen">
      <section className="bg-brand-blue pt-40 pb-24 relative overflow-hidden text-center">
        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-20 h-20 bg-brand-orange rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-xl"
          >
            <AccessIcon className="text-white" size={40} />
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl font-black text-white leading-tight tracking-tighter mb-4 uppercase italic"
          >
            Declarație de <span className="text-brand-orange">Accesibilitate.</span>
          </motion.h1>
          <p className="text-gray-400 font-bold uppercase tracking-widest text-sm">Angajamentul Nostru pentru Incluziune</p>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-6 lg:px-12 max-w-4xl">
          <div className="prose prose-lg max-w-none text-gray-500 font-medium">
            <h2 className="text-3xl font-black italic uppercase text-brand-blue mb-6">Experiență Digitală Incluzivă</h2>
            <p className="mb-8">
              Bardi Services se angajează să asigure accesibilitatea digitală pentru persoanele cu dizabilități. Îmbunătățim continuu experiența utilizatorului pentru toată lumea și aplicăm standardele de accesibilitate relevante.
            </p>
            
            <h3 className="text-xl font-black uppercase text-brand-orange mb-4">Starea de Conformitate</h3>
            <p className="mb-8">
              Ghidul de Accesibilitate pentru Conținut Web (WCAG) definește cerințele pentru designeri și dezvoltatori pentru a îmbunătăți accesibilitatea pentru persoanele cu dizabilități. Definește trei niveluri de conformitate: Nivel A, Nivel AA și Nivel AAA. Bardi Services este parțial conform cu WCAG 2.1 nivel AA.
            </p>

            <h3 className="text-xl font-black uppercase text-brand-orange mb-4">Feedback</h3>
            <p className="mb-8">
              Salutăm feedback-ul tău despre accesibilitatea Bardi Services. Te rugăm să ne anunți dacă întâmpini bariere de accesibilitate pe site-ul nostru:
            </p>
            <ul className="list-disc pl-6 mb-8">
              <li>Telefon: (404) 555-0123</li>
              <li>Email: service@bardi.com</li>
              <li>Adresă poștală: 123 Service Avenue, Atlanta, GA 30301</li>
            </ul>

            <h3 className="text-xl font-black uppercase text-brand-orange mb-4">Tehnologie</h3>
            <p className="mb-8">
              Accesibilitatea Bardi Services se bazează pe următoarele tehnologii pentru a funcționa cu combinația particulară de browser web și orice tehnologii de asistență sau plugin-uri instalate pe computerul tău:
            </p>
            <ul className="list-disc pl-6 mb-8">
              <li>HTML</li>
              <li>WAI-ARIA</li>
              <li>CSS</li>
              <li>JavaScript</li>
            </ul>

            <p className="mt-12 text-sm text-gray-400">
              Ne propunem să răspundem la feedback-ul de accesibilitate în termen de 5 zile lucrătoare.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
