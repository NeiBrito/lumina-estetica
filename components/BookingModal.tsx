
import React, { useState } from 'react';
import { X, CheckCircle2 } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: 'Limpeza de Pele'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Configuração do WhatsApp
    const adminNumber = '5571992996251';
    const message = encodeURIComponent(
      `Olá! Meu nome é ${formData.name}.\n` +
      `Gostaria de agendar uma avaliação para: ${formData.service}.\n` +
      `Meu contato: ${formData.phone}`
    );
    
    // Abre o WhatsApp em nova aba
    window.open(`https://wa.me/${adminNumber}?text=${message}`, '_blank');
    
    setStep('success');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>
      
      <div className="relative bg-white w-full max-w-lg rounded-[2.5rem] overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300">
        
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-gray-400 hover:text-gray-900 transition-colors"
        >
          <X size={24} />
        </button>

        {step === 'form' ? (
          <div className="p-10 md:p-14 space-y-8">
            <div className="text-center">
              <h3 className="text-3xl font-serif text-gray-900 mb-2 italic">Sua Jornada Começa Aqui</h3>
              <p className="text-gray-500">Preencha os dados para iniciarmos seu atendimento via WhatsApp.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-1.5 ml-1">Nome Completo</label>
                <input 
                  type="text" 
                  required 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-pastel-pink/30 border border-transparent focus:border-dry-rose focus:bg-white px-5 py-4 rounded-2xl outline-none transition-all"
                  placeholder="Seu nome"
                />
              </div>
              
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-1.5 ml-1">WhatsApp de Contato</label>
                <input 
                  type="tel" 
                  required 
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full bg-pastel-pink/30 border border-transparent focus:border-dry-rose focus:bg-white px-5 py-4 rounded-2xl outline-none transition-all"
                  placeholder="(00) 00000-0000"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-1.5 ml-1">Serviço de Interesse</label>
                <select 
                  value={formData.service}
                  onChange={(e) => setFormData({...formData, service: e.target.value})}
                  className="w-full bg-pastel-pink/30 border border-transparent focus:border-dry-rose focus:bg-white px-5 py-4 rounded-2xl outline-none transition-all appearance-none"
                >
                  <option>Limpeza de Pele</option>
                  <option>Botox / Preenchimento</option>
                  <option>Drenagem Linfática</option>
                  <option>Protocolo Glow</option>
                  <option>Outros</option>
                </select>
              </div>

              <button 
                type="submit"
                className="w-full bg-gray-900 text-white py-5 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl hover:bg-black transition-all mt-4 flex items-center justify-center space-x-2"
              >
                <span>Enviar para WhatsApp</span>
              </button>
            </form>

            <p className="text-[10px] text-center text-gray-400 leading-relaxed">
              Ao clicar, você será redirecionado para o WhatsApp da nossa central de agendamentos.
            </p>
          </div>
        ) : (
          <div className="p-14 text-center space-y-8">
            <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto shadow-inner animate-bounce">
              <CheckCircle2 size={40} />
            </div>
            <div>
              <h3 className="text-3xl font-serif text-gray-900 mb-4 italic">Conversa Iniciada!</h3>
              <p className="text-gray-600 leading-relaxed">
                Verifique seu WhatsApp. Já enviamos os detalhes da sua solicitação para nossa equipe.
              </p>
            </div>
            <button 
              onClick={onClose}
              className="w-full py-4 bg-gray-900 text-white rounded-2xl font-bold"
            >
              Fechar
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

export default BookingModal;
