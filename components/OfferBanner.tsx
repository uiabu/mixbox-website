'use client';

import { Copy, Check } from 'lucide-react';
import { useState } from 'react';
import { Offer } from '@/lib/types';

interface OfferBannerProps {
  offer: Offer;
}

export default function OfferBanner({ offer }: OfferBannerProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyCode = () => {
    if (offer.code) {
      navigator.clipboard.writeText(offer.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="bg-gradient-to-r from-primary to-accent rounded-2xl p-6 md:p-8 text-primary-foreground overflow-hidden relative">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-40 h-40 bg-white/10 rounded-full blur-3xl" />

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        {/* Content */}
        <div className="space-y-3">
          <h3 className="text-2xl md:text-3xl font-bold">{offer.title}</h3>
          <p className="text-lg text-white/90">{offer.description}</p>
          
          {offer.code && (
            <button
              onClick={handleCopyCode}
              className="inline-flex items-center gap-2 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition-colors font-semibold"
            >
              <span className="font-mono">{offer.code}</span>
              {copied ? (
                <Check size={18} />
              ) : (
                <Copy size={18} />
              )}
            </button>
          )}
        </div>

        {/* Discount Badge */}
        <div className="flex justify-center md:justify-end">
          <div className="text-6xl md:text-7xl font-bold text-white drop-shadow-lg">
            {offer.discount}
            <span className="text-2xl block mt-2">OFF</span>
          </div>
        </div>
      </div>
    </div>
  );
}
