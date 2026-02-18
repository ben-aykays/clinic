
import React from 'react';
import { THERAPISTS } from '../constants';

const Therapists: React.FC = () => {
  return (
    <div className="pb-20">
      <section className="bg-brand-secondary py-16 px-4">
        <div className="max-w-7xl mx-auto text-center text-white">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">Our Specialist Doctors</h1>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto">
            Meet the professionals dedicated to your rehabilitation.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {THERAPISTS.map((t) => (
            <div key={t.id} className="bg-white rounded-clinic overflow-hidden border border-gray-100 shadow-sm flex flex-col">
              <img src={t.image} alt={t.name} className="w-full h-80 object-cover" />
              <div className="p-8 flex-grow">
                <h3 className="text-2xl font-bold mb-1">{t.name}</h3>
                <p className="text-brand-primary font-semibold mb-4">{t.specialty}</p>
                <div className="bg-gray-50 p-4 rounded-lg mb-4">
                  <p className="text-xs uppercase font-bold text-gray-400 mb-1 tracking-wider">Qualifications</p>
                  <p className="text-sm font-medium text-brand-secondary">{t.qualification}</p>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed italic border-l-2 border-gray-200 pl-4">
                  "{t.bio}"
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Therapists;
