import React from 'react';
import { MapPin, Navigation, Clock, Phone } from 'lucide-react';

const ServiceArea = () => {
  return (
    <section id="service-area" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A1A] mb-4">
            Zona de Servicii
          </h2>
          <p className="text-lg text-[#333333] max-w-3xl mx-auto">
            Deservim întreaga zonă metropolitană Iași. Localizați-ne ușor și 
            aflați dacă vă aflați în zona noastră de acoperire.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Map */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="h-96 bg-gray-200 flex items-center justify-center">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2712.5!2d27.6!3d47.2!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDfCsDEyJzAwLjAiTiAyN8KwMzYnMDAuMCJF!5e0!3m2!1sen!2sro!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="AVG GARAGE Location"
              ></iframe>
            </div>
          </div>

          {/* Location Info */}
          <div className="space-y-8">
            {/* Address */}
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-start">
                <MapPin className="h-6 w-6 text-[#1DBF73] mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-semibold text-[#1A1A1A] mb-2">
                    Adresa Noastră
                  </h3>
                  <p className="text-[#333333] mb-2">
                    Strada Principală, Nr. 123<br />
                    Cristești, Iași, România
                  </p>
                  <button
                    onClick={() => window.open('https://maps.google.com/?q=Cristești,Iași', '_blank')}
                    className="text-[#1DBF73] hover:text-[#17a863] font-medium flex items-center"
                  >
                    <Navigation className="h-4 w-4 mr-1" />
                    Obține Direcții
                  </button>
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-xl font-semibold text-[#1A1A1A] mb-4">
                Contact Rapid
              </h3>
              <div className="space-y-3">
                <div className="flex items-center">
                  <Phone className="h-5 w-5 text-[#1DBF73] mr-3" />
                  <a 
                    href="tel:+40750123456" 
                    className="text-[#333333] hover:text-[#1DBF73] transition-colors duration-200"
                  >
                    +40 750 123 456
                  </a>
                </div>
                <div className="flex items-center">
                  <Clock className="h-5 w-5 text-[#1DBF73] mr-3" />
                  <div className="text-[#333333]">
                    <div>Luni - Vineri: 08:00 - 18:00</div>
                    <div>Sâmbătă: 08:00 - 14:00</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceArea;