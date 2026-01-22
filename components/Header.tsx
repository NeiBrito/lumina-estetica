
import React from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  scrolled: boolean;
  isMenuOpen: boolean;
  toggleMenu: () => void;
  openBooking: () => void;
}

const Header: React.FC<HeaderProps> = ({ scrolled, isMenuOpen, toggleMenu, openBooking }) => {
  const navLinks = [
    { name: 'Início', href: '#inicio' },
    { name: 'Tratamentos', href: '#servicos' },
    { name: 'Diferenciais', href: '#diferenciais' },
    { name: 'Depoimentos', href: '#depoimentos' },
    { name: 'Contato', href: '#contato' },
  ];

  const handleNavLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    
    // Fecha o menu mobile se estiver aberto
    if (isMenuOpen) {
      toggleMenu();
    }

    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className={`w-8 h-8 rounded-full bg-dry-rose flex items-center justify-center`}>
            <span className="text-white font-serif text-xl italic font-bold">L</span>
          </div>
          <span className={`text-2xl font-serif font-bold tracking-tight ${scrolled ? 'text-gray-900' : 'text-gray-900 md:text-gray-800'}`}>
            Lumina
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              onClick={(e) => handleNavLinkClick(e, link.href)}
              className="text-sm font-medium text-gray-700 hover:text-dry-rose transition-colors tracking-wide"
            >
              {link.name}
            </a>
          ))}
          <button 
            onClick={openBooking}
            className="bg-dry-rose hover:bg-opacity-90 text-white px-6 py-2 rounded-full text-sm font-semibold transition-all shadow-sm hover:shadow-md transform hover:-translate-y-0.5"
          >
            Agendar Consulta
          </button>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-gray-800"
          onClick={toggleMenu}
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div 
        className={`md:hidden absolute top-full left-0 right-0 bg-white shadow-xl transition-all duration-300 transform ${
          isMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0 pointer-events-none'
        }`}
      >
        <div className="px-6 py-8 flex flex-col space-y-6">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              onClick={(e) => handleNavLinkClick(e, link.href)}
              className="text-lg font-medium text-gray-800 hover:text-dry-rose border-b border-gray-100 pb-2"
            >
              {link.name}
            </a>
          ))}
          <button 
            onClick={() => { toggleMenu(); openBooking(); }}
            className="w-full bg-dry-rose text-white py-4 rounded-xl text-lg font-bold shadow-lg"
          >
            Agendar Consulta
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
