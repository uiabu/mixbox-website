'use client';

import { useState } from 'react';
import { Menu, X, ShoppingCart, User } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface NavbarProps {
  cartCount: number;
  onCartClick: () => void;
}

export default function Navbar({ cartCount, onCartClick }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <img src="/mix-box-logo.png" alt="Mix Box Logo" className="h-10 w-10" />
            <h1 className="text-2xl font-bold text-primary hidden sm:inline">Mix Box</h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <a href="/" className="text-foreground hover:text-primary transition-colors font-medium">
              Home
            </a>
            <a href="/menu" className="text-foreground hover:text-primary transition-colors font-medium">
              Menu
            </a>
            <a href="/#offers" className="text-foreground hover:text-primary transition-colors font-medium">
              Offers
            </a>
            <a href="/contact" className="text-foreground hover:text-primary transition-colors font-medium">
              Contact
            </a>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            {/* Cart Button */}
            <button
              onClick={onCartClick}
              className="relative p-2 text-foreground hover:text-primary transition-colors"
              aria-label="Shopping cart"
            >
              <ShoppingCart size={24} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-accent text-accent-foreground text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount > 99 ? '99+' : cartCount}
                </span>
              )}
            </button>

            {/* User Button */}
            <button
              className="hidden sm:flex p-2 text-foreground hover:text-primary transition-colors"
              aria-label="User account"
            >
              <User size={24} />
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 text-foreground hover:text-primary transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-border pt-4">
            <a href="/" className="block py-2 text-foreground hover:text-primary transition-colors font-medium">
              Home
            </a>
            <a href="/menu" className="block py-2 text-foreground hover:text-primary transition-colors font-medium">
              Menu
            </a>
            <a href="/#offers" className="block py-2 text-foreground hover:text-primary transition-colors font-medium">
              Offers
            </a>
            <a href="/contact" className="block py-2 text-foreground hover:text-primary transition-colors font-medium">
              Contact
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}
