import React from 'react';
import { Target, Heart, Clock } from 'lucide-react';

export const Concept: React.FC = () => {
  return (
    <section id="conceito" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl lg:text-4xl font-serif font-bold text-slate-900 mb-6">
            O Verdadeiro Significado
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Muitos associam cuidados paliativos apenas ao fim da vida. No Hospital Santa Mônica, 
            entendemos como um <strong className="text-brand-700">cuidado ativo e integral</strong> para 
            qualquer pessoa enfrentando doenças que ameacem a continuidade da vida, 
            focando no que realmente importa: a pessoa.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="group relative bg-slate-50 rounded-2xl p-8 hover:bg-brand-50 transition-colors duration-300 border border-slate-100 hover:border-brand-200">
            <div className="w-14 h-14 bg-white rounded-xl shadow-sm flex items-center justify-center text-brand-600 mb-6 group-hover:scale-110 transition-transform duration-300">
              <Heart size={28} />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-brand-800">Qualidade de Vida</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Não se trata apenas de tratar a doença, mas de aliviar a dor, a falta de ar e o sofrimento psíquico, promovendo bem-estar em cada momento vivido.
            </p>
          </div>

          {/* Card 2 */}
          <div className="group relative bg-slate-50 rounded-2xl p-8 hover:bg-brand-50 transition-colors duration-300 border border-slate-100 hover:border-brand-200">
            <div className="w-14 h-14 bg-white rounded-xl shadow-sm flex items-center justify-center text-brand-600 mb-6 group-hover:scale-110 transition-transform duration-300">
              <Clock size={28} />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-brand-800">Início Precoce</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Podem e devem ser iniciados junto aos tratamentos curativos. Quanto mais cedo a equipe atua, melhor o controle dos sintomas e o suporte à família.
            </p>
          </div>

          {/* Card 3 */}
          <div className="group relative bg-slate-50 rounded-2xl p-8 hover:bg-brand-50 transition-colors duration-300 border border-slate-100 hover:border-brand-200">
            <div className="w-14 h-14 bg-white rounded-xl shadow-sm flex items-center justify-center text-brand-600 mb-6 group-hover:scale-110 transition-transform duration-300">
              <Target size={28} />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-3 group-hover:text-brand-800">Autonomia</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              Respeitamos a biografia do paciente. As decisões são compartilhadas, garantindo que os valores e desejos da pessoa sejam o guia do tratamento.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};