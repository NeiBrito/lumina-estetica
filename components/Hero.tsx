
import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

interface HeroProps {
  openBooking: () => void;
  openAnalysis: () => void;
}

const Hero: React.FC<HeroProps> = ({ openBooking, openAnalysis }) => {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center pt-20 bg-nude overflow-hidden">
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-pastel-pink rounded-l-full transform translate-x-1/4 -z-10 hidden lg:block opacity-60"></div>
      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-white rounded-full mix-blend-multiply filter blur-3xl opacity-40 -z-10 animate-pulse"></div>
      
      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 px-4 py-1.5 bg-white border border-dry-rose/20 rounded-full shadow-sm">
              <span className="w-2 h-2 rounded-full bg-dry-rose animate-ping"></span>
              <span className="text-xs font-bold text-dry-rose uppercase tracking-widest">Estética de Resultados</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-serif text-gray-900 leading-tight">
              Realce sua <span className="text-dry-rose italic">beleza natural</span> com quem entende de cuidado.
            </h1>
            
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-lg mx-auto lg:mx-0">
              Tratamentos faciais e corporais personalizados para você se sentir incrível todos os dias. Tecnologia de ponta e mãos experientes.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
              <button 
                onClick={openBooking}
                className="w-full sm:w-auto px-8 py-4 bg-gray-900 text-white rounded-full text-lg font-bold shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all flex items-center justify-center group"
              >
                Agendar Avaliação
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </button>
              
              <button 
                onClick={openAnalysis}
                className="w-full sm:w-auto px-8 py-4 bg-white text-gray-800 rounded-full text-lg font-semibold shadow-[0_4px_20px_rgba(0,0,0,0.08)] border border-gray-100 hover:shadow-lg transform hover:-translate-y-0.5 transition-all flex items-center justify-center group"
              >
                <Sparkles className="mr-2 text-dry-rose" size={20} />
                Simulador IA
              </button>
            </div>
          </div>

          <div className="relative group">
            {/* Main Image */}
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl transform group-hover:scale-[1.02] transition-transform duration-700">
              <img 
                src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=800" 
                alt="Rosto radiante após tratamento estético" 
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
            
            {/* Floating Card */}
            <div className="absolute -bottom-10 -left-10 z-20 bg-white p-6 rounded-2xl shadow-2xl hidden md:block animate-pulse" style={{ animationDuration: '3s' }}>
              <div className="flex items-center space-x-4">
                <div className="bg-dry-rose/10 p-3 rounded-full">
                  <span className="text-2xl">✨</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">+5.000</p>
                  <p className="text-xs text-gray-500">Vidas Transformadas</p>
                </div>
              </div>
            </div>

            {/* Decoration */}
            <div className="absolute -top-6 -right-6 w-32 h-32 border-2 border-dry-rose/20 rounded-full -z-10"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
