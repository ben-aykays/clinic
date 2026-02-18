
import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { SERVICES } from '../constants';

const Appointment: React.FC = () => {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting'>('idle');
  const [showModal, setShowModal] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);
  const firstModalButtonRef = useRef<HTMLButtonElement>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus('submitting');
    
    // Simulate API call
    setTimeout(() => {
      setFormStatus('idle');
      setShowModal(true);
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  // Manage focus when modal opens
  useEffect(() => {
    if (showModal && firstModalButtonRef.current) {
      firstModalButtonRef.current.focus();
    }
  }, [showModal]);

  return (
    <div className="pb-20 relative">
      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-8">
            <div>
              <h1 id="appointment-heading" className="text-4xl font-heading font-bold text-brand-secondary mb-4">
                Book Your Appointment
              </h1>
              <p className="text-lg text-gray-700">
                Take the first step toward living pain-free. Fill out the form below, and we'll handle the rest.
              </p>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-brand-primary/10 p-3 rounded-lg text-brand-primary text-xl" aria-hidden="true">📞</div>
                <div>
                  <h2 className="font-bold text-brand-secondary">Fast-Track Booking</h2>
                  <p className="text-sm text-gray-600">Need an urgent slot? Call us directly for immediate assistance.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-brand-primary/10 p-3 rounded-lg text-brand-primary text-xl" aria-hidden="true">⏰</div>
                <div>
                  <h2 className="font-bold text-brand-secondary">Flexible Hours</h2>
                  <p className="text-sm text-gray-600">Mon - Sat: 9:00 AM - 9:00 PM</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-clinic shadow-sm border border-gray-100">
              <h2 className="font-bold mb-4 flex items-center gap-2 text-brand-secondary">
                <span className="text-brand-accent" aria-hidden="true">✓</span> Professional Assurance
              </h2>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Confidential Medical History Review</li>
                <li>• No obligation initial assessment</li>
                <li>• Personalized recovery timeline</li>
              </ul>
            </div>
          </div>

          <div className="bg-white p-8 md:p-10 rounded-[2rem] shadow-clinic border border-gray-100">
            <form 
              onSubmit={handleSubmit} 
              className="space-y-6"
              aria-labelledby="appointment-heading"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="full-name" className="text-sm font-semibold text-gray-800">
                    Full Name <span className="text-red-600" aria-hidden="true">*</span>
                  </label>
                  <input 
                    id="full-name"
                    required 
                    type="text" 
                    placeholder="e.g. Ahmed Khan"
                    className="w-full bg-gray-50 border border-gray-300 rounded-clinic px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-primary ring-offset-2 transition-all"
                    aria-required="true"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone-number" className="text-sm font-semibold text-gray-800">
                    Phone Number <span className="text-red-600" aria-hidden="true">*</span>
                  </label>
                  <input 
                    id="phone-number"
                    required 
                    type="tel" 
                    placeholder="03xx xxxxxxx"
                    className="w-full bg-gray-50 border border-gray-300 rounded-clinic px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-primary ring-offset-2 transition-all"
                    aria-required="true"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="service-select" className="text-sm font-semibold text-gray-800">
                  Reason for Visit <span className="text-red-600" aria-hidden="true">*</span>
                </label>
                <select 
                  id="service-select"
                  required
                  className="w-full bg-gray-50 border border-gray-300 rounded-clinic px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-primary ring-offset-2 transition-all"
                  aria-required="true"
                >
                  <option value="">Select Service...</option>
                  {SERVICES.map(s => <option key={s.id} value={s.id}>{s.title}</option>)}
                  <option value="other">Other Inquiry</option>
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="message-area" className="text-sm font-semibold text-gray-800">
                  Brief Message (Optional)
                </label>
                <textarea 
                  id="message-area"
                  rows={4}
                  placeholder="Tell us about your symptoms or history..."
                  className="w-full bg-gray-50 border border-gray-300 rounded-clinic px-4 py-3 focus:outline-none focus:ring-2 focus:ring-brand-primary ring-offset-2 transition-all"
                ></textarea>
              </div>

              <button 
                type="submit"
                disabled={formStatus === 'submitting'}
                aria-busy={formStatus === 'submitting'}
                className="w-full bg-brand-primary text-white py-4 rounded-clinic font-bold text-lg hover:bg-brand-primary/90 transition-all focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary active:scale-[0.98] disabled:opacity-70 flex items-center justify-center gap-2"
              >
                {formStatus === 'submitting' ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Processing...</span>
                  </>
                ) : 'Request Appointment'}
              </button>
              
              <p className="text-center text-xs text-gray-600">
                Your data is protected. By submitting, you agree to our privacy standards.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Success Modal Overlay */}
      {showModal && (
        <div 
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-brand-secondary/80 backdrop-blur-sm animate-in fade-in duration-300"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          aria-describedby="modal-description"
        >
          <div 
            ref={modalRef}
            className="bg-white rounded-[2rem] shadow-2xl max-w-md w-full p-8 md:p-10 text-center animate-in zoom-in-95 duration-300 focus:outline-none"
            tabIndex={-1}
          >
            <div className="w-20 h-20 bg-green-100 text-green-700 rounded-full flex items-center justify-center text-4xl mx-auto mb-6" aria-hidden="true">
              ✓
            </div>
            <h2 id="modal-title" className="text-3xl font-heading font-bold text-brand-secondary mb-4">Request Received!</h2>
            <p id="modal-description" className="text-gray-700 mb-8 leading-relaxed">
              Thank you for choosing PhysioCare Karachi. One of our clinic coordinators will call you within the next 2-4 business hours to confirm your appointment time.
            </p>
            <div className="space-y-3">
              <button 
                ref={firstModalButtonRef}
                onClick={() => setShowModal(false)}
                className="w-full bg-brand-primary text-white py-3.5 rounded-clinic font-bold hover:bg-brand-primary/90 focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary transition-all"
              >
                Book Another Appointment
              </button>
              <Link 
                to="/"
                className="block w-full text-brand-secondary font-bold py-3 hover:text-brand-primary focus:outline-none focus:underline transition-colors"
              >
                Return to Homepage
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Appointment;
