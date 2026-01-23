
import React, { useState } from 'react';
import { X, Star, CheckCircle2 } from 'lucide-react';
import { Testimonial } from '../types';

interface ReviewFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (review: Omit<Testimonial, 'id' | 'status' | 'date' | 'avatar'>) => void;
}

const ReviewFormModal: React.FC<ReviewFormModalProps> = ({ isOpen, onClose, onSubmit }) => {
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [text, setText] = useState('');
  const [rating, setRating] = useState(5);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ name, role, text, rating });
    setSubmitted(true);
    
    // Reset do form para o próximo uso
    setTimeout(() => {
      setName('');
      setRole('');
      setText('');
      setRating(5);
    }, 500);
  };

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={handleClose}></div>
      
      <div className="relative bg-white w-full max-w-lg rounded-[2.5rem] overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300">
        <button onClick={handleClose} className="absolute top-6 right-6 text-gray-400 hover:text-gray-900 transition-colors z-10">
          <X size={24} />
        </button>

        {!submitted ? (
          <div className="p-10 md:p-12 space-y-8">
            <div className="text-center">
              <h3 className="text-3xl font-serif text-gray-900 italic mb-2">Sua Opinião é Valiosa</h3>
              <p className="text-gray-500 text-sm">Conte-nos como foi sua experiência na Lumina Estética.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex justify-center space-x-2 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className={`transition-all hover:scale-125 ${rating >= star ? 'text-yellow-400' : 'text-gray-200'}`}
                  >
                    <Star size={36} fill={rating >= star ? "currentColor" : "none"} />
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1.5 ml-1">Seu Nome</label>
                  <input 
                    type="text" required value={name} onChange={(e) => setName(e.target.value)}
                    className="w-full bg-pastel-pink/30 border border-transparent focus:border-dry-rose focus:bg-white px-4 py-3 rounded-xl outline-none text-sm transition-all"
                    placeholder="Ex: Maria Silva"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1.5 ml-1">Sua Profissão</label>
                  <input 
                    type="text" value={role} onChange={(e) => setRole(e.target.value)}
                    className="w-full bg-pastel-pink/30 border border-transparent focus:border-dry-rose focus:bg-white px-4 py-3 rounded-xl outline-none text-sm transition-all"
                    placeholder="Ex: Arquiteta"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1.5 ml-1">Seu Depoimento</label>
                <textarea 
                  required value={text} onChange={(e) => setText(e.target.value)}
                  className="w-full bg-pastel-pink/30 border border-transparent focus:border-dry-rose focus:bg-white px-4 py-3 rounded-xl outline-none text-sm transition-all min-h-[140px] resize-none"
                  placeholder="Descreva sua experiência detalhadamente..."
                />
              </div>

              <button type="submit" className="w-full bg-gray-900 text-white py-5 rounded-2xl font-bold shadow-xl hover:bg-black transition-all transform active:scale-95">
                Publicar Agora
              </button>
            </form>
          </div>
        ) : (
          <div className="p-14 text-center space-y-8 bg-white">
            <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto animate-bounce">
              <CheckCircle2 size={40} />
            </div>
            <div>
              <h3 className="text-3xl font-serif text-gray-900 mb-4 italic">Publicado!</h3>
              <p className="text-gray-600">Obrigado por compartilhar seu brilho com a Lumina. Seu depoimento já está visível para todas as nossas clientes.</p>
            </div>
            <button onClick={handleClose} className="w-full py-4 bg-gray-900 text-white rounded-2xl font-bold shadow-lg">
              Concluído
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReviewFormModal;
