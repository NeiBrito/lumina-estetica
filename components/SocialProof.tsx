
import React, { useState, useEffect } from 'react';
import { Star, Quote, Shield, Check, Trash2, PlusCircle, Lock, Unlock } from 'lucide-react';
import { Testimonial } from '../types';
import ReviewFormModal from './ReviewFormModal';

const DEFAULT_TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: "Camila Fernandes",
    text: "Minha pele mudou completamente após o protocolo facial. O atendimento é impecável e me sinto em casa todas as vezes que venho.",
    role: "Empresária",
    avatar: "https://i.pravatar.cc/150?u=camila",
    rating: 5,
    status: 'approved',
    date: new Date().toISOString()
  },
  {
    id: 't2',
    name: "Juliana Santos",
    text: "A drenagem linfática aqui é a melhor que já fiz. Além do resultado estético, o relaxamento é absurdo. Recomendo para todas as amigas!",
    role: "Advogada",
    avatar: "https://i.pravatar.cc/150?u=juliana",
    rating: 5,
    status: 'approved',
    date: new Date().toISOString()
  },
  {
    id: 't3',
    name: "Mariana Costa",
    text: "O Botox ficou super natural, exatamente como eu queria. A doutora explicou cada passo e me deixou muito segura. Amei o resultado!",
    role: "Arquiteta",
    avatar: "https://i.pravatar.cc/150?u=mariana",
    rating: 5,
    status: 'approved',
    date: new Date().toISOString()
  }
];

