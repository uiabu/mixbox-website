'use client';

import { Star, Plus, Minus } from 'lucide-react';
import { Food } from '@/lib/types';

interface FoodCardProps {
  food: Food;
  quantity: number;
  onAdd: () => void;
  onRemove: () => void;
}

export default function FoodCard({
  food,
  quantity,
  onAdd,
  onRemove,
}: FoodCardProps) {
  return (
    <div className="bg-card rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-200 border border-border hover:border-primary group">
      {/* Image Container */}
      <div className="relative overflow-hidden h-48 bg-gradient-to-br from-green-200 to-emerald-200">
        <img
          src={food.image || "/placeholder.svg"}
          alt={food.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          {food.isNew && (
            <span className="bg-gradient-to-r from-green-400 to-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full">
              NEW
            </span>
          )}
          {food.originalPrice && (
            <span className="bg-accent text-accent-foreground text-xs font-bold px-3 py-1 rounded-full">
              SALE
            </span>
          )}
        </div>

        {/* Prep Time */}
        {food.prepTime && (
          <div className="absolute bottom-3 right-3 bg-black/70 text-white text-xs font-semibold px-3 py-1 rounded-full">
            {food.prepTime}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Name */}
        <h3 className="font-bold text-lg text-foreground line-clamp-2">
          {food.name}
        </h3>

        {/* Description */}
        <p className="text-sm text-muted-foreground line-clamp-2">
          {food.description}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            <Star size={16} className="fill-yellow-400 text-yellow-400" />
            <span className="font-semibold text-foreground">{food.rating}</span>
          </div>
          <span className="text-xs text-muted-foreground">
            ({food.reviews} reviews)
          </span>
        </div>

        {/* Price and Action */}
        <div className="flex items-center justify-between pt-2 border-t border-border">
          <div className="space-y-1">
            <div className="text-xl font-bold text-primary">
              ${food.price.toFixed(2)}
            </div>
            {food.originalPrice && (
              <div className="text-sm text-muted-foreground line-through">
                ${food.originalPrice.toFixed(2)}
              </div>
            )}
          </div>

          {/* Quantity Controls */}
          <div className="flex items-center gap-2">
            {quantity > 0 ? (
              <div className="flex items-center gap-1 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg p-1">
                <button
                  onClick={onRemove}
                  className="p-1 text-white hover:bg-white/20 rounded transition-colors"
                  aria-label="Decrease quantity"
                >
                  <Minus size={16} />
                </button>
                <span className="text-white font-semibold w-6 text-center">
                  {quantity}
                </span>
                <button
                  onClick={onAdd}
                  className="p-1 text-white hover:bg-white/20 rounded transition-colors"
                  aria-label="Increase quantity"
                >
                  <Plus size={16} />
                </button>
              </div>
            ) : (
              <button
                onClick={onAdd}
                className="p-2 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg hover:from-orange-600 hover:to-red-600 transition-all"
                aria-label="Add to cart"
              >
                <Plus size={20} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
