import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Andrei Popescu',
      location: 'Iași',
      rating: 5,
      text: 'Servicii impecabile! Mi-au reparat și vopsit mașina după un accident. Rezultatul a depășit așteptările. Recomand cu încredere!',
      service: 'Vopsitorie & Tinichigerie'
    },
    {
      name: 'Maria Ionescu',
      location: 'Cristești',
      rating: 5,
      text: 'Profesionalism de top! Echipa AVG GARAGE m-a impresionat prin atenția la detalii și respectarea termenelor convenite.',
      service: 'Service Mecanic'
    },
    {
      name: 'Constantin Radu',
      location: 'Iași',
      rating: 5,
      text: 'Cea mai bună investiție pentru mașina mea. Polish-ul și detailing-ul au făcut-o să arate ca nouă. Mulțumesc!',
      service: 'Polish & Detailing'
    },
    {
      name: 'Elena Vasile',
      location: 'Letcani',
      rating: 5,
      text: 'Service rapid și de calitate. Problema cu anvelopele a fost rezolvată prompt. Prețuri corecte și personal amabil.',
      service: 'Vulcanizare'
    },
    {
      name: 'Mihai Stanciu',
      location: 'Iași',
      rating: 5,
      text: 'Am avut o experiență excelentă. Lucrare de vopsitorie perfectă, materiale premium. Definitely 5 stele!',
      service: 'Vopsitorie Auto'
    },
    {
      name: 'Ioana Marin',
      location: 'Cristești',
      rating: 5,
      text: 'Recomand cu toată încrederea! Echipa profesionistă, prețuri competitive, rezultate de excepție.',
      service: 'Reparații Complete'
    }
  ];

  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`h-5 w-5 ${
          i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <section id="testimoniale" className="py-20 bg-[#F8F9FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A1A] mb-4">
            Ce Spun Clienții Noștri
          </h2>
          <p className="text-lg text-[#333333] max-w-3xl mx-auto">
            Încrederea clienților noștri este cea mai bună recomandare. 
            Iată câteva dintre experiențele lor cu serviciile AVG GARAGE.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 relative"
            >
              <div className="absolute top-4 right-4">
                <Quote className="h-8 w-8 text-[#1DBF73] opacity-20" />
              </div>
              
              <div className="flex items-center mb-4">
                {renderStars(testimonial.rating)}
              </div>
              
              <p className="text-[#333333] mb-6 leading-relaxed italic">
                "{testimonial.text}"
              </p>
              
              <div className="border-t border-gray-100 pt-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-semibold text-[#1A1A1A]">{testimonial.name}</h4>
                    <p className="text-sm text-[#333333]">{testimonial.location}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-[#1DBF73] font-medium bg-[#1DBF73] bg-opacity-10 px-2 py-1 rounded-full">
                      {testimonial.service}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-[#333333] mb-6">
            Vrei să ne lași și tu o recenzie? Îți mulțumim pentru feedback!
          </p>
          <button
            onClick={() => window.open('https://www.google.com/search?q=AVG+GARAGE+Cristesti+Iasi', '_blank')}
            className="bg-[#1DBF73] text-white px-8 py-3 rounded-lg hover:bg-[#17a863] transition-all duration-300 font-medium shadow-lg hover:shadow-xl"
          >
            Lasă o Recenzie
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;