const SocialProof: React.FC = () => {
  const [reviews, setReviews] = useState<Testimonial[]>([]);
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('lumina_reviews');
    if (saved) {
      setReviews(JSON.parse(saved));
    } else {
      setReviews(DEFAULT_TESTIMONIALS);
      localStorage.setItem('lumina_reviews', JSON.stringify(DEFAULT_TESTIMONIALS));
    }
  }, []);

  const saveReviews = (newReviews: Testimonial[]) => {
    setReviews(newReviews);
    localStorage.setItem('lumina_reviews', JSON.stringify(newReviews));
  };

  const handleAddReview = (data: Omit<Testimonial, 'id' | 'status' | 'date' | 'avatar'>) => {
    const newReview: Testimonial = {
      ...data,
      id: Date.now().toString(),
      status: 'pending',
      date: new Date().toISOString(),
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(data.name)}&background=D4A5A5&color=fff`
    };
    saveReviews([newReview, ...reviews]);
  };

  const handleApprove = (id: string) => {
    const updated = reviews.map(r => r.id === id ? { ...r, status: 'approved' as const } : r);
    saveReviews(updated);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Tem certeza que deseja deletar este depoimento?')) {
      const updated = reviews.filter(r => r.id !== id);
      saveReviews(updated);
    }
  };

  const visibleReviews = isAdminMode 
    ? reviews 
    : reviews.filter(r => r.status === 'approved');

  const galleryImages = [
    { url: "https://images.unsplash.com/photo-1552693673-1bf958298935?auto=format&fit=crop&q=80&w=600", alt: "Pele radiante", tilt: "-rotate-3" },
    { url: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=600", alt: "Harmonia facial", tilt: "rotate-3 translate-y-8" },
    { url: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=600", alt: "Procedimento", tilt: "-rotate-3" },
    { url: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?auto=format&fit=crop&q=80&w=600", alt: "Rejuvenescimento", tilt: "rotate-3 translate-y-8" }
  ];

  return (
    <section id="depoimentos" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="text-left">
            <h2 className="text-sm font-bold text-dry-rose uppercase tracking-[0.3em] mb-4">Experiência Real</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-gray-900 italic">O que nossas clientes dizem</h3>
          </div>
          
          <div className="flex space-x-4">
            <button 
              onClick={() => setIsModalOpen(true)}
              className="flex items-center space-x-2 bg-pastel-pink text-dry-rose px-6 py-3 rounded-full font-bold text-sm hover:bg-dry-rose hover:text-white transition-all shadow-sm"
            >
              <PlusCircle size={18} />
              <span>Deixar meu Depoimento</span>
            </button>
            
            <button 
              onClick={() => {
                const pass = isAdminMode ? true : prompt('Digite a senha do administrador:');
                if (pass === 'admin' || isAdminMode) setIsAdminMode(!isAdminMode);
              }}
              className={`p-3 rounded-full transition-all ${isAdminMode ? 'bg-dry-rose text-white' : 'bg-gray-100 text-gray-400'}`}
              title="Área do Administrador"
            >
              {isAdminMode ? <Unlock size={20} /> : <Lock size={20} />}
            </button>
          </div>
        </div>

        {isAdminMode && (
          <div className="mb-8 p-4 bg-dry-rose/10 rounded-2xl border border-dry-rose/20 flex items-center justify-center space-x-3 text-dry-rose text-xs font-bold uppercase tracking-widest">
            <Shield size={16} />
            <span>Painel de Moderação Ativo</span>
          </div>
        )}

        <div className="grid md:grid-cols-3 gap-8">
          {visibleReviews.map((t) => (
            <div 
              key={t.id} 
              className={`relative p-10 rounded-[2.5rem] space-y-6 transition-all duration-500 group shadow-sm hover:shadow-xl ${
                t.status === 'pending' ? 'bg-gray-50 border-2 border-dashed border-gray-200' : 'bg-nude'
              }`}
            >
              {t.status === 'pending' && (
                <div className="absolute top-4 right-4 bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                  Pendente
                </div>
              )}
              
              <div className="absolute -top-4 -left-4 bg-dry-rose text-white p-3 rounded-2xl shadow-lg">
                <Quote size={20} />
              </div>
              
              <div className="flex text-gold">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill={i < t.rating ? "currentColor" : "none"} />
                ))}
              </div>

              <p className="text-gray-700 leading-relaxed italic">
                "{t.text}"
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-white/40">
                <div className="flex items-center space-x-4">
                  <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full border-2 border-white shadow-md bg-white" />
                  <div>
                    <h4 className="font-bold text-gray-900">{t.name}</h4>
                    <p className="text-xs text-gray-500 uppercase tracking-widest">{t.role || 'Cliente'}</p>
                  </div>
                </div>

                {isAdminMode && (
                  <div className="flex space-x-2">
                    {t.status === 'pending' && (
                      <button 
                        onClick={() => handleApprove(t.id)}
                        className="bg-green-500 text-white p-2 rounded-lg hover:bg-green-600 transition-colors"
                        title="Aprovar Depoimento"
                      >
                        <Check size={16} />
                      </button>
                    )}
                    <button 
                      onClick={() => handleDelete(t.id)}
                      className="bg-red-500 text-white p-2 rounded-lg hover:bg-red-600 transition-colors"
                      title="Excluir Depoimento"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
          
          {visibleReviews.length === 0 && (
            <div className="col-span-full py-20 text-center text-gray-400 font-serif italic">
              Ainda não há depoimentos aprovados.
            </div>
          )}
        </div>

        {/* Galeria */}
        <div className="mt-32 text-center">
          <div className="inline-block px-8 py-3 bg-dry-rose/5 rounded-full mb-12">
            <p className="text-dry-rose font-bold text-sm uppercase tracking-widest">Transformações que Inspiram</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 pb-12">
            {galleryImages.map((img, i) => (
              <div key={i} className={`aspect-square rounded-[2rem] overflow-hidden shadow-2xl transform transition-all duration-700 hover:scale-105 hover:rotate-0 hover:z-10 bg-gray-100 ${img.tilt}`}>
                <img src={img.url} alt={img.alt} className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <ReviewFormModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSubmit={handleAddReview}
      />
    </section>
  );
};

export default SocialProof;
