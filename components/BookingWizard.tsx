
import React, { useState, useEffect } from 'react';
import { LOCATIONS, TICKET_OPTIONS, FESTIVALS, TRANSLATIONS } from '../constants';
import { LocationType, BookingDetails, Language, TicketType } from '../types';

interface BookingWizardProps {
  language: Language;
}

const BookingWizard: React.FC<BookingWizardProps> = ({ language }) => {
  const [step, setStep] = useState(1);
  const [booking, setBooking] = useState<BookingDetails>({
    location: 'Varanasi',
    date: new Date().toISOString().split('T')[0],
    ticketType: 'Free Entry',
    quantity: 1,
    totalPrice: 0,
    customerName: '',
    customerEmail: '',
    customerPhone: ''
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [showQR, setShowQR] = useState(false);
  const [bookedSlots, setBookedSlots] = useState<string[]>([]);

  // Load simulated booked slots from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('ganga_booked_slots');
    if (saved) setBookedSlots(JSON.parse(saved));
  }, []);

  const t = TRANSLATIONS[language].booking;

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);

  const handleBookingChange = (field: keyof BookingDetails, value: any) => {
    setBooking(prev => {
      const updated = { ...prev, [field]: value };
      if (field === 'ticketType' || field === 'quantity') {
        const ticket = TICKET_OPTIONS.find(t => t.type === updated.ticketType);
        updated.totalPrice = (ticket?.price || 0) * updated.quantity;
      }
      return updated;
    });
  };

  const currentFestival = FESTIVALS.find(f => f.date === booking.date);
  const selectedTicket = TICKET_OPTIONS.find(opt => opt.type === booking.ticketType);
  
  // Slot unique ID: Location-Date-Type (if exclusive)
  const currentSlotId = `${booking.location}-${booking.date}-${booking.ticketType}`;
  const isSlotUnavailable = selectedTicket?.isExclusive && bookedSlots.includes(currentSlotId);

  const handlePayment = () => {
    if (selectedTicket?.isExclusive && isSlotUnavailable) return;
    
    setIsProcessing(true);
    setTimeout(() => {
      if (selectedTicket?.isExclusive) {
        const newSlots = [...bookedSlots, currentSlotId];
        setBookedSlots(newSlots);
        localStorage.setItem('ganga_booked_slots', JSON.stringify(newSlots));
      }
      setIsProcessing(false);
      setIsConfirmed(true);
    }, 2000);
  };

  const isFormValid = () => {
    if (step === 4) {
      return booking.customerName && booking.customerEmail && booking.customerPhone;
    }
    return true;
  };

  if (isConfirmed) {
    return (
      <div className="bg-white rounded-3xl p-8 shadow-2xl border-t-8 border-green-500 text-center animate-fade-in">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="text-3xl">🪔</span>
        </div>
        <h2 className="text-3xl font-bold text-deep-blue mb-2 font-spiritual">
          {language === Language.EN ? 'Success! Divine Ritual Booked' : 'सफल! दिव्य अनुष्ठान बुक किया गया'}
        </h2>
        <p className="text-slate-600 mb-6">
          {language === Language.EN 
            ? `Namaste ${booking.customerName}. Your ${booking.ticketType} at ${booking.location} is confirmed.` 
            : `नमस्ते ${booking.customerName}। ${booking.location} पर आपका ${booking.ticketType} सुनिश्चित है।`}
        </p>
        <div className="bg-slate-50 rounded-xl p-6 text-left space-y-3 mb-8 border border-slate-100">
          <div className="flex justify-between">
            <span className="text-slate-500">Booking ID:</span>
            <span className="font-mono font-bold">#GHA-{Math.floor(Math.random() * 90000) + 10000}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Date:</span>
            <span className="font-semibold">{booking.date}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Contact:</span>
            <span className="font-semibold">{booking.customerPhone}</span>
          </div>
          <div className="border-t border-slate-200 pt-3 flex justify-between">
            <span className="text-slate-500 font-bold uppercase text-xs">Total Amount</span>
            <span className="font-bold text-saffron text-xl">₹{booking.totalPrice}</span>
          </div>
        </div>
        <div className="p-4 bg-orange-50 rounded-xl text-sm text-orange-800 mb-6 border border-orange-100">
          Our spiritual coordinator will contact you at <strong>{booking.customerEmail}</strong> shortly.
        </div>
        <button 
          onClick={() => {setIsConfirmed(false); setStep(1); setShowQR(false);}}
          className="w-full bg-deep-blue text-white py-4 rounded-xl font-bold shadow-lg hover:bg-slate-800 transition-all"
        >
          Book Another Experience
        </button>
      </div>
    );
  }

  return (
    <div id="booking" className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100 min-h-[580px] flex flex-col">
      <div className="flex h-2 bg-slate-100">
        <div className="transition-all duration-500 bg-saffron" style={{ width: `${(step / 5) * 100}%` }}></div>
      </div>

      <div className="p-8 flex-1">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-deep-blue font-spiritual">
            {step === 1 && t.loc}
            {step === 2 && t.date}
            {step === 3 && t.ticket}
            {step === 4 && t.contact}
            {step === 5 && t.pay}
          </h2>
          <span className="text-sm font-bold text-slate-400">{step}/5</span>
        </div>

        {step === 1 && (
          <div className="grid gap-4">
            {LOCATIONS.map((loc) => (
              <button
                key={loc.id}
                onClick={() => { handleBookingChange('location', loc.id); nextStep(); }}
                className={`w-full flex items-center p-4 rounded-2xl border-2 transition-all group ${
                  booking.location === loc.id ? 'border-saffron bg-orange-50 shadow-md' : 'border-slate-100 hover:border-orange-200'
                }`}
              >
                <img src={loc.image} alt={loc.name} className="w-16 h-16 rounded-xl object-cover mr-4 shadow-sm" />
                <div className="text-left">
                  <h3 className="font-bold text-lg text-deep-blue">{loc.name}</h3>
                  <p className="text-slate-500 text-sm">{loc.ghat}</p>
                </div>
              </button>
            ))}
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-slate-500 mb-2 uppercase">Select Your Date</label>
              <input 
                type="date" 
                value={booking.date}
                onChange={(e) => handleBookingChange('date', e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="w-full p-4 rounded-xl border-2 border-slate-100 outline-none focus:border-saffron text-lg"
              />
              {currentFestival && (
                <div className="mt-4 p-4 bg-gold/10 text-orange-900 rounded-xl flex items-center text-sm font-bold border border-gold/20 shadow-sm">
                  <span className="mr-2 text-xl">🎆</span>
                  <div>
                    <p>{language === Language.EN ? 'Special Festival' : 'विशेष त्यौहार'}</p>
                    <p className="text-xs font-normal opacity-80">{language === Language.EN ? currentFestival.name : currentFestival.nameHi}</p>
                  </div>
                </div>
              )}
            </div>
            <div className="flex space-x-4">
              <button onClick={prevStep} className="flex-1 py-4 border-2 border-slate-100 rounded-xl font-bold hover:bg-slate-50">Back</button>
              <button onClick={nextStep} className="flex-[2] py-4 bg-saffron text-white rounded-xl font-bold shadow-lg hover:bg-orange-600 transition-colors">Confirm Date</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <div className="mb-4">
               <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Select Experience</span>
            </div>
            <div className="grid gap-3">
              {TICKET_OPTIONS.map((opt) => (
                <button
                  key={opt.type}
                  onClick={() => { handleBookingChange('ticketType', opt.type); nextStep(); }}
                  className={`w-full p-4 rounded-2xl border-2 text-left transition-all ${
                    booking.ticketType === opt.type ? 'border-saffron bg-orange-50 shadow-sm' : 'border-slate-100 hover:border-orange-200'
                  }`}
                >
                  <div className="flex justify-between items-center mb-1">
                    <h3 className="font-bold text-md text-deep-blue">{opt.type}</h3>
                    <span className="font-bold text-saffron">{opt.price > 0 ? `₹${opt.price}` : 'FREE'}</span>
                  </div>
                  <div className="text-[10px] text-slate-500 flex flex-wrap gap-1">
                    {opt.isExclusive && <span className="bg-red-100 text-red-700 px-2 py-0.5 rounded-full font-bold">EXCLUSIVE SLOT</span>}
                    {opt.benefits.slice(0, 3).map(b => <span key={b} className="bg-slate-100 px-2 py-0.5 rounded-full">✓ {b}</span>)}
                  </div>
                </button>
              ))}
            </div>
            <button onClick={prevStep} className="w-full py-2 text-slate-400 text-sm font-bold mt-2">Change Date</button>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-5 animate-fade-in">
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1 uppercase">Full Name</label>
                <input 
                  type="text" 
                  placeholder="Your Name"
                  value={booking.customerName}
                  onChange={(e) => handleBookingChange('customerName', e.target.value)}
                  className="w-full p-3 rounded-xl border-2 border-slate-100 focus:border-saffron outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1 uppercase">Email Address</label>
                <input 
                  type="email" 
                  placeholder="email@example.com"
                  value={booking.customerEmail}
                  onChange={(e) => handleBookingChange('customerEmail', e.target.value)}
                  className="w-full p-3 rounded-xl border-2 border-slate-100 focus:border-saffron outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1 uppercase">Mobile Number</label>
                <input 
                  type="tel" 
                  placeholder="+91 XXXXX XXXXX"
                  value={booking.customerPhone}
                  onChange={(e) => handleBookingChange('customerPhone', e.target.value)}
                  className="w-full p-3 rounded-xl border-2 border-slate-100 focus:border-saffron outline-none"
                />
              </div>
            </div>
            <div className="flex space-x-4">
              <button onClick={prevStep} className="flex-1 py-4 border-2 border-slate-100 rounded-xl font-bold">Back</button>
              <button 
                onClick={nextStep} 
                disabled={!isFormValid()}
                className="flex-[2] py-4 bg-saffron text-white rounded-xl font-bold shadow-lg hover:bg-orange-600 disabled:opacity-50"
              >
                Proceed to Payment
              </button>
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="space-y-6">
            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
              <div className="flex justify-between items-center mb-3">
                <span className="text-slate-500 font-medium">Selected Experience</span>
                <span className="font-bold text-deep-blue">{booking.ticketType}</span>
              </div>
              <div className="flex justify-between items-center mb-3">
                <span className="text-slate-500 font-medium">Quantity</span>
                <div className="flex items-center space-x-4">
                   <button onClick={() => handleBookingChange('quantity', Math.max(1, booking.quantity - 1))} className="w-8 h-8 rounded-full bg-white shadow-sm border border-slate-200">-</button>
                   <span className="font-bold">{booking.quantity}</span>
                   <button onClick={() => handleBookingChange('quantity', booking.quantity + 1)} className="w-8 h-8 rounded-full bg-white shadow-sm border border-slate-200">+</button>
                </div>
              </div>
              <div className="flex justify-between font-bold text-2xl border-t border-slate-200 pt-4 mt-2">
                <span>Payable Total</span>
                <span className="text-saffron">₹{booking.totalPrice}</span>
              </div>
            </div>

            {isSlotUnavailable ? (
              <div className="p-4 bg-red-50 text-red-700 rounded-xl border border-red-200 text-center animate-pulse">
                <p className="font-bold text-sm">Slot Already Booked!</p>
                <p className="text-xs">This exclusive slot for {booking.location} on {booking.date} is already taken. Please choose another date or location.</p>
                <button onClick={() => setStep(2)} className="mt-3 text-xs underline font-bold">Change Booking Details</button>
              </div>
            ) : (
              <div className="space-y-3">
                <button 
                  onClick={() => setShowQR(!showQR)}
                  className="w-full p-4 rounded-xl border-2 border-slate-100 hover:border-saffron flex items-center justify-center space-x-2 font-bold transition-all"
                >
                  <span className="text-xl">📲</span>
                  <span>{showQR ? 'Hide QR Code' : 'Pay via QR (UPI)'}</span>
                </button>
                
                {showQR && (
                  <div className="flex flex-col items-center bg-white p-6 rounded-2xl border-2 border-dashed border-gold animate-fade-in shadow-inner">
                    <img 
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=upi://pay?pa=gangaheritage@bank&am=${booking.totalPrice}&tn=Booking-${booking.location}`} 
                      alt="UPI QR" 
                      className="w-40 h-40 mb-3"
                    />
                    <p className="text-[10px] text-slate-400 tracking-widest uppercase">Scan to Pay securely with UPI</p>
                  </div>
                )}

                <button 
                  onClick={handlePayment}
                  disabled={isProcessing}
                  className="w-full py-5 bg-saffron text-white rounded-2xl font-bold shadow-xl disabled:bg-slate-300 hover:bg-orange-600 transition-all transform active:scale-95"
                >
                  {isProcessing ? 'Processing Divine Payment...' : `Complete Booking ₹${booking.totalPrice}`}
                </button>
                <button onClick={prevStep} className="w-full text-sm text-slate-400 font-bold">Back to Contact Details</button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default BookingWizard;
