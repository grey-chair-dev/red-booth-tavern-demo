
import React, { useState } from 'react';
import { Instagram, Facebook, Twitter, CheckCircle2 } from 'lucide-react';
import { Page } from '../App';
import { SITE } from '../site';
import Logo from './Logo';

interface FooterProps {
  onNavigate: (page: Page) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setSubscribed(true);
  };

  return (
    <footer id="contact" className="bg-white text-navy pt-12 sm:pt-20 pb-8 sm:pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-12 mb-12 sm:mb-16">
          <div className="space-y-6">
            <button 
              onClick={() => onNavigate('home')}
              className="rounded-sm inline-block"
            >
              <Logo size="lg" />
            </button>
            <div className="text-navy/70 font-bold space-y-1">
              <p>123 Over-The-Rhine St</p>
              <p>Cincinnati, OH 45202</p>
              <p className="pt-4 font-black text-navy">(513) 555-0123</p>
            </div>
            <div className="flex gap-4">
              <a href="#" className="text-navy hover:text-sand" aria-label="Instagram"><Instagram size={20} /></a>
              <a href="#" className="text-navy hover:text-sand" aria-label="Facebook"><Facebook size={20} /></a>
              <a href="#" className="text-navy hover:text-sand" aria-label="Twitter"><Twitter size={20} /></a>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <h4 className="font-black uppercase text-xs tracking-widest text-sand">Join Our Rewards</h4>
            <p className="text-navy/70 font-bold">Earn $5 off every 100 points. Get specials delivered to your inbox.</p>
            
            {subscribed ? (
              <div className="flex items-center gap-3 text-sand font-black uppercase text-xs tracking-widest bg-navy/5 p-4 border border-navy/10">
                <CheckCircle2 size={18} /> You're on the list.
              </div>
            ) : (
              <form className="flex flex-col sm:flex-row gap-2 sm:gap-0" onSubmit={handleSubscribe}>
                <input
                  type="email"
                  placeholder="Email Address"
                  className="bg-navy/5 border border-navy/20 px-4 py-3 text-navy focus:outline-none focus:border-sand flex-grow placeholder:text-navy/30 min-h-[48px] w-full"
                  required
                />
                <button
                  type="submit"
                  className="bg-sand text-navy px-8 py-3 font-black uppercase text-xs tracking-widest hover:bg-navy hover:text-white transition-all min-h-[48px] sm:shrink-0"
                >
                  Join
                </button>
              </form>
            )}
          </div>

          <div className="space-y-6">
            <h4 className="font-black uppercase text-xs tracking-widest text-sand">Quick Links</h4>
            <ul className="grid grid-cols-2 sm:grid-cols-1 gap-x-4 gap-y-3 font-bold text-xs uppercase tracking-widest">
              <li><button onClick={() => onNavigate('menu')} className="text-navy hover:text-sand text-left uppercase">Menu</button></li>
              <li><button onClick={() => onNavigate('order')} className="text-navy hover:text-sand text-left uppercase">Order Online</button></li>
              <li><button onClick={() => onNavigate('events')} className="text-navy hover:text-sand text-left uppercase">Events</button></li>
              <li><button onClick={() => onNavigate('location')} className="text-navy hover:text-sand text-left uppercase">Location</button></li>
              <li><button onClick={() => onNavigate('contact')} className="text-navy hover:text-sand text-left uppercase">Contact</button></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-navy/10 pt-10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-navy/40 text-xs font-bold text-center md:text-left">
            &copy; {new Date().getFullYear()} {SITE.name}. Demo site — not a real business.
          </p>
          <p className="text-navy/40 text-xs font-bold text-center md:text-right">
            Built by{' '}
            <a
              href={SITE.greyChairUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-navy/60 hover:text-sand transition-colors underline underline-offset-2"
            >
              Grey Chair Digital
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
