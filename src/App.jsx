import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import FleetGrid from './components/FleetGrid';
import Routes from './components/Routes';
import BookingForm from './components/BookingForm';
import Footer from './components/Footer';

function App() {
  const [currentCity, setCity] = useState('miami');
  const [currency, setCurrency] = useState('USD');
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedBoat, setSelectedBoat] = useState(null);

  // Smart Currency Switching
  const [lastCity, setLastCity] = useState(currentCity);

  if (currentCity !== lastCity) {
    setLastCity(currentCity);
    if (['vancouver', 'toronto'].includes(currentCity)) {
      setCurrency('CAD');
    } else {
      setCurrency('USD');
    }
  }

  const handleBook = (boat) => {
    setSelectedBoat(boat);
    setIsBookingOpen(true);
  };

  const openBooking = () => {
    setSelectedBoat(null);
    setIsBookingOpen(true);
  };

  return (
    <div className="bg-slate-50 min-h-screen font-sans text-navy">
      <Header currency={currency} setCurrency={setCurrency} onBookNow={openBooking} />

      <main>
        <Hero currentCity={currentCity} setCity={setCity} />

        <section id="fleet" className="py-24 px-6 max-w-7xl mx-auto relative z-20 -mt-20">
          <div className="text-center mb-16">
            <h2 className="inline-block text-4xl font-serif font-bold text-navy mb-4 relative">
              Our Elite Fleet
              <span className="absolute -bottom-2 left-1/4 right-1/4 h-1 bg-gold rounded-full"></span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto mt-4 text-lg">
              Choose from our curated selection of luxury vessels available in <span className="font-semibold text-navy capitalize">{currentCity}</span>.
            </p>
          </div>

          <FleetGrid currency={currency} onBook={handleBook} />
        </section>

        <section id="routes" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <Routes currentCity={currentCity} />
          </div>
        </section>
      </main>

      <Footer />

      <BookingForm
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        preselectedCity={currentCity}
        preselectedBoat={selectedBoat}
        currency={currency}
      />
    </div>
  );
}

export default App;
