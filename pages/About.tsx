
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="pb-20">
      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <span className="text-brand-primary font-bold tracking-widest uppercase">Our Mission</span>
              <h1 className="text-4xl md:text-5xl font-heading font-bold text-brand-secondary">
                Compassionate Care For Karachi's Community
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed">
                At PhysioCare Karachi, we believe that health is more than just the absence of pain—it's the ability to move freely and live your life to the fullest.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Since our inception, we have been dedicated to providing evidence-based, patient-centered physiotherapy and chiropractic care. Our facility in Clifton is designed to provide a calm, clinical, and professional environment for healing.
              </p>
            </div>
            <div className="relative">
              <img 
                src="/images/unnamed.webp" 
                alt="PhysioCare Karachi clinic interior" 
                className="rounded-clinic shadow-2xl"
              />
              <div className="absolute -bottom-8 -left-8 bg-brand-primary text-white p-8 rounded-clinic hidden lg:block">
                <p className="text-3xl font-bold">10+</p>
                <p className="text-sm">Years of Collective Experience</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 py-20">
        <h2 className="text-3xl font-heading font-bold mb-8 text-center">Our Care Philosophy</h2>
        <div className="space-y-8">
          <div className="flex gap-6">
            <div className="w-12 h-12 rounded-full bg-brand-primary/10 flex items-center justify-center shrink-0 text-xl">1</div>
            <div>
              <h3 className="text-xl font-bold mb-2">Listen First</h3>
              <p className="text-gray-600">We spend time understanding your unique history and movement goals before proposing any treatment.</p>
            </div>
          </div>
          <div className="flex gap-6">
            <div className="w-12 h-12 rounded-full bg-brand-primary/10 flex items-center justify-center shrink-0 text-xl">2</div>
            <div>
              <h3 className="text-xl font-bold mb-2">Evidence-Based Practice</h3>
              <p className="text-gray-600">We only use techniques and tools backed by clinical research and medical standards.</p>
            </div>
          </div>
          <div className="flex gap-6">
            <div className="w-12 h-12 rounded-full bg-brand-primary/10 flex items-center justify-center shrink-0 text-xl">3</div>
            <div>
              <h3 className="text-xl font-bold mb-2">Empowering You</h3>
              <p className="text-gray-600">Our goal is to give you the exercises and knowledge to manage your own recovery long-term.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
