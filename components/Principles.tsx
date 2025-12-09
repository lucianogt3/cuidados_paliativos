import React from 'react';
import { User, Activity, MessageCircle, HandHeart } from 'lucide-react';

export const Principles: React.FC = () => {
  const principles = [
    {
      icon: <User className="w-6 h-6" />,
      title: "Centralidade na Pessoa",
      desc: "O paciente é o sujeito do cuidado, não o diagnóstico. Suas preferências definem o caminho."
    },
    {
      icon: <Activity className="w-6 h-6" />,
      title: "Alívio do Sofrimento",
      desc: "Manejo rigoroso de dor e outros sintomas com as melhores evidências científicas disponíveis."
    },
    {
      icon: <MessageCircle className="w-6 h-6" />,
      title: "Comunicação Clara",
      desc: "A verdade dita com compaixão fortalece o vínculo e permite decisões conscientes."
    },
    {
      icon: <HandHeart className="w-6 h-6" />,
      title: "Suporte à Família",
      desc: "Acolher quem ama é parte do tratamento. Oferecemos suporte antes e durante o luto."
    }
  ];

  return (
    <section id="principios" className="py-20 bg-slate-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <span className="text-brand-400 font-bold tracking-wider uppercase text-sm">Nossa Filosofia</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold mt-2">Princípios que guiam nossa prática</h2>
          </div>
          <div className="w-full md:w-auto">
             <div className="h-1 w-24 bg-brand-500 rounded-full"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {principles.map((item, index) => (
            <div key={index} className="bg-white/10 backdrop-blur-sm border border-white/10 p-6 rounded-2xl hover:bg-white/20 transition-all duration-300">
              <div className="w-12 h-12 bg-brand-500/20 text-brand-300 rounded-lg flex items-center justify-center mb-4 border border-brand-500/30">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-xl md:text-2xl font-serif italic text-brand-200">
            "Adicionar vida aos dias, não apenas dias à vida."
          </p>
        </div>
      </div>
    </section>
  );
};