'use client';

import { useState, useMemo } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import CategoryCard from '@/components/CategoryCard';
import FoodCard from '@/components/FoodCard';
import OfferBanner from '@/components/OfferBanner';
import CartDrawer from '@/components/CartDrawer';
import AddToCartModal from '@/components/AddToCartModal';
import Footer from '@/components/Footer';
import { categories, foods, offers } from '@/lib/data';
import { CartItem } from '@/lib/types';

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

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedFoodForModal, setSelectedFoodForModal] = useState<Food | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Filter foods based on selected category
  const filteredFoods = useMemo(() => {
    if (!selectedCategory) return foods;
    return foods.filter((food) => food.category === selectedCategory);
  }, [selectedCategory]);

  // Get cart item quantities
  const getItemQuantity = (foodId: string): number => {
    return cart.find((item) => item.food.id === foodId)?.quantity || 0;
  };

  // Add item to cart from modal
  const handleAddToCartModal = (food: Food, quantity: number) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.food.id === food.id);

      if (existingItem) {
        return prevCart.map((item) =>
          item.food.id === food.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }

      return [
        ...prevCart,
        {
          id: `${food.id}-${Date.now()}`,
          food,
          quantity,
        },
      ];
    });
  };

  // Remove item from cart
  const handleRemoveFromCart = (itemId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== itemId));
  };

  // Update item quantity
  const handleUpdateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveFromCart(itemId);
      return;
    }

    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === itemId ? { ...item, quantity } : item
      )
    );
  };

  // Open modal
  const handleOpenModal = (food: Food) => {
    setSelectedFoodForModal(food);
    setIsModalOpen(true);
  };

  // Quick remove
  const handleQuickRemove = (food: Food) => {
    const cartItem = cart.find((item) => item.food.id === food.id);
    if (cartItem) {
      handleUpdateQuantity(cartItem.id, cartItem.quantity - 1);
    }
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (food: Food) => {
    handleAddToCartModal(food, 1);
  };

  return (
    <main className="min-h-screen bg-background">
      {/* Navbar */}
      <Navbar cartCount={cartCount} onCartClick={() => setIsCartOpen(true)} />

      {/* Hero Section */}
      <Hero onExplore={() => setSelectedCategory(null)} />

      {/* Categories Section */}
      <section className="py-12 bg-secondary/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-8 text-balance">
            Browse Mix Box Categories
          </h2>
          <div className="flex gap-4 overflow-x-auto pb-4 -mx-4 px-4 md:grid md:grid-cols-3 lg:grid-cols-6 md:gap-4">
            {categories.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                isActive={selectedCategory === category.id}
                onClick={() =>
                  setSelectedCategory(
                    selectedCategory === category.id ? null : category.id
                  )
                }
              />
            ))}
          </div>
        </div>
      </section>

      {/* Offers Section */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-8 text-balance">
            Mix Box Promotions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {offers.map((offer) => (
              <OfferBanner key={offer.id} offer={offer} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Foods Section */}
      <section className="py-12 bg-secondary/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-foreground mb-2 text-balance">
            {selectedCategory
              ? 'Mix Box ' + categories.find((c) => c.id === selectedCategory)?.name
              : 'Featured Mix Box Items'}
          </h2>
          <p className="text-muted-foreground mb-8">
            {filteredFoods.length} fresh & healthy options available
          </p>

          {filteredFoods.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">
                No foods in this category yet
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredFoods.map((food) => (
                <div key={food.id} onClick={() => handleOpenModal(food)}>
                  <FoodCard
                    food={food}
                    quantity={getItemQuantity(food.id)}
                    onAdd={() => handleOpenModal(food)}
                    onRemove={() => handleQuickRemove(food)}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Add to Cart Modal */}
      <AddToCartModal
        isOpen={isModalOpen}
        food={selectedFoodForModal}
        onClose={() => setIsModalOpen(false)}
        onAddToCart={handleAddToCartModal}
      />

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onRemove={handleRemoveFromCart}
        onUpdateQuantity={handleUpdateQuantity}
      />

      {/* Footer */}
      <Footer />
    </main>
  );
}
