
import React from 'react';
import { Link } from 'react-router-dom';
import { SERVICES, THERAPISTS, CLINIC_PHONE } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="space-y-16 md:space-y-24 pb-16">
      {/* Hero Section */}
      <section className="relative h-[85vh] md:h-[70vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-transparent z-10" />
        <img 
          src="/images/banner.jpg" 
          alt="PhysioCare Karachi clinic banner" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        
        <div className="relative z-20 max-w-7xl mx-auto px-4 w-full">
          <div className="max-w-xl animate-in fade-in slide-in-from-left-8 duration-700">
            <span className="inline-block bg-brand-primary/10 text-brand-primary px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase mb-4">
              Karachi's Trusted Recovery Clinic
            </span>
            <h1 className="text-4xl md:text-6xl font-heading font-bold text-brand-secondary leading-[1.1] mb-6">
              Recovery Begins with <span className="text-brand-primary">Better Movement</span>
            </h1>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Experience evidence-based Physiotherapy and Chiropractic care in Clifton. We help you eliminate pain and get back to the life you love.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/appointment" 
                className="bg-brand-primary text-white text-center py-4 px-8 rounded-clinic font-bold shadow-lg shadow-brand-primary/20 hover:shadow-brand-primary/40 transition-all active:scale-95"
              >
                Book Free Consultation
              </Link>
              <a 
                href={`tel:${CLINIC_PHONE}`}
                className="bg-white text-brand-secondary border border-gray-200 text-center py-4 px-8 rounded-clinic font-bold hover:bg-gray-50 transition-all"
              >
                Call: {CLINIC_PHONE}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Points */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: 'Expert Team', desc: 'PMC registered doctors with international certifications.', icon: '👨‍⚕️' },
            { title: 'Modern Equipment', desc: 'Latest therapeutic tools for pain management.', icon: '🔬' },
            { title: 'Patient Centric', desc: 'Customized treatment plans tailored to your goals.', icon: '💙' }
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-8 rounded-clinic border border-gray-100 shadow-sm hover:shadow-clinic transition-all text-center md:text-left">
              <div className="text-3xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p className="text-gray-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services Overview */}
      <section className="bg-white py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Specialized Services</h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-lg">
              We provide comprehensive care for all types of muscular and skeletal conditions.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map(service => (
              <div key={service.id} className="group border border-gray-100 p-8 rounded-clinic hover:bg-brand-primary hover:text-white transition-all duration-300">
                <div className="text-4xl mb-6 group-hover:scale-110 transition-transform">{service.icon}</div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-500 group-hover:text-blue-50 transition-colors mb-6">{service.description}</p>
                <Link to="/services" className="text-brand-primary font-bold group-hover:text-white flex items-center gap-1">
                  Learn More <span>&rarr;</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Therapist Preview */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Meet Our Experts</h2>
            <p className="text-gray-500 text-lg">
              Our therapists are dedicated professionals with specialized training in rehabilitation.
            </p>
          </div>
          <Link to="/therapists" className="text-brand-primary font-bold hover:underline">View All Staff</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {THERAPISTS.slice(0, 3).map(doc => (
            <div key={doc.id} className="bg-white rounded-clinic overflow-hidden shadow-sm border border-gray-100 group">
              <img src={doc.image} alt={doc.name} className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="p-6">
                <h4 className="text-xl font-bold mb-1">{doc.name}</h4>
                <p className="text-brand-primary font-medium text-sm mb-3">{doc.specialty}</p>
                <p className="text-gray-500 text-sm line-clamp-2">{doc.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-5xl mx-auto px-4">
        <div className="bg-brand-secondary rounded-[2rem] p-8 md:p-16 text-center text-white">
          <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">Start Your Journey To Recovery</h2>
          <p className="text-blue-100 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
            Don't let pain hold you back. Schedule your initial assessment with our specialists today.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/appointment" className="bg-brand-primary py-4 px-10 rounded-clinic font-bold text-lg hover:bg-brand-primary/90 shadow-xl">
              Book Appointment
            </Link>
            <a href={`tel:${CLINIC_PHONE}`} className="bg-white/10 backdrop-blur-sm py-4 px-10 rounded-clinic font-bold text-lg border border-white/20 hover:bg-white/20">
              Call Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
