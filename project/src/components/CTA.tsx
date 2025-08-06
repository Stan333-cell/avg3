import React from 'react';
import { Phone, Calendar, MessageCircle, ArrowRight } from 'lucide-react';

const CTA = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-[#1DBF73] to-[#17a863] relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
          Gata să Îți Transformi Mașina?
        </h2>
        <p className="text-xl text-white opacity-90 mb-8 max-w-3xl mx-auto">
          Nu mai aștepta! Contactează-ne astăzi pentru o consultație gratuită și 
          o ofertă personalizată pentru vehiculul tău.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <button
            onClick={() => window.open('tel:+40750123456', '_self')}
            className="bg-white text-[#1DBF73] px-8 py-4 rounded-lg hover:bg-gray-100 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl flex items-center justify-center group"
          >
            <Phone className="h-5 w-5 mr-2" />
            Sună Acum
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
          </button>
          
          <button
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="border-2 border-white text-white hover:bg-white hover:text-[#1DBF73] px-8 py-4 rounded-lg transition-all duration-300 font-semibold flex items-center justify-center group"
          >
            <Calendar className="h-5 w-5 mr-2" />
            Programează Vizita
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
          </button>
        </div>

        {/* Quick Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <Phone className="h-8 w-8 text-white mx-auto mb-3" />
            <h3 className="font-semibold text-white mb-2">Răspuns Rapid</h3>
            <p className="text-white opacity-80 text-sm">
              Răspundem în maxim 2 ore
            </p>
          </div>
          <div className="text-center">
            <Calendar className="h-8 w-8 text-white mx-auto mb-3" />
            <h3 className="font-semibold text-white mb-2">Programare Flexibilă</h3>
            <p className="text-white opacity-80 text-sm">
              Găsim cea mai bună dată pentru tine
            </p>
          </div>
          <div className="text-center">
            <MessageCircle className="h-8 w-8 text-white mx-auto mb-3" />
            <h3 className="font-semibold text-white mb-2">Consultație Gratuită</h3>
            <p className="text-white opacity-80 text-sm">
              Evaluare și sfaturi fără cost
            </p>
          </div>
        </div>

        {/* Emergency Contact */}
        <div className="mt-12 p-6 bg-white bg-opacity-10 rounded-xl backdrop-blur-sm">
          <h3 className="text-lg font-semibold text-white mb-2">
            Serviciu de Urgență 24/7
          </h3>
          <p className="text-white opacity-90 mb-4">
            Pentru situații de urgență, suntem disponibili non-stop
          </p>
          <a
            href="tel:+40750123456"
            className="text-white font-bold text-xl hover:text-gray-200 transition-colors duration-200"
          >
            +40 750 123 456
          </a>
        </div>
      </div>
    </section>
  );
};

export default CTA;