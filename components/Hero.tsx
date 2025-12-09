import React from 'react';
import { ArrowRight, Leaf, Shield, Users, HeartPulse } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-gradient-to-br from-slate-50 via-brand-50/30 to-white">
      
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-[500px] h-[500px] rounded-full bg-brand-100/30 blur-3xl opacity-60 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-[400px] h-[400px] rounded-full bg-accent-light blur-3xl opacity-60 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-12 items-center">
          
          <div className="space-y-8 animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white text-brand-700 text-xs font-bold tracking-widest uppercase border border-brand-100 shadow-sm">
              <HeartPulse size={14} className="text-brand-500 animate-pulse" />
              Humanização & Ciência
            </div>
            
            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-serif font-bold text-slate-900 leading-[1.15]">
              Cuidando com <span className="text-brand-600 relative inline-block">ciência<svg className="absolute w-full h-3 -bottom-1 left-0 text-brand-200 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none"><path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" /></svg></span>,<br />
              <span className="text-slate-800 italic">presença</span> e ternura.
            </h1>
            
            <p className="text-lg text-slate-600 max-w-xl leading-relaxed font-light">
              O Hospital Santa Mônica apresenta uma abordagem centrada na pessoa, 
              focada em aliviar o sofrimento e promover dignidade e qualidade de vida em todas as fases da jornada.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a 
                href="#conceito"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-brand-600 hover:bg-brand-700 rounded-full shadow-lg hover:shadow-brand-600/20 transition-all transform hover:-translate-y-1"
              >
                Entenda o Conceito
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
              <a 
                href="#equipe"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-brand-700 bg-white border border-brand-200 hover:bg-brand-50 rounded-full shadow-sm hover:shadow-md transition-all"
              >
                Conheça a Equipe
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t border-slate-200/60">
              <div className="flex items-center gap-3 text-slate-700 text-sm font-medium">
                <div className="p-2 bg-brand-50 rounded-lg text-brand-600"><Leaf size={18} /></div>
                <span>Alívio de Sintomas</span>
              </div>
              <div className="flex items-center gap-3 text-slate-700 text-sm font-medium">
                <div className="p-2 bg-brand-50 rounded-lg text-brand-600"><Shield size={18} /></div>
                <span>Cuidado Integral</span>
              </div>
              <div className="flex items-center gap-3 text-slate-700 text-sm font-medium">
                <div className="p-2 bg-brand-50 rounded-lg text-brand-600"><Users size={18} /></div>
                <span>Apoio Familiar</span>
              </div>
            </div>
          </div>

          <div className="relative lg:h-auto animate-fade-in-right hidden lg:block">
            <div className="relative z-10 rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white rotate-2 hover:rotate-0 transition-transform duration-700">
              <img 
                src="https://picsum.photos/800/800?grayscale" 
                alt="Mãos segurando as mãos de um paciente idoso com carinho" 
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-900/60 via-transparent to-transparent"></div>
              
              <div className="absolute bottom-8 left-8 right-8 text-white">
                 <div className="glass-card rounded-xl p-6 border border-white/30 text-slate-900 shadow-lg">
                    <p className="font-serif text-lg italic mb-3 leading-relaxed">"Os cuidados paliativos não abreviam a vida, mas alargam os seus dias."</p>
                    <p className="text-sm font-bold text-brand-700 uppercase tracking-wide">— Cicely Saunders</p>
                 </div>
              </div>
            </div>
            
            {/* Decorative blobs behind image */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-accent-light rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
          </div>

        </div>
      </div>
    </section>
  );
};