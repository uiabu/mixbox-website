'use client';

import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HeroProps {
  onExplore?: () => void;
}

export default function Hero({ onExplore }: HeroProps) {
  return (
    <section className="relative bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <div className="inline-block">
              <span className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold">
                🌿 Fresh & Healthy Meals
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
              Nutritious Mix Box Delivered Fresh & Fast
            </h1>
            
            <p className="text-lg text-muted-foreground">
              Quality-curated boxes with fresh fruits, vegetables, and healthy options delivered to your door. Est. 2025.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                onClick={onExplore}
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl font-semibold"
              >
                Order Now
                <ArrowRight className="ml-2" size={20} />
              </Button>
              
              <Button
                size="lg"
                variant="outline"
                className="rounded-xl font-semibold border-2 border-primary text-primary hover:bg-primary/5 bg-transparent"
              >
                View Menu
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8">
              <div>
                <p className="text-2xl font-bold text-primary">25K+</p>
                <p className="text-sm text-muted-foreground">Happy Customers</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">100+</p>
                <p className="text-sm text-muted-foreground">Fresh Items</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">24/7</p>
                <p className="text-sm text-muted-foreground">Delivery Service</p>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative h-80 md:h-96 rounded-3xl overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-br from-green-400 to-emerald-500 opacity-80" />
            <img
              src="https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=500&h=400&fit=crop"
              alt="Delicious food"
              className="w-full h-full object-cover mix-blend-multiply"
            />
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-10 right-10 w-20 h-20 bg-primary rounded-full opacity-20 blur-2xl" />
      <div className="absolute bottom-10 left-10 w-32 h-32 bg-accent rounded-full opacity-20 blur-3xl" />
    </section>
  );
}
