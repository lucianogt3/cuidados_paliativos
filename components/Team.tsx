import React, { useState } from 'react';
import { Stethoscope, Pill, Brain, HeartHandshake, Utensils, Activity, Users, Smile, Heart, Sparkles } from 'lucide-react';

export const Team: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('Todos');

  const categories = ['Todos', 'Clínico', 'Enfermagem', 'Multiprofissional'];

  const team = [
    { name: "Médicos Paliativistas", role: "Avaliação clínica, controle de sintomas e conduta terapêutica.", icon: <Stethoscope />, category: 'Clínico', color: "bg-blue-50 text-blue-600" },
    { name: "Equipe de Enfermagem", role: "Cuidado contínuo 24h, conforto, higiene e procedimentos.", icon: <Activity />, category: 'Enfermagem', color: "bg-emerald-50 text-emerald-600" },
    { name: "Psicologia", role: "Suporte emocional para paciente e familiares e manejo do luto.", icon: <Brain />, category: 'Multiprofissional', color: "bg-purple-50 text-purple-600" },
    { name: "Serviço Social", role: "Garantia de direitos, suporte social e articulação da rede.", icon: <Users />, category: 'Multiprofissional', color: "bg-orange-50 text-orange-600" },
    { name: "Fisioterapia", role: "Reabilitação funcional, mobilidade e conforto respiratório.", icon: <HeartHandshake />, category: 'Multiprofissional', color: "bg-cyan-50 text-cyan-600" },
    { name: "Nutrição", role: "Adequação alimentar focada no prazer e conforto (Comfort Food).", icon: <Utensils />, category: 'Multiprofissional', color: "bg-rose-50 text-rose-600" },
    { name: "Capelania", role: "Acolhimento espiritual, escuta e sentido de vida.", icon: <Heart />, category: 'Multiprofissional', color: "bg-yellow-50 text-yellow-600" },
    { name: "Farmácia Clínica", role: "Segurança, conciliação e ajuste de medicamentos.", icon: <Pill />, category: 'Clínico', color: "bg-indigo-50 text-indigo-600" },
    { name: "Fonoaudiologia", role: "Comunicação segura e avaliação da deglutição.", icon: <Smile />, category: 'Multiprofissional', color: "bg-pink-50 text-pink-600" },
  ];

  const filteredTeam = activeCategory === 'Todos' 
    ? team 
    : team.filter(member => member.category === activeCategory);

  return (
    <section id="equipe" className="py-24 bg-white relative">
       {/* Decorative Background */}
       <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-30 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-2 bg-brand-50 rounded-full mb-4">
            <Sparkles size={20} className="text-brand-500" />
          </div>
          <h2 className="text-3xl lg:text-5xl font-serif font-bold text-slate-900 mb-6">
            Nossa Equipe
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Uma abordagem integrada onde diferentes saberes se unem para oferecer um plano terapêutico completo e humanizado.
          </p>
        </div>

        {/* Categories / Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-500 ${
                activeCategory === cat
                  ? 'bg-brand-600 text-white shadow-lg shadow-brand-600/20'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-brand-50 hover:text-brand-700 hover:border-brand-200 shadow-sm'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTeam.map((member, idx) => (
            <div 
              key={`${member.name}-${idx}`} 
              className="group bg-white p-8 rounded-2xl shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-300 border border-slate-100 hover:border-brand-200 flex flex-col items-center text-center animate-fade-in-up"
            >
              <div className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-6 ${member.color} shadow-inner group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300`}>
                {React.cloneElement(member.icon as React.ReactElement<any>, { size: 36, strokeWidth: 1.5 })}
              </div>
              
              <div className="inline-block px-3 py-1 bg-slate-100 text-slate-500 text-xs font-bold uppercase tracking-wider rounded-full mb-3">
                {member.category}
              </div>
              
              <h3 className="font-bold text-slate-900 text-xl mb-3 group-hover:text-brand-700 transition-colors">
                {member.name}
              </h3>
              <p className="text-slate-600 leading-relaxed text-sm">
                {member.role}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};