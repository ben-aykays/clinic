
import React from 'react';
import { CLINIC_PHONE, CLINIC_WHATSAPP, CLINIC_ADDRESS } from '../constants';

const Contact: React.FC = () => {
  return (
    <div className="pb-20">
      <section className="bg-brand-secondary py-16 px-4">
        <div className="max-w-7xl mx-auto text-center text-white">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">Get In Touch</h1>
          <p className="text-blue-100 text-lg">
            We are located in Clifton, Karachi. Reach out for any inquiries.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="bg-white p-8 rounded-clinic shadow-sm border border-gray-100">
              <h3 className="text-2xl font-bold mb-6 text-brand-secondary">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="text-2xl bg-brand-primary/10 w-12 h-12 flex items-center justify-center rounded-lg shrink-0" aria-hidden="true">📍</div>
                  <div>
                    <p className="font-bold text-brand-secondary">Clinic Location</p>
                    <p className="text-gray-600">{CLINIC_ADDRESS}</p>
                    <p className="text-xs text-brand-primary font-bold mt-1 uppercase tracking-tight">Clifton Block 4, Near Abdullah Shah Ghazi</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="text-2xl bg-brand-primary/10 w-12 h-12 flex items-center justify-center rounded-lg shrink-0" aria-hidden="true">📞</div>
                  <div>
                    <p className="font-bold text-brand-secondary">Reception Phone</p>
                    <a href={`tel:${CLINIC_PHONE.replace(/\s+/g, '')}`} className="text-gray-600 hover:text-brand-primary transition-colors">{CLINIC_PHONE}</a>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="text-2xl bg-brand-primary/10 w-12 h-12 flex items-center justify-center rounded-lg shrink-0" aria-hidden="true">📱</div>
                  <div>
                    <p className="font-bold text-brand-secondary">WhatsApp Support</p>
                    <a 
                      href={`https://wa.me/${CLINIC_WHATSAPP.replace(/[\s+]+/g, '')}`} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="text-gray-600 hover:text-brand-primary transition-colors"
                    >
                      {CLINIC_WHATSAPP}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-brand-primary/5 p-8 rounded-clinic border border-brand-primary/10">
              <h4 className="font-bold mb-2 text-brand-secondary">Connect with us on Facebook</h4>
              <p className="text-sm text-gray-600 mb-4 leading-relaxed">Follow our page for expert recovery tips, patient success stories, and regular clinic updates from our Karachi team.</p>
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noreferrer" 
                className="bg-brand-primary text-white py-3 px-8 rounded-clinic inline-block font-bold text-sm hover:bg-brand-primary/90 transition-all focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary active:scale-95 shadow-md shadow-brand-primary/20"
              >
                Visit Facebook Page
              </a>
            </div>
          </div>

          <div className="h-[450px] md:h-full min-h-[450px] bg-gray-100 rounded-clinic overflow-hidden shadow-inner border border-gray-200 relative group">
            <iframe
              title="PhysioCare Karachi Clinic Location Map"
              width="100%"
              height="100%"
              frameBorder="0"
              style={{ border: 0 }}
              src={`https://maps.google.com/maps?q=${encodeURIComponent(CLINIC_ADDRESS)}&t=&z=16&ie=UTF8&iwloc=&output=embed`}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale-[0.2] group-hover:grayscale-0 transition-all duration-700"
            ></iframe>
            
            {/* Desktop Overlay for clarity */}
            <div className="absolute top-4 left-4 hidden md:block">
              <div className="bg-white/90 backdrop-blur-sm p-3 rounded-lg shadow-lg border border-gray-100 max-w-[200px]">
                <p className="text-xs font-bold text-brand-secondary mb-1">PhysioCare Karachi</p>
                <p className="text-[10px] text-gray-500 leading-tight">Clifton Block 4, Karachi</p>
              </div>
            </div>

            {/* Directions overlay button for mobile users */}
            <div className="absolute bottom-4 right-4 md:hidden">
              <a 
                href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(CLINIC_ADDRESS)}`}
                target="_blank"
                rel="noreferrer"
                className="bg-white text-brand-secondary px-5 py-2.5 rounded-full shadow-xl font-bold text-sm flex items-center gap-2 border border-gray-100 active:scale-95 transition-transform"
              >
                <span role="img" aria-label="car">🚗</span> Get Directions
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
