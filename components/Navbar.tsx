
import React, { useState, useEffect } from 'react';
import { Menu as MenuIcon, X } from 'lucide-react';
import { Page } from '../App';
import Logo from './Logo';

interface NavbarProps {
  onNavigate: (page: Page) => void;
  currentPage: Page;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentPage }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: 'Menu', action: () => onNavigate('menu') },
    { name: 'Events', action: () => onNavigate('events') },
    { name: 'Location & Hours', action: () => onNavigate('location') },
    { name: 'Contact', action: () => onNavigate('contact') },
  ];

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <nav className="sticky-nav bg-white text-navy shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <div className="flex-shrink min-w-0">
            <button 
              onClick={() => onNavigate('home')} 
              className="flex items-center group py-2 min-h-[44px]"
              aria-label="Go to Home"
            >
              <Logo size="sm" />
            </button>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={item.action}
                className={`text-xs font-bold tracking-widest uppercase text-navy hover:text-sand transition-colors min-h-[44px] ${
                  (item.name === 'Menu' && currentPage === 'menu') ||
                  (item.name === 'Events' && currentPage === 'events') ||
                  (item.name === 'Location & Hours' && currentPage === 'location') ||
                  (item.name === 'Contact' && currentPage === 'contact') ? 'text-sand' : ''
                }`}
              >
                {item.name}
              </button>
            ))}
            <button
              onClick={() => onNavigate('order')}
              className={`px-6 py-2.5 font-black text-xs uppercase tracking-widest transition-all min-h-[44px] ${
                currentPage === 'order' ? 'bg-navy text-white' : 'bg-sand text-navy hover:bg-navy hover:text-white'
              }`}
            >
              Order Online
            </button>
          </div>

          <div className="md:hidden flex items-center gap-1">
            <button
              onClick={() => onNavigate('order')}
              className="px-3 py-2 bg-sand text-navy font-black text-[10px] uppercase tracking-wider min-h-[44px] min-w-[44px]"
              aria-label="Order Online"
            >
              Order
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-navy min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={26} /> : <MenuIcon size={26} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t border-navy/10 px-4 pt-2 pb-6 space-y-1 max-h-[calc(100dvh-4rem)] overflow-y-auto">
          {navItems.map((item) => (
            <button
              key={item.name}
              onClick={() => { item.action?.(); setIsOpen(false); }}
              className="block w-full text-left px-3 py-4 text-base font-black uppercase text-navy border-b border-navy/10 min-h-[48px]"
            >
              {item.name}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
