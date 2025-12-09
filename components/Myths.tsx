import React, { useState } from 'react';
import { ChevronDown, ChevronUp, AlertCircle, CheckCircle2 } from 'lucide-react';

export const Myths: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const items = [
    {
      myth: "Cuidados paliativos são apenas para quem está morrendo.",
      truth: "Falso. Eles devem começar ao diagnóstico de qualquer doença grave. Quanto mais cedo, melhor a qualidade de vida durante o tratamento."
    },
    {
      myth: "Aceitar cuidados paliativos significa 'desistir'.",
      truth: "Falso. Significa escolher ser cuidado de forma ativa e intensa, focando no conforto quando a cura da doença não é mais possível."
    },
    {
      myth: "A morfina antecipa a morte.",
      truth: "Falso. Quando bem indicada e titulada por especialistas, a morfina alivia a dor e a falta de ar, permitindo que o paciente descanse e interaja melhor."
    },
    {
      myth: "É só para pacientes com câncer.",
      truth: "Falso. Beneficia pacientes com insuficiência cardíaca, renal, demências, doenças pulmonares e neurológicas graves."
    }
  ];

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="mitos" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-serif font-bold text-slate-900 mb-4">
            Mitos & Verdades
          </h2>
          <p className="text-slate-600">
            A desinformação gera medo. Vamos esclarecer o que são realmente os cuidados paliativos.
          </p>
        </div>

        <div className="space-y-4">
          {items.map((item, idx) => (
            <div 
              key={idx} 
              className={`border rounded-2xl transition-all duration-300 overflow-hidden ${
                openIndex === idx ? 'bg-brand-50 border-brand-200 shadow-md' : 'bg-white border-slate-200'
              }`}
            >
              <button 
                onClick={() => toggle(idx)}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
              >
                <div className="flex items-center gap-3">
                  <AlertCircle className={`flex-shrink-0 ${openIndex === idx ? 'text-brand-600' : 'text-slate-400'}`} size={24} />
                  <span className={`font-semibold text-lg ${openIndex === idx ? 'text-brand-900' : 'text-slate-700'}`}>
                    "{item.myth}"
                  </span>
                </div>
                {openIndex === idx ? <ChevronUp className="text-brand-600" /> : <ChevronDown className="text-slate-400" />}
              </button>
              
              <div 
                className={`transition-all duration-300 ease-in-out ${
                  openIndex === idx ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-6 pb-6 pt-0 ml-9">
                  <div className="flex items-start gap-2 text-slate-700">
                    <CheckCircle2 className="text-green-600 flex-shrink-0 mt-1" size={18} />
                    <p>{item.truth}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};