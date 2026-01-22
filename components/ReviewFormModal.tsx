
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
  };

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>
      
      <div className="relative bg-white w-full max-w-lg rounded-[2.5rem] overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300">
        <button onClick={onClose} className="absolute top-6 right-6 text-gray-400 hover:text-gray-900 transition-colors">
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
                    className={`transition-all ${rating >= star ? 'text-gold scale-110' : 'text-gray-200'}`}
                  >
                    <Star size={32} fill={rating >= star ? "currentColor" : "none"} />
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1.5 ml-1">Nome</label>
                  <input 
                    type="text" required value={name} onChange={(e) => setName(e.target.value)}
                    className="w-full bg-pastel-pink/30 border border-transparent focus:border-dry-rose focus:bg-white px-4 py-3 rounded-xl outline-none text-sm transition-all"
                    placeholder="Ex: Maria Silva"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1.5 ml-1">Profissão (Opcional)</label>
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
                  className="w-full bg-pastel-pink/30 border border-transparent focus:border-dry-rose focus:bg-white px-4 py-3 rounded-xl outline-none text-sm transition-all min-h-[120px] resize-none"
                  placeholder="Descreva sua experiência..."
                />
              </div>

              <button type="submit" className="w-full bg-gray-900 text-white py-4 rounded-xl font-bold shadow-lg hover:bg-black transition-all">
                Enviar Avaliação
              </button>
            </form>
          </div>
        ) : (
          <div className="p-14 text-center space-y-8">
            <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto animate-bounce">
              <CheckCircle2 size={40} />
            </div>
            <div>
              <h3 className="text-3xl font-serif text-gray-900 mb-4 italic">Obrigado!</h3>
              <p className="text-gray-600">Seu depoimento foi enviado para nossa equipe e será publicado em breve após a moderação.</p>
            </div>
            <button onClick={onClose} className="w-full py-4 bg-gray-900 text-white rounded-xl font-bold">Fechar</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReviewFormModal;
