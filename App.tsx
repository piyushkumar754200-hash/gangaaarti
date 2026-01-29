
import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import BookingWizard from './components/BookingWizard';
import GeminiSpiritualGuide from './components/GeminiSpiritualGuide';
import { Language } from './types';
import { LOCATIONS, FAQS, TRANSLATIONS } from './constants';

const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>(Language.EN);
  const st = TRANSLATIONS[language].sections;

  return (
    <div className="min-h-screen bg-slate-50 selection:bg-saffron/30 selection:text-saffron">
      <Header language={language} setLanguage={setLanguage} />
      
      <main>
        <Hero language={language} />

        {/* Traditional Destinations */}
        <section id="destinations" className="py-24 px-4 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-saffron font-bold uppercase tracking-widest text-sm">{st.destTitle}</span>
              <h2 className="text-4xl md:text-5xl font-bold font-spiritual mt-2 text-deep-blue">{st.destSub}</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {LOCATIONS.map((loc) => (
                <div key={loc.id} className="group cursor-pointer">
                  <div className="relative h-96 rounded-3xl overflow-hidden shadow-lg transition-all hover:shadow-2xl hover:-translate-y-2">
                    <img src={loc.image} alt={loc.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 p-8 w-full">
                      <h3 className="text-white text-3xl font-bold font-spiritual">{loc.name}</h3>
                      <p className="text-gold font-medium mb-3">{loc.ghat}</p>
                      <a 
                        href={loc.mapUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-white/80 hover:text-white text-xs bg-white/10 backdrop-blur px-3 py-1 rounded-full transition-colors"
                      >
                        📍 View on Google Maps
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Private Events Invitation Section */}
        <section className="py-24 px-4 bg-deep-blue text-white overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M0,50 Q25,30 50,50 T100,50" fill="none" stroke="currentColor" strokeWidth="0.5" />
              <path d="M0,60 Q25,40 50,60 T100,60" fill="none" stroke="currentColor" strokeWidth="0.5" />
            </svg>
          </div>
          <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-gold font-bold uppercase tracking-widest text-sm">Special Occasions</span>
              <h2 className="text-4xl md:text-6xl font-bold font-spiritual mt-4 mb-6">Host Your Sacred Moments</h2>
              <p className="text-slate-300 text-lg mb-8 leading-relaxed">
                From Vedic weddings to private family pujan, the banks of the Ganges offer a divine backdrop for your life's most significant events. We handle everything from priest arrangements to logistics.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10">
                  <h4 className="font-bold text-gold mb-2 text-xl">Vedic Weddings</h4>
                  <p className="text-sm text-slate-400">Complete traditional setup with holy fire rituals and grand arrangements.</p>
                </div>
                <div className="bg-white/5 backdrop-blur-md p-6 rounded-2xl border border-white/10">
                  <h4 className="font-bold text-gold mb-2 text-xl">Spiritual Retreats</h4>
                  <p className="text-sm text-slate-400">Custom sessions for groups including yoga, meditation, and exclusive Aarti.</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1590766940554-634a7ed41450?q=80&w=1000" 
                alt="Traditional Event" 
                className="rounded-3xl shadow-2xl border-4 border-white/10"
              />
              <div className="absolute -bottom-6 -left-6 bg-saffron p-6 rounded-2xl shadow-xl max-w-xs animate-bounce-slow">
                <p className="font-bold text-white text-lg">Book a Private Ghat Slot Today!</p>
              </div>
            </div>
          </div>
        </section>

        {/* Booking & Spiritual Guide Section */}
        <section className="py-24 px-4 bg-slate-50 border-t border-slate-100">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div className="space-y-8">
              <div>
                <span className="text-saffron font-bold uppercase tracking-widest text-sm">{language === Language.EN ? 'Seamless Booking' : 'आसान बुकिंग'}</span>
                <h2 className="text-4xl font-bold font-spiritual mt-2 text-deep-blue leading-tight">{st.bookingTitle}</h2>
                <p className="text-slate-600 mt-4 text-lg">
                  {language === Language.EN 
                    ? 'Enter your details, select your sacred slot, and prepare for a transformative spiritual experience.' 
                    : 'अपना विवरण दर्ज करें, अपना पवित्र स्लॉट चुनें, और एक परिवर्तनकारी आध्यात्मिक अनुभव के लिए तैयार रहें।'}
                </p>
              </div>
              
              <GeminiSpiritualGuide />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 group hover:border-saffron transition-all">
                  <div className="flex items-center space-x-3 mb-4">
                    <span className="text-2xl">📱</span>
                    <h4 className="font-bold text-deep-blue">Direct Call</h4>
                  </div>
                  <p className="text-sm text-slate-500 mb-2">Speak to our coordinator:</p>
                  <a href="tel:+919876543210" className="text-saffron font-bold text-lg hover:underline">+91 98765 43210</a>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 group hover:border-saffron transition-all">
                  <div className="flex items-center space-x-3 mb-4">
                    <span className="text-2xl">✉️</span>
                    <h4 className="font-bold text-deep-blue">Email Us</h4>
                  </div>
                  <p className="text-sm text-slate-500 mb-2">For custom event quotes:</p>
                  <a href="mailto:events@gangaheritage.in" className="text-saffron font-bold hover:underline">events@gangaheritage.in</a>
                </div>
              </div>
            </div>

            <BookingWizard language={language} />
          </div>
        </section>

        {/* FAQ Section */}
        <section id="support" className="py-24 px-4 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold font-spiritual text-center mb-12 text-deep-blue">
               {language === Language.EN ? 'Frequently Asked Questions' : 'अक्सर पूछे जाने वाले प्रश्न'}
            </h2>
            <div className="space-y-4">
              {FAQS[language].map((faq, idx) => (
                <details key={idx} className="group bg-slate-50 rounded-2xl p-6 border border-slate-100 cursor-pointer transition-all hover:bg-slate-100">
                  <summary className="flex justify-between items-center font-bold text-lg text-slate-800 list-none">
                    {faq.q}
                    <span className="text-saffron transition-transform group-open:rotate-180">▼</span>
                  </summary>
                  <p className="mt-4 text-slate-600 leading-relaxed border-t border-slate-200 pt-4">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-deep-blue text-white py-16 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <span className="text-2xl">🪔</span>
              <span className="font-spiritual text-xl font-bold tracking-tight uppercase">Ganga Heritage</span>
            </div>
            <p className="text-slate-400 text-sm">A digital platform dedicated to the preservation and accessibility of riverfront spiritual heritage.</p>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-gold">Explore</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="#" className="hover:text-white">Daily Aarti</a></li>
              <li><a href="#" className="hover:text-white">Vedic Weddings</a></li>
              <li><a href="#" className="hover:text-white">Private Rituals</a></li>
              <li><a href="#" className="hover:text-white">Ashram Stays</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-gold">Organization</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="#" className="hover:text-white">About the Trust</a></li>
              <li><a href="#" className="hover:text-white">Sustainability</a></li>
              <li><a href="#" className="hover:text-white">Charity Work</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-gold">24/7 Helpline</h4>
            <p className="text-xs text-slate-400 mb-2">Emergency Spiritual Support:</p>
            <p className="font-bold text-lg text-saffron">+91 999 000 1111</p>
            <p className="text-xs text-slate-500 mt-4 italic">© 2024 Ganga Aarti Heritage Portal</p>
          </div>
        </div>
      </footer>
      <style>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 4s infinite ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default App;
