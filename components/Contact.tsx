
import React from 'react';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contato" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          
          <div className="space-y-12">
            <div>
              <h2 className="text-sm font-bold text-dry-rose uppercase tracking-[0.3em] mb-4">Onde Estamos</h2>
              <h3 className="text-4xl md:text-5xl font-serif text-gray-900 italic mb-6">Visite nossa clínica</h3>
              <p className="text-gray-600">
                Estamos localizados em um dos bairros mais charmosos da cidade, com fácil acesso e estacionamento privativo.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="bg-dry-rose/10 p-3 rounded-xl text-dry-rose shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Endereço</h4>
                  <p className="text-gray-600">Av. Paulista, 1000 - Edifício Lumina, Conj. 42</p>
                  <p className="text-gray-600">Bela Vista, São Paulo - SP</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-dry-rose/10 p-3 rounded-xl text-dry-rose shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Telefone & WhatsApp</h4>
                  <p className="text-gray-600">(71) 99299-6251</p>
                  <p className="text-gray-600">(11) 3210-4321</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="bg-dry-rose/10 p-3 rounded-xl text-dry-rose shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Horário de Atendimento</h4>
                  <p className="text-gray-600">Segunda a Sexta: 08:00 às 20:00</p>
                  <p className="text-gray-600">Sábado: 09:00 às 15:00</p>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <h4 className="font-bold text-gray-900 mb-4">Siga nossas redes</h4>
              <div className="flex space-x-4">
                <a href="#" className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-gray-600 hover:bg-dry-rose hover:text-white transition-all shadow-sm">
                  <Instagram size={20} />
                </a>
                <a href="#" className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-gray-600 hover:bg-dry-rose hover:text-white transition-all shadow-sm">
                  <Facebook size={20} />
                </a>
              </div>
            </div>
          </div>

          <div className="bg-white p-2 rounded-[2.5rem] shadow-2xl overflow-hidden h-[500px] border-4 border-white">
            {/* Google Maps Embed Simulation */}
            <div className="w-full h-full bg-gray-200 relative overflow-hidden group">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.197334469796!2d-46.653634!3d-23.564757!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa315%3A0xd59f9431f2c9776a!2sAv.%20Paulista%2C%201000%20-%20Bela%20Vista%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2001310-100!5e0!3m2!1spt-BR!2sbr!4v1707900000000!5m2!1spt-BR!2sbr" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="filter grayscale-[20%] group-hover:grayscale-0 transition-all duration-700"
              ></iframe>
              <div className="absolute inset-0 pointer-events-none border-[12px] border-white/40"></div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
