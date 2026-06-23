
import React from 'react';
import { Phone, ShoppingBag } from 'lucide-react';
import { Page } from '../App';

interface MobileFloatingCallProps {
  onNavigate: (page: Page) => void;
  hidden?: boolean;
}

const MobileFloatingCall: React.FC<MobileFloatingCallProps> = ({ onNavigate, hidden }) => {
  if (hidden) return null;

  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-[100] px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-2 bg-gradient-to-t from-cream via-cream/95 to-transparent pointer-events-none">
      <div className="w-full max-w-sm mx-auto flex gap-2 pointer-events-auto">
        <a
          href="tel:5135550123"
          className="flex-1 flex items-center justify-center gap-2 bg-white text-navy border-2 border-navy py-3.5 px-3 rounded-full shadow-xl font-bold uppercase tracking-wide text-[10px] sm:text-xs min-h-[48px]"
          aria-label="Call to Order"
        >
          <Phone size={16} className="shrink-0" />
          <span className="truncate">Call</span>
        </a>
        <button
          onClick={() => onNavigate('order')}
          className="flex-1 flex items-center justify-center gap-2 bg-sand text-navy py-3.5 px-3 rounded-full shadow-xl font-bold uppercase tracking-wide text-[10px] sm:text-xs min-h-[48px]"
          aria-label="Order Online"
        >
          <ShoppingBag size={16} className="shrink-0" />
          <span className="truncate">Order</span>
        </button>
      </div>
    </div>
  );
};

export default MobileFloatingCall;
