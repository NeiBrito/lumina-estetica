
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 border-b border-gray-800 pb-12 mb-12">
          
          <div className="col-span-2 space-y-6">
             <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-full bg-dry-rose flex items-center justify-center">
                <span className="text-white font-serif text-xl italic font-bold">L</span>
              </div>
              <span className="text-2xl font-serif font-bold tracking-tight">Lumina</span>
            </div>
            <p className="text-gray-400 max-w-sm leading-relaxed">
              Elevando a autoestima de mulheres e homens através de tratamentos estéticos de alta performance e tecnologia avançada. 
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-sm text-dry-rose">Links Úteis</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Termos de Uso</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacidade</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Trabalhe Conosco</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Blog de Beleza</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-sm text-dry-rose">Especialidades</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Rejuvenescimento</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Harmonização</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Corporal Slim</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Saúde da Pele</a></li>
            </ul>
          </div>

        </div>

        <div className="flex flex-col md:row justify-between items-center text-xs text-gray-500 gap-4">
          <p>© 2024 Lumina Estética Avançada. Todos os direitos reservados.</p>
          <p>Desenvolvido com sofisticação para sua melhor versão.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
