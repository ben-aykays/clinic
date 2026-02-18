
import React from 'react';
import { Link } from 'react-router-dom';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <div className="pb-20">
      <section className="bg-brand-secondary py-16 px-4">
        <div className="max-w-7xl mx-auto text-center text-white">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">Our Medical Services</h1>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto">
            Comprehensive physiotherapy and chiropractic treatments in Karachi.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 mt-[-4rem]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((s) => (
            <div key={s.id} className="bg-white p-8 rounded-clinic shadow-clinic border border-gray-50 flex flex-col md:flex-row gap-8 items-start">
              <div className="text-5xl bg-gray-50 p-6 rounded-2xl shrink-0">
                {s.icon}
              </div>
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-brand-secondary">{s.title}</h3>
                <p className="text-gray-600 leading-relaxed">
                  {s.description}
                </p>
                <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-brand-primary">
                  <p className="text-sm font-semibold text-brand-primary uppercase tracking-wider mb-1">Ideal For:</p>
                  <p className="text-brand-secondary text-sm">{s.target}</p>
                </div>
                <Link 
                  to="/appointment" 
                  className="inline-block text-brand-primary font-bold hover:underline pt-2"
                >
                  Book Assessment for {s.title} &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Services;
