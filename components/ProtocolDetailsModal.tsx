
import React from 'react';
import { X, Check, Sparkles, Zap, Droplets, Clock } from 'lucide-react';

interface ProtocolDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBook: () => void;
}

const ProtocolDetailsModal: React.FC<ProtocolDetailsModalProps> = ({ isOpen, onClose, onBook }) => {
  if (!isOpen) return null;

  const steps = [
    {
      icon: <Sparkles className="text-dry-rose" size={24} />,
      title: "Peeling de Diamante",
      desc: "Microesfoliação controlada que remove células mortas e prepara a pele para absorção de ativos."
    },
    {
      icon: <Zap className="text-dry-rose" size={24} />,
      title: "Laser de Baixa Intensidade",
      desc: "Bioestimulação que acalma a pele, reduz vermelhidão e estimula o colágeno natural."
    },
    {
      icon: <Droplets className="text-dry-rose" size={24} />,
      title: "Infusão de Ativos Premium",
      desc: "Aplicação de séruns concentrados com Vitamina C estabilizada e Ácido Hialurônico."
    }
  ];

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-md" onClick={onClose}></div>
      
      <div className="relative bg-white w-full max-w-4xl rounded-[3rem] overflow-hidden shadow-2xl flex flex-col md:flex-row animate-in fade-in zoom-in duration-300">
        
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 z-20 bg-white/80 backdrop-blur-sm p-2 rounded-full text-gray-500 hover:text-gray-900 transition-colors shadow-sm"
        >
          <X size={20} />
        </button>

        {/* Imagem de Destaque */}
        <div className="w-full md:w-2/5 h-64 md:h-auto relative">
          <img 
            src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=800" 
            alt="Protocolo Glow Detalhes" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dry-rose/40 to-transparent"></div>
          <div className="absolute bottom-8 left-8 text-white">
            <div className="flex items-center space-x-2 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full w-fit mb-2">
              <Clock size={14} />
              <span className="text-xs font-bold uppercase tracking-widest">60 Minutos</span>
            </div>
            <h4 className="text-2xl font-serif italic">Brilho Instantâneo</h4>
          </div>
        </div>

        {/* Conteúdo */}
        <div className="flex-1 p-8 md:p-12 space-y-8">
          <div>
            <h2 className="text-sm font-bold text-dry-rose uppercase tracking-[0.3em] mb-2">Tratamento Exclusivo</h2>
            <h3 className="text-3xl md:text-4xl font-serif text-gray-900">Protocolo Lumina Glow</h3>
          </div>

          <div className="space-y-6">
            {steps.map((step, i) => (
              <div key={i} className="flex items-start space-x-4 group">
                <div className="bg-pastel-pink p-3 rounded-2xl group-hover:scale-110 transition-transform">
                  {step.icon}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{step.title}</h4>
                  <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-6 border-t border-gray-100">
            <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">Principais Benefícios:</h4>
            <div className="grid grid-cols-2 gap-3">
              {['Redução de Poros', 'Textura de Seda', 'Hidratação Profunda', 'Ação Anti-fadiga'].map((b, i) => (
                <div key={i} className="flex items-center space-x-2 text-sm text-gray-700">
                  <Check size={14} className="text-green-500" />
                  <span>{b}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4">
            <button 
              onClick={() => { onClose(); onBook(); }}
              className="w-full bg-gray-900 text-white py-5 rounded-2xl font-bold text-lg shadow-xl hover:bg-black transition-all flex items-center justify-center space-x-3"
            >
              <span>Agendar este Protocolo</span>
              <Sparkles size={20} className="text-dry-rose" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProtocolDetailsModal;
