import React from 'react';
import { Phone, Mail, MapPin, HeartHandshake, Instagram, Facebook, Linkedin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer id="contato" className="bg-slate-900 text-slate-300 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-white mb-4">
              <HeartHandshake size={32} className="text-brand-500" />
              <span className="text-2xl font-serif font-bold">Santa Mônica</span>
            </div>
            <p className="text-sm leading-relaxed max-w-xs opacity-80">
              Referência em cuidados humanos, aliando excelência técnica à compaixão. Cuidando da vida em todas as suas fases.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="hover:text-white transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-white transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-white transition-colors"><Linkedin size={20} /></a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Navegação</h3>
            <ul className="space-y-3 text-sm">
              <li><a href="#conceito" className="hover:text-brand-400 transition-colors">O que são Cuidados Paliativos</a></li>
              <li><a href="#equipe" className="hover:text-brand-400 transition-colors">Nossa Equipe</a></li>
              <li><a href="#mitos" className="hover:text-brand-400 transition-colors">Mitos e Verdades</a></li>
              <li><a href="#" className="hover:text-brand-400 transition-colors">Política de Privacidade</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Contato</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-3">
                <Phone className="text-brand-500" size={18} />
                <span>(62) 3282-8000</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="text-brand-500 mt-0.5" size={18} />
                <span> R. em 1, S/N, <br/>Aparecida de Goiânia, GO</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-slate-800 pt-8 text-center text-xs opacity-60">
          <p>&copy; {new Date().getFullYear()} Hospital Santa Mônica. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};