import React, { useState, useEffect } from 'react';

export default function Header({ currency, setCurrency, onBookNow }) {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled
                ? 'bg-white/80 backdrop-blur-md shadow-sm border-b border-chrome'
                : 'bg-transparent text-white'
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                {/* Logo */}
                <div className={`text-2xl font-serif font-bold tracking-tighter ${scrolled ? 'text-navy' : 'text-white'}`}>
                    YACHT<span className="text-gold">PRIME</span>
                </div>

                {/* Desktop Nav */}
                <nav className={`hidden md:flex space-x-8 font-medium ${scrolled ? 'text-navy/80' : 'text-white/90'}`}>
                    <a href="#fleet" className="hover:text-gold transition-colors">Our Fleet</a>
                    <a href="#routes" className="hover:text-gold transition-colors">Destinations</a>
                    <a href="#" className="hover:text-gold transition-colors">About</a>
                </nav>

                {/* Actions */}
                <div className="flex items-center space-x-4">
                    <div className={`flex items-center rounded-full border p-0.5 ${scrolled ? 'border-navy/20 bg-navy/5' : 'border-white/30 bg-white/10'}`}>
                        <button
                            onClick={() => setCurrency('USD')}
                            className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${currency === 'USD'
                                ? (scrolled ? 'bg-navy text-white shadow-sm' : 'bg-white text-navy shadow-sm')
                                : 'opacity-60 hover:opacity-100'}`}
                        >
                            USD
                        </button>
                        <button
                            onClick={() => setCurrency('CAD')}
                            className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${currency === 'CAD'
                                ? (scrolled ? 'bg-navy text-white shadow-sm' : 'bg-white text-navy shadow-sm')
                                : 'opacity-60 hover:opacity-100'}`}
                        >
                            CAD
                        </button>
                    </div>

                    <button
                        onClick={onBookNow}
                        className="bg-gold hover:bg-gold-dark text-white px-6 py-2.5 rounded-sm font-semibold shadow-lg hover:shadow-gold/50 transition-all transform hover:-translate-y-0.5"
                    >
                        Book Now
                    </button>
                </div>
            </div>
        </header>
    );
}
