'use client';

import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { Minus, Plus, X } from 'lucide-react';

interface Food {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  prepTime: string;
  isNew?: boolean;
}

interface AddToCartModalProps {
  isOpen: boolean;
  food: Food | null;
  onClose: () => void;
  onAddToCart: (food: Food, quantity: number) => void;
}

export default function AddToCartModal({
  isOpen,
  food,
  onClose,
  onAddToCart,
}: AddToCartModalProps) {
  const [quantity, setQuantity] = useState(1);

  if (!food) return null;

  const discount = food.originalPrice
    ? Math.round(((food.originalPrice - food.price) / food.originalPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    onAddToCart(food, quantity);
    setQuantity(1);
  };

  const handleBuyNow = () => {
    onAddToCart(food, quantity);
    setQuantity(1);
    onClose();
  };

  const handleQuantityChange = (value: number) => {
    if (value > 0) {
      setQuantity(value);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl p-0" showCloseButton={false}>
        <DialogHeader className="sr-only">
          <DialogTitle>Product Details</DialogTitle>
        </DialogHeader>

        {/* Food Image - Full Width at Top */}
        <div className="relative w-full h-80">
          <Image
            src={food.image || "/placeholder.svg"}
            alt={food.name}
            fill
            className="object-cover"
            priority
          />
          {discount > 0 && (
            <div className="absolute top-4 right-4 bg-accent text-accent-foreground font-bold px-3 py-1 rounded-full text-sm">
              {discount}% OFF
            </div>
          )}
          {/* Close Button - Single on Image */}
          <button
            onClick={onClose}
            className="absolute right-4 top-4 p-2 bg-white/80 hover:bg-white rounded-full transition-colors"
            aria-label="Close modal"
          >
            <X size={24} className="text-foreground" />
          </button>
        </div>

        {/* Food Details */}
        <div className="space-y-4 p-6">
          <div>
            <h2 className="text-2xl font-bold text-foreground">{food.name}</h2>
            <p className="text-muted-foreground text-sm mt-1">{food.description}</p>
          </div>

          {/* Rating & Prep Time */}
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-1">
              <span className="text-yellow-500">★</span>
              <span className="font-semibold text-foreground">
                {food.rating.toFixed(1)}
              </span>
              <span className="text-muted-foreground">({food.reviews} reviews)</span>
            </div>
            <span className="text-muted-foreground">⏱ {food.prepTime}</span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-3">
            <span className="text-3xl font-bold text-primary">
              ${food.price.toFixed(2)}
            </span>
            {food.originalPrice && (
              <span className="text-lg text-muted-foreground line-through">
                ${food.originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          {/* Quantity Selector */}
          <div className="flex items-center gap-4 bg-secondary/50 rounded-lg p-3">
            <button
              onClick={() => handleQuantityChange(quantity - 1)}
              className="p-1 hover:bg-secondary rounded transition-colors"
              aria-label="Decrease quantity"
            >
              <Minus size={20} className="text-foreground" />
            </button>
            <input
              type="number"
              value={quantity}
              onChange={(e) => handleQuantityChange(parseInt(e.target.value) || 1)}
              className="flex-1 text-center text-lg font-bold bg-transparent border-0 outline-none text-foreground"
              min="1"
            />
            <button
              onClick={() => handleQuantityChange(quantity + 1)}
              className="p-1 hover:bg-secondary rounded transition-colors"
              aria-label="Increase quantity"
            >
              <Plus size={20} className="text-foreground" />
            </button>
          </div>

          {/* Total Price */}
          <div className="bg-secondary/30 rounded-lg p-3 text-center">
            <p className="text-sm text-muted-foreground mb-1">Total Price</p>
            <p className="text-2xl font-bold text-primary">
              ${(food.price * quantity).toFixed(2)}
            </p>
          </div>

          {/* Buttons */}
          <div className="flex gap-3">
            <Button
              onClick={handleAddToCart}
              variant="outline"
              className="flex-1 border-primary text-primary hover:bg-primary/10 font-bold py-3 rounded-lg bg-transparent"
              size="lg"
            >
              Add to Cart
            </Button>
            <Button
              onClick={handleBuyNow}
              className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-3 rounded-lg"
              size="lg"
            >
              Buy Now
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
