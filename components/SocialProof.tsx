
import React, { useState, useEffect } from 'react';
import { Star, Quote, Shield, Check, Trash2, PlusCircle, Lock, Unlock, X, ShieldAlert } from 'lucide-react';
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
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [loginError, setLoginError] = useState(false);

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
      status: 'approved',
      date: new Date().toISOString(),
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(data.name)}&background=D4A5A5&color=fff`
    };
    saveReviews([newReview, ...reviews]);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Tem certeza que deseja deletar este depoimento permanentemente?')) {
      const updated = reviews.filter(r => r.id !== id);
      saveReviews(updated);
    }
  };

  const handleAdminAuth = (e: React.FormEvent) => {
    e.preventDefault();
    // Senha atualizada conforme pedido do usuário
    if (adminPassword === '123456') {
      setIsAdminMode(true);
      setIsLoginModalOpen(false);
      setAdminPassword('');
      setLoginError(false);
    } else {
      setLoginError(true);
    }
  };

  const logoutAdmin = () => {
    setIsAdminMode(false);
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
        
        <div className="flex flex-col md:flex-row justify-between items-center mb-20 gap-8">
          <div className="text-center md:text-left">
            <h2 className="text-sm font-bold text-dry-rose uppercase tracking-[0.3em] mb-4">Experiência Real</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-gray-900 italic">O que nossas clientes dizem</h3>
          </div>
          
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setIsModalOpen(true)}
              className="flex items-center space-x-2 bg-dry-rose text-white px-8 py-4 rounded-full font-bold text-sm hover:scale-105 transition-all shadow-xl active:scale-95"
            >
              <PlusCircle size={20} />
              <span>Deixar meu Depoimento</span>
            </button>
            
            <button 
              onClick={() => isAdminMode ? logoutAdmin() : setIsLoginModalOpen(true)}
              className={`p-3 rounded-full transition-all border-2 ${isAdminMode ? 'bg-gray-900 border-gray-900 text-white animate-pulse' : 'bg-gray-50 border-gray-100 text-gray-300 hover:text-gray-400 hover:border-gray-200'}`}
              title={isAdminMode ? "Sair do Modo Admin" : "Acesso Administrativo"}
            >
              {isAdminMode ? <Unlock size={20} /> : <Lock size={20} />}
            </button>
          </div>
        </div>

        {isAdminMode && (
          <div className="mb-12 p-5 bg-gray-900 text-white rounded-[2rem] flex flex-col sm:flex-row items-center justify-between gap-4 shadow-2xl border-l-4 border-dry-rose">
            <div className="flex items-center space-x-4">
              <div className="bg-dry-rose p-2 rounded-xl">
                <Shield size={20} />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-dry-rose">Painel de Gestão</p>
                <p className="text-sm font-medium">Você tem permissão para remover depoimentos da página.</p>
              </div>
            </div>
            <button onClick={logoutAdmin} className="text-[10px] font-bold uppercase tracking-widest bg-white/10 hover:bg-white/20 px-4 py-2 rounded-full transition-colors">
              Encerrar Sessão
            </button>
          </div>
        )}

        <div className="grid md:grid-cols-3 gap-8">
          {visibleReviews.map((t) => (
            <div 
              key={t.id} 
              className={`relative p-10 rounded-[2.5rem] space-y-6 transition-all duration-500 group shadow-sm hover:shadow-2xl hover:-translate-y-2 bg-nude border border-transparent hover:border-dry-rose/10 flex flex-col`}
            >
              <div className="absolute -top-4 -left-4 bg-dry-rose text-white p-3 rounded-2xl shadow-lg group-hover:rotate-6 transition-transform">
                <Quote size={20} />
              </div>
              
              <div className="flex text-gold">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill={i < t.rating ? "currentColor" : "none"} />
                ))}
              </div>

              <p className="text-gray-700 leading-relaxed italic flex-grow h-[120px] overflow-y-auto custom-scrollbar pr-2">
                "{t.text}"
              </p>

              <div className="flex items-center justify-between pt-6 border-t border-gray-200/50">
                <div className="flex items-center space-x-4">
                  <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full border-2 border-white shadow-md bg-white object-cover" />
                  <div>
                    <h4 className="font-bold text-gray-900 leading-none mb-1">{t.name}</h4>
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest">{t.role || 'Cliente'}</p>
                  </div>
                </div>

                {isAdminMode && (
                  <button 
                    onClick={() => handleDelete(t.id)}
                    className="bg-red-50 text-red-500 hover:bg-red-500 hover:text-white p-2.5 rounded-xl transition-all shadow-sm flex items-center justify-center border border-red-100"
                    title="Remover permanentemente"
                  >
                    <Trash2 size={18} />
                  </button>
                )}
              </div>
            </div>
          ))}
          
          {visibleReviews.length === 0 && (
            <div className="col-span-full py-24 text-center text-gray-400 font-serif italic border-2 border-dashed border-gray-100 rounded-[3rem] bg-gray-50/50">
              Nenhum depoimento foi publicado ainda.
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
              <div key={i} className={`aspect-square rounded-[2.5rem] overflow-hidden shadow-2xl transform transition-all duration-700 hover:scale-105 hover:rotate-0 hover:z-10 bg-gray-100 ${img.tilt}`}>
                <img src={img.url} alt={img.alt} className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Login Modal */}
      {isLoginModalOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={() => setIsLoginModalOpen(false)}></div>
          <div className="relative bg-white w-full max-w-sm rounded-[2.5rem] p-10 shadow-2xl animate-in zoom-in duration-300">
            <button onClick={() => setIsLoginModalOpen(false)} className="absolute top-6 right-6 text-gray-400 hover:text-gray-900">
              <X size={24} />
            </button>
            <div className="text-center space-y-6">
              <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto text-gray-400">
                <Lock size={32} />
              </div>
              <div>
                <h3 className="text-2xl font-serif font-bold text-gray-900 italic">Área Restrita</h3>
                <p className="text-gray-500 text-sm">Insira a senha do administrador.</p>
              </div>
              <form onSubmit={handleAdminAuth} className="space-y-4">
                <input 
                  type="password" 
                  autoFocus
                  placeholder="Senha"
                  value={adminPassword}
                  onChange={(e) => {
                    setAdminPassword(e.target.value);
                    setLoginError(false);
                  }}
                  className={`w-full bg-gray-50 border-2 ${loginError ? 'border-red-200 focus:border-red-500' : 'border-gray-100 focus:border-dry-rose'} px-5 py-4 rounded-2xl outline-none text-center transition-all`}
                />
                {loginError && (
                  <div className="flex items-center justify-center space-x-2 text-red-500 text-xs font-bold animate-bounce">
                    <ShieldAlert size={14} />
                    <span>Senha incorreta!</span>
                  </div>
                )}
                <button type="submit" className="w-full bg-gray-900 text-white py-4 rounded-2xl font-bold hover:bg-black transition-all shadow-lg">
                  Entrar
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      <ReviewFormModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSubmit={handleAddReview}
      />
      
      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #D4A5A5; border-radius: 10px; }
        .text-gold { color: #FFD700; }
      `}</style>
    </section>
  );
};

export default SocialProof;
