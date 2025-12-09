import React from 'react';
import { MessageSquare, Users, Home, Heart } from 'lucide-react';

export const Family: React.FC = () => {
  return (
    <section id="familia" className="py-20 bg-brand-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl lg:text-4xl font-serif font-bold text-slate-900 mb-4">
            Apoiando a Família
          </h2>
          <p className="text-lg text-slate-600">
            A doença de um ente querido afeta a todos. Nossa unidade de cuidado inclui a família, 
            oferecendo suporte, informação e acolhimento.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          <div className="bg-white p-8 rounded-2xl shadow-sm border-t-4 border-brand-400 hover:-translate-y-2 transition-transform duration-300">
            <div className="bg-brand-50 w-12 h-12 rounded-full flex items-center justify-center mb-6">
              <Users className="text-brand-600" size={24} />
            </div>
            <h3 className="font-bold text-lg mb-3">Conferências Familiares</h3>
            <p className="text-slate-600 text-sm">
              Reuniões periódicas para alinhar expectativas, tirar dúvidas e planejar o cuidado de forma conjunta.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border-t-4 border-brand-400 hover:-translate-y-2 transition-transform duration-300">
            <div className="bg-brand-50 w-12 h-12 rounded-full flex items-center justify-center mb-6">
              <MessageSquare className="text-brand-600" size={24} />
            </div>
            <h3 className="font-bold text-lg mb-3">Comunicação Aberta</h3>
            <p className="text-slate-600 text-sm">
              Informações honestas e sensíveis. Ajudamos a família a entender o que esperar em cada etapa.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border-t-4 border-brand-400 hover:-translate-y-2 transition-transform duration-300">
            <div className="bg-brand-50 w-12 h-12 rounded-full flex items-center justify-center mb-6">
              <Home className="text-brand-600" size={24} />
            </div>
            <h3 className="font-bold text-lg mb-3">Treinamento Prático</h3>
            <p className="text-slate-600 text-sm">
              Ensinamos como cuidar em casa com segurança: higiene, alimentação e medicações.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border-t-4 border-brand-400 hover:-translate-y-2 transition-transform duration-300">
            <div className="bg-brand-50 w-12 h-12 rounded-full flex items-center justify-center mb-6">
              <Heart className="text-brand-600" size={24} />
            </div>
            <h3 className="font-bold text-lg mb-3">Apoio no Luto</h3>
            <p className="text-slate-600 text-sm">
              O cuidado não termina com a partida. Oferecemos suporte para o processo de luto saudável.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};