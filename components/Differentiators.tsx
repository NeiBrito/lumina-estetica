
import React from 'react';
import { ShieldCheck, Sparkles, Users, Award } from 'lucide-react';

const Differentiators: React.FC = () => {
  const diffs = [
    {
      icon: <Users className="text-dry-rose" size={32} />,
      title: "Equipe Altamente Qualificada",
      description: "Profissionais certificados com anos de experiência e constante atualização nas melhores técnicas do mercado."
    },
    {
      icon: <Award className="text-dry-rose" size={32} />,
      title: "Tecnologia de Última Geração",
      description: "Equipamentos aprovados pela ANVISA, garantindo os melhores resultados com o máximo de segurança."
    },
    {
      icon: <ShieldCheck className="text-dry-rose" size={32} />,
      title: "Ambiente Biosseguro",
      description: "Espaço acolhedor que segue rigorosos protocolos de higienização e esterilização para sua tranquilidade."
    },
    {
      icon: <Sparkles className="text-dry-rose" size={32} />,
      title: "Cuidado Humanizado",
      description: "Nós não vendemos apenas estética; entregamos confiança e autoestima em cada toque."
    }
  ];

  return (
    <section id="diferenciais" className="py-24 bg-pastel-pink/40">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <div className="space-y-8">
            <h2 className="text-sm font-bold text-dry-rose uppercase tracking-[0.3em]">Excelência em Cada Detalhe</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-gray-900 italic leading-tight">
              Por que escolher a <br/> Lumina Estética?
            </h3>
            <p className="text-gray-600 text-lg leading-relaxed">
              Nosso compromisso é com a sua satisfação e bem-estar. Unimos o que há de mais moderno na ciência estética com um atendimento caloroso e exclusivo.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-8 pt-6">
              {diffs.map((item, index) => (
                <div key={index} className="space-y-4 group">
                  <div className="bg-white w-14 h-14 rounded-2xl flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>
                  <h4 className="text-lg font-bold text-gray-900">{item.title}</h4>
                  <p className="text-sm text-gray-500 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-3xl bg-white p-2 border border-white/50">
              <img 
                src="https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&q=80&w=800" 
                alt="Produtos dermocosméticos de alta tecnologia Lumina" 
                className="w-full h-[700px] object-cover rounded-[2.8rem]"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-dry-rose/10 to-transparent pointer-events-none"></div>
            </div>
            {/* Decoration Elements */}
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-dry-rose rounded-full opacity-10 blur-3xl -z-10"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] border border-dry-rose/20 rounded-[4rem] -rotate-3 -z-10"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Differentiators;
