import React from 'react';
import { CheckCircle2, Heart } from 'lucide-react';

export const Nursing: React.FC = () => {
  return (
    <section id="enfermagem" className="py-24 bg-brand-50/50 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <div className="lg:w-1/2 relative order-2 lg:order-1">
             {/* Abstract blobs */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-white rounded-full blur-3xl opacity-60 -z-10"></div>
             
             <div className="relative rounded-[2rem] overflow-hidden shadow-2xl rotate-1 hover:rotate-0 transition-transform duration-700 border-8 border-white">
                <img 
                  src="https://picsum.photos/600/800?grayscale" 
                  alt="Enfermeira cuidando de paciente com carinho" 
                  className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-900/80 via-transparent to-transparent flex items-end p-8">
                  <div className="text-white w-full">
                    <div className="flex items-center gap-2 mb-2">
                       <Heart className="fill-current text-red-400" size={20} />
                       <span className="font-bold uppercase tracking-widest text-xs">Cuidado 24h</span>
                    </div>
                    <p className="font-serif text-2xl leading-tight">"A arte de cuidar quando a cura não é mais o foco principal."</p>
                  </div>
                </div>
             </div>
          </div>

          <div className="lg:w-1/2 order-1 lg:order-2">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-slate-900 mb-6">
              O Coração do <span className="text-brand-600">Cuidado</span>
            </h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              A equipe de enfermagem é o elo constante entre o paciente, a família e a equipe médica. 
              Por estar presente em tempo integral, somos nós que percebemos as mudanças sutis, acolhemos os medos na madrugada 
              e garantimos o conforto físico imediato.
            </p>

            <div className="space-y-4">
              {[
                "Monitorização rigorosa e alívio de sintomas",
                "Cuidados com higiene, pele e conforto físico",
                "Escuta ativa e comunicação terapêutica",
                "Educação da família para o cuidado domiciliar",
                "Advocacia pelos desejos do paciente"
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm border border-slate-100 hover:border-brand-200 transition-colors group">
                  <div className="bg-brand-50 p-1 rounded-full group-hover:bg-brand-100 transition-colors">
                    <CheckCircle2 className="text-brand-600 flex-shrink-0" size={20} />
                  </div>
                  <span className="text-slate-700 font-medium">{item}</span>
                </div>
              ))}
            </div>
            
            <div className="mt-10">
               <a href="#contato" className="text-brand-700 font-bold border-b-2 border-brand-200 hover:border-brand-600 transition-all pb-1 inline-flex items-center gap-2">
                 Fale com nossa equipe de enfermagem
               </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};