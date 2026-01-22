
import React, { useState } from 'react';
import { Sparkles, Activity } from 'lucide-react';
import { Service } from '../types';

const SERVICES: Service[] = [
  {
    id: '1',
    category: 'Facial',
    title: 'Limpeza de Pele Profunda',
    description: 'Remoção completa de impurezas, cravos e células mortas, devolvendo o viço natural do seu rosto.',
    image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: '2',
    category: 'Facial',
    title: 'Botox & Preenchimento',
    description: 'Suavize linhas de expressão e recupere o volume facial com técnicas avançadas e naturais.',
    image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: '3',
    category: 'Facial',
    title: 'Microagulhamento',
    description: 'Indução de colágeno para tratar cicatrizes de acne, manchas e rejuvenescimento global.',
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: '4',
    category: 'Corporal',
    title: 'Drenagem Linfática',
    description: 'Reduza o inchaço e elimine toxinas através de massagens manuais especializadas.',
    image: 'https://images.unsplash.com/photo-1544161515-4af6b1d462c2?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: '5',
    category: 'Corporal',
    title: 'Massagem Modeladora',
    description: 'Técnica focada na redução de medidas e melhora do contorno corporal.',
    image: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: '6',
    category: 'Corporal',
    title: 'Depilação a Laser',
    description: 'Tecnologia indolor para eliminação definitiva de pelos com segurança absoluta.',
    image: 'https://images.unsplash.com/photo-1552693673-1bf958298935?auto=format&fit=crop&q=80&w=600'
  },
];

interface ServicesProps {
  openProtocolDetails?: () => void;
}

const Services: React.FC<ServicesProps> = ({ openProtocolDetails }) => {
  const [filter, setFilter] = useState<'Todos' | 'Facial' | 'Corporal'>('Todos');

  const filteredServices = filter === 'Todos' 
    ? SERVICES 
    : SERVICES.filter(s => s.category === filter);

  return (
    <section id="servicos" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-sm font-bold text-dry-rose uppercase tracking-[0.3em]">Cuidado Completo</h2>
          <h3 className="text-4xl md:text-5xl font-serif text-gray-900 italic">Nossos Tratamentos</h3>
          <p className="max-w-2xl mx-auto text-gray-600">
            Cada pele é única. Por isso, oferecemos soluções personalizadas que combinam ciência e bem-estar para resultados duradouros.
          </p>
        </div>

        {/* Filters */}
        <div className="flex justify-center mb-12 space-x-4">
          {['Todos', 'Facial', 'Corporal'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat as any)}
              className={`px-8 py-2 rounded-full text-sm font-semibold transition-all border ${
                filter === cat 
                  ? 'bg-dry-rose text-white border-dry-rose shadow-md' 
                  : 'bg-transparent text-gray-600 border-gray-200 hover:border-dry-rose'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => (
            <div 
              key={service.id}
              className="group bg-pastel-pink/30 rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-500 border border-transparent hover:border-dry-rose/10 flex flex-col"
            >
              <div className="h-64 overflow-hidden relative bg-gray-100">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=600';
                  }}
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-dry-rose">
                  {service.category}
                </div>
              </div>
              <div className="p-8 flex-grow space-y-4 bg-white">
                <h4 className="text-2xl font-serif text-gray-900 group-hover:text-dry-rose transition-colors">
                  {service.title}
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {service.description}
                </p>
                <button className="text-dry-rose font-bold text-xs uppercase tracking-widest flex items-center group/btn">
                  Saiba mais 
                  <Sparkles className="ml-2 group-hover/btn:rotate-12 transition-transform" size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Featured Service Callout */}
        <div className="mt-20 bg-nude rounded-[3rem] p-10 md:p-16 flex flex-col lg:flex-row items-center justify-between gap-12 border-2 border-dry-rose/5">
          <div className="flex-1 space-y-6">
            <div className="bg-dry-rose text-white w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg">
              <Activity size={24} />
            </div>
            <h3 className="text-3xl md:text-4xl font-serif text-gray-900">
              Nosso Carro-Chefe: <br/> <span className="italic text-dry-rose">Protocolo Lumina Glow</span>
            </h3>
            <p className="text-gray-600 leading-relaxed text-lg">
              Um tratamento exclusivo que combina Peeling de Diamante, Laser de Baixa Intensidade e ativos premium para renovação celular imediata. Perfeito para quem busca brilho instantâneo e redução de poros.
            </p>
            <button 
              onClick={openProtocolDetails}
              className="px-8 py-4 bg-gray-900 text-white rounded-full font-bold hover:bg-black transition-colors shadow-lg active:scale-95"
            >
              Descobrir Detalhes do Protocolo
            </button>
          </div>
          <div className="flex-1 w-full lg:w-1/2">
            <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl relative">
              <img 
                src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&q=80&w=800" 
                alt="Tratamento Facial Protocolo Glow" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/10"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
