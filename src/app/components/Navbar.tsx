import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, HelpCircle, LogIn, User, Phone, X, Menu, ShoppingCart, Mail, Info } from 'lucide-react';
import { format } from 'date-fns';
import { ScreenType } from '../types';
import { Button } from './Button';

interface NavbarProps {
  onNavigate?: (screen: ScreenType) => void;
  isLoggedIn?: boolean;
  onLogout?: () => void;
  cartItemCount?: number;
}

export const Navbar = ({ onNavigate, isLoggedIn, onLogout, cartItemCount = 0 }: NavbarProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showCallModal, setShowCallModal] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(timer);
    };
  }, []);

  return (
    <>
    <motion.header
      className="fixed top-0 left-0 right-0 z-[60] flex justify-center pointer-events-none"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div 
        className={`
          transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]
          pointer-events-auto
          flex items-center justify-between
          ${isScrolled 
            ? 'mt-2 md:mt-4 w-[96%] md:w-auto md:min-w-[700px] max-w-5xl rounded-2xl md:rounded-full bg-white/70 backdrop-blur-xl shadow-lg border border-white/20 py-2 md:py-3 px-4 md:px-6' 
            : 'mt-0 w-full px-4 md:px-6 py-4 md:py-6 bg-transparent'
          }
        `}
      >
        {/* Logo Section */}
        <div className="flex items-center gap-2 md:gap-4 cursor-pointer" onClick={() => onNavigate?.('HOME')}>
          <motion.div 
            className={`font-bold tracking-tight flex flex-col ${isScrolled ? 'text-[#5D4037]' : 'text-white'}`}
            layout
          >
            <h1 className={`${isScrolled ? 'text-xl md:text-2xl' : 'text-2xl md:text-3xl'} leading-none transition-all`}>OHANA</h1>
            <span className={`text-xs md:text-sm font-medium tracking-widest uppercase ${isScrolled ? 'text-[#8D6E63]' : 'text-white/80'}`}>Pizza, Restaurant & Lounge</span>
          </motion.div>
          
          <a 
            href="https://www.google.com/maps/search/Kumasi+Abuakwa" 
            target="_blank" 
            rel="noopener noreferrer"
            className={`
              hidden md:flex items-center gap-2 border-l pl-4 transition-all duration-500 ease-in-out hover:underline
              ${isScrolled ? 'border-[#8D6E63]/30 text-[#5D4037]' : 'border-white/30 text-white drop-shadow-md'}
              ${isScrolled ? 'opacity-0 w-0 overflow-hidden pl-0' : 'opacity-100 w-auto'}
            `}
            onClick={(e) => e.stopPropagation()}
          >
            <MapPin size={18} className={isScrolled ? 'text-[#8D6E63]' : 'text-white/90'} />
            <span className="text-sm font-medium">Kumasi Abuakwa</span>
          </a>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2 md:gap-4">
          <div className={`hidden lg:flex flex-col items-end transition-all duration-300 ${isScrolled ? 'text-[#5D4037] text-xs' : 'text-white text-sm drop-shadow-md'}`}>
            <span className="font-bold">{format(currentTime, 'h:mm a')}</span>
            <span className={`opacity-70 ${isScrolled ? 'hidden' : 'block'}`}>{format(currentTime, 'EEE, MMM d')}</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1 md:gap-2">
            {/* Cart Icon */}
            <button 
              onClick={() => onNavigate?.('CART')}
              className={`relative flex items-center gap-1 md:gap-2 px-2 md:px-3 py-2 rounded-full transition-colors ${isScrolled ? 'hover:bg-[#8D6E63]/10 text-[#5D4037]' : 'hover:bg-white/10 text-white'}`}
              title="View Cart"
            >
              <ShoppingCart size={20} />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#8D6E63] text-white text-xs font-bold rounded-full flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </button>

            <button 
              onClick={() => onNavigate?.('ABOUT')}
              className={`flex items-center gap-1 md:gap-2 px-2 md:px-3 py-2 rounded-full transition-colors ${isScrolled ? 'hover:bg-[#8D6E63]/10 text-[#5D4037]' : 'hover:bg-white/10 text-white'}`}
            >
              <span className={`font-medium text-xs md:text-sm`}>About</span>
            </button>

            <button 
              onClick={() => onNavigate?.('CONTACT')}
              className={`flex items-center gap-1 md:gap-2 px-2 md:px-3 py-2 rounded-full transition-colors ${isScrolled ? 'hover:bg-[#8D6E63]/10 text-[#5D4037]' : 'hover:bg-white/10 text-white'}`}
            >
              <span className={`font-medium text-xs md:text-sm`}>Contact</span>
            </button>

            <button 
              onClick={() => setShowCallModal(true)}
              className={`flex items-center gap-1 md:gap-2 px-2 md:px-3 py-2 rounded-full transition-colors ${isScrolled ? 'hover:bg-[#8D6E63]/10 text-[#5D4037]' : 'hover:bg-white/10 text-white'}`}
              title="Call to Order"
            >
              <Phone size={18} className="md:w-5 md:h-5" />
              <span className={`hidden lg:inline font-medium text-xs md:text-sm`}>Call to Order</span>
            </button>
            
            <button 
              onClick={() => onNavigate?.('HELP')}
              className={`flex items-center gap-1 md:gap-2 px-2 md:px-3 py-2 rounded-full transition-colors ${isScrolled ? 'hover:bg-[#8D6E63]/10 text-[#5D4037]' : 'hover:bg-white/10 text-white'}`}
            >
              <HelpCircle size={18} className="md:w-5 md:h-5" />
              <span className={`hidden sm:inline font-medium text-xs md:text-sm`}>Help</span>
            </button>

            {isLoggedIn ? (
              <button 
                onClick={() => onNavigate?.('DASHBOARD')}
                className={`flex items-center gap-1 md:gap-2 px-2 md:px-3 py-2 rounded-full transition-colors ${isScrolled ? 'hover:bg-[#8D6E63]/10 text-[#5D4037]' : 'hover:bg-white/10 text-white'}`}
              >
                <div className={`w-7 h-7 md:w-8 md:h-8 rounded-full flex items-center justify-center border ${isScrolled ? 'bg-[#8D6E63]/20 border-[#8D6E63]/30' : 'bg-white/20 border-white/30'}`}>
                   <User size={14} className="md:w-4 md:h-4" />
                </div>
                <span className={`hidden sm:inline font-medium text-xs md:text-sm`}>Kwame</span>
              </button>
            ) : (
               <div className="flex items-center gap-1 md:gap-2">
                 <button 
                  onClick={() => onNavigate?.('SIGN_IN')}
                  className={`flex items-center gap-1 px-3 md:px-4 py-1.5 md:py-2 rounded-full font-medium transition-colors text-xs md:text-sm ${isScrolled ? 'text-[#5D4037] hover:bg-[#8D6E63]/10' : 'text-white hover:bg-white/10'}`}
                 >
                   Sign In
                 </button>
                 <button 
                  onClick={() => onNavigate?.('REGISTER')}
                  className={`hidden sm:flex items-center gap-1 px-3 md:px-4 py-1.5 md:py-2 rounded-full font-medium transition-colors text-xs md:text-sm ${isScrolled ? 'bg-[#8D6E63] text-white hover:bg-[#795548]' : 'bg-white text-[#5D4037] hover:bg-[#FDFBF7]'}`}
                 >
                   Register
                 </button>
               </div>
            )}
          </div>

          {/* Mobile Hamburger Menu */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden p-2 rounded-full transition-colors ${isScrolled ? 'hover:bg-[#8D6E63]/10 text-[#5D4037]' : 'hover:bg-white/10 text-white'}`}
            aria-label="Menu"
          >
            <Menu size={24} />
          </button>
        </div>
      </div>
    </motion.header>

    {/* Call to Order Modal */}
    <AnimatePresence>
      {showCallModal && (
        <div 
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={() => setShowCallModal(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.2 }}
            className="bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-gradient-to-br from-[#8D6E63] to-[#5D4037] p-8 text-white">
              <button
                onClick={() => setShowCallModal(false)}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/20 transition-colors"
                aria-label="Close"
              >
                <X size={20} />
              </button>
              <div className="flex items-center gap-4 mb-2">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center">
                  <Phone size={32} />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">Call to Order</h2>
                  <p className="text-white/80 text-sm">We're here to help!</p>
                </div>
              </div>
            </div>

            <div className="p-8">
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-[#8D6E63] font-medium mb-2">Main Line</p>
                  <a
                    href="tel:+233123456789"
                    className="flex items-center justify-between p-4 bg-[#FDFBF7] rounded-xl hover:bg-[#8D6E63]/10 transition-colors group"
                  >
                    <div>
                      <p className="font-bold text-[#3E2723] text-lg">+233 123 456 789</p>
                      <p className="text-sm text-[#8D6E63]">For orders & reservations</p>
                    </div>
                    <Phone className="text-[#8D6E63] group-hover:scale-110 transition-transform" size={24} />
                  </a>
                </div>

                <div>
                  <p className="text-sm text-[#8D6E63] font-medium mb-2">WhatsApp</p>
                  <a
                    href="https://wa.me/233123456789?text=Hi%2C%20I%27d%20like%20to%20place%20an%20order"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-4 bg-[#FDFBF7] rounded-xl hover:bg-[#8D6E63]/10 transition-colors group"
                  >
                    <div>
                      <p className="font-bold text-[#3E2723] text-lg">Message Us</p>
                      <p className="text-sm text-[#8D6E63]">Quick response via WhatsApp</p>
                    </div>
                    <svg className="text-[#8D6E63] group-hover:scale-110 transition-transform" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                    </svg>
                  </a>
                </div>

                <div className="pt-4 border-t border-[#D7CCC8]">
                  <p className="text-sm text-[#8D6E63] mb-2">
                    <span className="font-bold">Hours:</span> Mon-Sun, 11:00 AM - 10:00 PM
                  </p>
                  <p className="text-xs text-[#8D6E63]/70">
                    Average response time: 2-5 minutes
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <Button
                  variant="outline"
                  fullWidth
                  onClick={() => setShowCallModal(false)}
                >
                  Close
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>

    {/* Mobile Menu */}
    <AnimatePresence>
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] md:hidden"
        >
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          
          {/* Menu Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="absolute right-0 top-0 bottom-0 w-[80%] max-w-sm bg-white shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-br from-[#8D6E63] to-[#5D4037] p-6 text-white flex-shrink-0">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-bold">OHANA</h2>
                  <p className="text-sm text-white/80">Pizza, Restaurant & Lounge</p>
                </div>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 rounded-full hover:bg-white/20 transition-colors"
                >
                  <X size={24} />
                </button>
              </div>
              <div className="text-sm">
                <p className="font-medium">{format(currentTime, 'h:mm a')}</p>
                <p className="text-white/70">{format(currentTime, 'EEE, MMM d, yyyy')}</p>
              </div>
            </div>

            {/* Menu Items - Scrollable */}
            <div className="flex-1 overflow-y-auto overscroll-contain p-6 space-y-2">
              <button
                onClick={() => {
                  onNavigate?.('HOME');
                  setIsMobileMenuOpen(false);
                }}
                className="w-full flex items-center gap-3 p-4 rounded-xl hover:bg-[#8D6E63]/10 transition-colors text-left"
              >
                <div className="w-10 h-10 rounded-full bg-[#8D6E63]/20 flex items-center justify-center">
                  <svg className="w-5 h-5 text-[#8D6E63]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-[#3E2723]">Home</p>
                  <p className="text-xs text-[#8D6E63]">Back to main page</p>
                </div>
              </button>

              <button
                onClick={() => {
                  onNavigate?.('MENU');
                  setIsMobileMenuOpen(false);
                }}
                className="w-full flex items-center gap-3 p-4 rounded-xl hover:bg-[#8D6E63]/10 transition-colors text-left"
              >
                <div className="w-10 h-10 rounded-full bg-[#8D6E63]/20 flex items-center justify-center">
                  <svg className="w-5 h-5 text-[#8D6E63]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-[#3E2723]">Menu</p>
                  <p className="text-xs text-[#8D6E63]">Browse our offerings</p>
                </div>
              </button>

              <button
                onClick={() => {
                  onNavigate?.('CART');
                  setIsMobileMenuOpen(false);
                }}
                className="w-full flex items-center gap-3 p-4 rounded-xl hover:bg-[#8D6E63]/10 transition-colors text-left relative"
              >
                <div className="w-10 h-10 rounded-full bg-[#8D6E63]/20 flex items-center justify-center relative">
                  <ShoppingCart className="w-5 h-5 text-[#8D6E63]" />
                  {cartItemCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#8D6E63] text-white text-xs font-bold rounded-full flex items-center justify-center">
                      {cartItemCount}
                    </span>
                  )}
                </div>
                <div>
                  <p className="font-semibold text-[#3E2723]">My Cart</p>
                  <p className="text-xs text-[#8D6E63]">{cartItemCount} {cartItemCount === 1 ? 'item' : 'items'}</p>
                </div>
              </button>

              <button
                onClick={() => {
                  setShowCallModal(true);
                  setIsMobileMenuOpen(false);
                }}
                className="w-full flex items-center gap-3 p-4 rounded-xl hover:bg-[#8D6E63]/10 transition-colors text-left"
              >
                <div className="w-10 h-10 rounded-full bg-[#8D6E63]/20 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-[#8D6E63]" />
                </div>
                <div>
                  <p className="font-semibold text-[#3E2723]">Call to Order</p>
                  <p className="text-xs text-[#8D6E63]">+233 123 456 789</p>
                </div>
              </button>

              <button
                onClick={() => {
                  onNavigate?.('RESERVATION');
                  setIsMobileMenuOpen(false);
                }}
                className="w-full flex items-center gap-3 p-4 rounded-xl hover:bg-[#8D6E63]/10 transition-colors text-left"
              >
                <div className="w-10 h-10 rounded-full bg-[#8D6E63]/20 flex items-center justify-center">
                  <svg className="w-5 h-5 text-[#8D6E63]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-[#3E2723]">Reservations</p>
                  <p className="text-xs text-[#8D6E63]">Book a table</p>
                </div>
              </button>

              <button
                onClick={() => {
                  onNavigate?.('ABOUT');
                  setIsMobileMenuOpen(false);
                }}
                className="w-full flex items-center gap-3 p-4 rounded-xl hover:bg-[#8D6E63]/10 transition-colors text-left"
              >
                <div className="w-10 h-10 rounded-full bg-[#8D6E63]/20 flex items-center justify-center">
                  <svg className="w-5 h-5 text-[#8D6E63]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-[#3E2723]">About Us</p>
                  <p className="text-xs text-[#8D6E63]">Our story</p>
                </div>
              </button>

              <button
                onClick={() => {
                  onNavigate?.('CONTACT');
                  setIsMobileMenuOpen(false);
                }}
                className="w-full flex items-center gap-3 p-4 rounded-xl hover:bg-[#8D6E63]/10 transition-colors text-left"
              >
                <div className="w-10 h-10 rounded-full bg-[#8D6E63]/20 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-[#8D6E63]" />
                </div>
                <div>
                  <p className="font-semibold text-[#3E2723]">Contact Us</p>
                  <p className="text-xs text-[#8D6E63]">Get in touch</p>
                </div>
              </button>

              <button
                onClick={() => {
                  onNavigate?.('HELP');
                  setIsMobileMenuOpen(false);
                }}
                className="w-full flex items-center gap-3 p-4 rounded-xl hover:bg-[#8D6E63]/10 transition-colors text-left"
              >
                <div className="w-10 h-10 rounded-full bg-[#8D6E63]/20 flex items-center justify-center">
                  <HelpCircle className="w-5 h-5 text-[#8D6E63]" />
                </div>
                <div>
                  <p className="font-semibold text-[#3E2723]">Help & Support</p>
                  <p className="text-xs text-[#8D6E63]">Get assistance</p>
                </div>
              </button>

              <div className="pt-4 border-t border-[#D7CCC8]">
                {isLoggedIn ? (
                  <button
                    onClick={() => {
                      onNavigate?.('DASHBOARD');
                      setIsMobileMenuOpen(false);
                    }}
                    className="w-full flex items-center gap-3 p-4 rounded-xl hover:bg-[#8D6E63]/10 transition-colors text-left"
                  >
                    <div className="w-10 h-10 rounded-full bg-[#8D6E63]/20 flex items-center justify-center">
                      <User className="w-5 h-5 text-[#8D6E63]" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#3E2723]">My Account</p>
                      <p className="text-xs text-[#8D6E63]">Kwame</p>
                    </div>
                  </button>
                ) : (
                  <div className="space-y-2">
                    <button
                      onClick={() => {
                        onNavigate?.('SIGN_IN');
                        setIsMobileMenuOpen(false);
                      }}
                      className="w-full px-4 py-3 rounded-xl font-semibold text-[#8D6E63] border-2 border-[#8D6E63] hover:bg-[#8D6E63]/10 transition-colors"
                    >
                      Sign In
                    </button>
                    <button
                      onClick={() => {
                        onNavigate?.('REGISTER');
                        setIsMobileMenuOpen(false);
                      }}
                      className="w-full px-4 py-3 rounded-xl font-semibold text-white bg-[#8D6E63] hover:bg-[#795548] transition-colors"
                    >
                      Register
                    </button>
                  </div>
                )}
              </div>

              <div className="pt-4 pb-6">
                <a
                  href="https://www.google.com/maps/search/Kumasi+Abuakwa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-[#8D6E63] hover:underline"
                >
                  <MapPin size={16} />
                  <span>Kumasi Abuakwa, Ashanti Region</span>
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
    </>
  );
};
