'use client';

import { X, Trash2, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CartItem } from '@/lib/types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onRemove: (itemId: string) => void;
  onUpdateQuantity: (itemId: string, quantity: number) => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onRemove,
  onUpdateQuantity,
}: CartDrawerProps) {
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.food.price * item.quantity,
    0
  );
  const tax = subtotal * 0.1;
  const deliveryFee = subtotal > 30 ? 0 : 5;
  const total = subtotal + tax + deliveryFee;

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed right-0 top-0 h-screen w-full md:w-96 bg-background border-l border-border shadow-xl z-50 transform transition-transform duration-300 ease-in-out overflow-y-auto ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="sticky top-0 bg-background border-b border-border p-4 flex items-center justify-between z-10">
          <h2 className="text-xl font-bold text-foreground">Your Cart</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-secondary rounded-lg transition-colors"
            aria-label="Close cart"
          >
            <X size={24} />
          </button>
        </div>

        {/* Cart Items */}
        <div className="p-4 space-y-4">
          {cartItems.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingBag size={48} className="mx-auto text-muted-foreground mb-4 opacity-50" />
              <p className="text-muted-foreground font-medium">Your cart is empty</p>
              <p className="text-sm text-muted-foreground mt-1">
                Add some delicious food to get started!
              </p>
            </div>
          ) : (
            cartItems.map((item) => (
              <div
                key={item.id}
                className="bg-card border border-border rounded-lg p-4 space-y-3"
              >
                {/* Item Info */}
                <div className="flex gap-3">
                  <img
                    src={item.food.image || "/placeholder.svg"}
                    alt={item.food.name}
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-foreground line-clamp-1">
                      {item.food.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      ${item.food.price.toFixed(2)} each
                    </p>
                    <p className="text-lg font-bold text-primary mt-1">
                      ${(item.food.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>

                {/* Quantity and Remove */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 bg-secondary rounded-lg">
                    <button
                      onClick={() =>
                        onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))
                      }
                      className="px-3 py-1 text-foreground hover:bg-muted rounded transition-colors"
                    >
                      −
                    </button>
                    <span className="px-3 py-1 font-semibold text-foreground">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                      className="px-3 py-1 text-foreground hover:bg-muted rounded transition-colors"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => onRemove(item.id)}
                    className="p-2 text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
                    aria-label="Remove item"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Spacer */}
        {cartItems.length > 0 && <div className="h-24" />}

        {/* Footer - Price Summary and Checkout */}
        {cartItems.length > 0 && (
          <div className="fixed bottom-0 right-0 w-full md:w-96 bg-background border-t border-border p-4 space-y-4">
            {/* Price Breakdown */}
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Tax (10%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Delivery</span>
                <span>
                  {deliveryFee === 0 ? (
                    <span className="text-green-600 font-semibold">FREE</span>
                  ) : (
                    `$${deliveryFee.toFixed(2)}`
                  )}
                </span>
              </div>
              {deliveryFee > 0 && (
                <p className="text-xs text-muted-foreground pt-1">
                  Add ${(30 - subtotal).toFixed(2)} more for free delivery
                </p>
              )}
            </div>

            {/* Total */}
            <div className="border-t border-border pt-3 flex justify-between items-center">
              <span className="font-bold text-foreground">Total:</span>
              <span className="text-2xl font-bold text-primary">
                ${total.toFixed(2)}
              </span>
            </div>

            {/* Checkout Button */}
            <Button
              onClick={() => {
                alert('Proceeding to checkout!');
              }}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-3 rounded-lg"
            >
              Checkout
            </Button>
          </div>
        )}
      </div>
    </>
  );
}
