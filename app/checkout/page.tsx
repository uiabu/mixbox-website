'use client';

import React from "react"

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ChevronRight, ShoppingBag, Lock } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function CheckoutPage() {
  const [orderData, setOrderData] = useState({
    // Personal Info
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    // Address
    address: '',
    city: '',
    postalCode: '',
    // Payment
    paymentMethod: 'card',
    cardName: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);

  // Sample cart items
  const cartItems = [
    {
      id: 1,
      name: 'Grilled Burger',
      price: 12.99,
      quantity: 2,
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop',
    },
    {
      id: 2,
      name: 'Margherita Pizza',
      price: 14.99,
      quantity: 1,
      image: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=400&h=300&fit=crop',
    },
  ];

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * 0.1;
  const delivery = subtotal > 50 ? 0 : 5.99;
  const total = subtotal + tax + delivery;

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setOrderData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Order submitted:', orderData);
    setIsSubmitted(true);
    setTimeout(() => {
      // Redirect or show success
    }, 2000);
  };

  const isStep1Valid = orderData.firstName && orderData.lastName && orderData.email && orderData.phone;
  const isStep2Valid = orderData.address && orderData.city && orderData.postalCode;
  const isStep3Valid = orderData.paymentMethod === 'cash' || 
    (orderData.cardName && orderData.cardNumber && orderData.expiryDate && orderData.cvv);

  return (
    <main className="min-h-screen bg-background">
      <Navbar cartCount={0} onCartClick={() => {}} />

      {/* Page Header */}
      <section className="bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-950/20 dark:to-red-950/20 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-foreground">Checkout</h1>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Checkout Form */}
            <div className="lg:col-span-2">
              {isSubmitted ? (
                <div className="bg-green-100 dark:bg-green-900/30 border border-green-300 dark:border-green-700 rounded-2xl p-12 text-center">
                  <div className="mb-4 flex justify-center">
                    <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center">
                      <svg
                        className="w-8 h-8 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                  </div>
                  <h2 className="text-2xl font-bold text-green-800 dark:text-green-200 mb-2">
                    Order Confirmed!
                  </h2>
                  <p className="text-green-700 dark:text-green-300 mb-6">
                    Your order has been placed successfully. You'll receive a confirmation email shortly.
                  </p>
                  <Link
                    href="/"
                    className="inline-block px-6 py-2 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                  >
                    Continue Shopping
                  </Link>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Step Indicator */}
                  <div className="flex items-center justify-between mb-8">
                    <div className={`flex-1 text-center pb-4 border-b-2 ${currentStep >= 1 ? 'border-primary text-primary font-bold' : 'border-border text-muted-foreground'}`}>
                      <p className="text-sm">Step 1</p>
                      <p className="text-xs mt-1">Personal Info</p>
                    </div>
                    <div className="px-2 text-muted-foreground">
                      <ChevronRight size={20} />
                    </div>
                    <div className={`flex-1 text-center pb-4 border-b-2 ${currentStep >= 2 ? 'border-primary text-primary font-bold' : 'border-border text-muted-foreground'}`}>
                      <p className="text-sm">Step 2</p>
                      <p className="text-xs mt-1">Address</p>
                    </div>
                    <div className="px-2 text-muted-foreground">
                      <ChevronRight size={20} />
                    </div>
                    <div className={`flex-1 text-center pb-4 border-b-2 ${currentStep >= 3 ? 'border-primary text-primary font-bold' : 'border-border text-muted-foreground'}`}>
                      <p className="text-sm">Step 3</p>
                      <p className="text-xs mt-1">Payment</p>
                    </div>
                  </div>

                  {/* Step 1: Personal Information */}
                  {currentStep === 1 && (
                    <div className="space-y-4">
                      <h2 className="text-2xl font-bold text-foreground">Personal Information</h2>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-semibold text-foreground mb-2">
                            First Name *
                          </label>
                          <input
                            type="text"
                            name="firstName"
                            value={orderData.firstName}
                            onChange={handleInputChange}
                            required
                            placeholder="John"
                            className="w-full px-4 py-3 bg-secondary border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground placeholder:text-muted-foreground"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-foreground mb-2">
                            Last Name *
                          </label>
                          <input
                            type="text"
                            name="lastName"
                            value={orderData.lastName}
                            onChange={handleInputChange}
                            required
                            placeholder="Doe"
                            className="w-full px-4 py-3 bg-secondary border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground placeholder:text-muted-foreground"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={orderData.email}
                          onChange={handleInputChange}
                          required
                          placeholder="john@example.com"
                          className="w-full px-4 py-3 bg-secondary border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground placeholder:text-muted-foreground"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={orderData.phone}
                          onChange={handleInputChange}
                          required
                          placeholder="+92 (300) 1234567"
                          className="w-full px-4 py-3 bg-secondary border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground placeholder:text-muted-foreground"
                        />
                      </div>

                      <div className="pt-4">
                        <button
                          type="button"
                          onClick={() => isStep1Valid && setCurrentStep(2)}
                          disabled={!isStep1Valid}
                          className={`w-full py-3 rounded-lg font-semibold transition-colors ${isStep1Valid ? 'bg-primary hover:bg-primary/90 text-primary-foreground' : 'bg-muted text-muted-foreground cursor-not-allowed'}`}
                        >
                          Continue to Address
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Step 2: Address */}
                  {currentStep === 2 && (
                    <div className="space-y-4">
                      <h2 className="text-2xl font-bold text-foreground">Delivery Address</h2>

                      <div>
                        <label className="block text-sm font-semibold text-foreground mb-2">
                          Street Address *
                        </label>
                        <input
                          type="text"
                          name="address"
                          value={orderData.address}
                          onChange={handleInputChange}
                          required
                          placeholder="123 Main Street"
                          className="w-full px-4 py-3 bg-secondary border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground placeholder:text-muted-foreground"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-semibold text-foreground mb-2">
                            City *
                          </label>
                          <input
                            type="text"
                            name="city"
                            value={orderData.city}
                            onChange={handleInputChange}
                            required
                            placeholder="Karachi"
                            className="w-full px-4 py-3 bg-secondary border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground placeholder:text-muted-foreground"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-semibold text-foreground mb-2">
                            Postal Code *
                          </label>
                          <input
                            type="text"
                            name="postalCode"
                            value={orderData.postalCode}
                            onChange={handleInputChange}
                            required
                            placeholder="75500"
                            className="w-full px-4 py-3 bg-secondary border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground placeholder:text-muted-foreground"
                          />
                        </div>
                      </div>

                      <div className="flex gap-4 pt-4">
                        <button
                          type="button"
                          onClick={() => setCurrentStep(1)}
                          className="flex-1 py-3 rounded-lg font-semibold bg-secondary hover:bg-secondary/80 text-foreground transition-colors"
                        >
                          Back
                        </button>
                        <button
                          type="button"
                          onClick={() => isStep2Valid && setCurrentStep(3)}
                          disabled={!isStep2Valid}
                          className={`flex-1 py-3 rounded-lg font-semibold transition-colors ${isStep2Valid ? 'bg-primary hover:bg-primary/90 text-primary-foreground' : 'bg-muted text-muted-foreground cursor-not-allowed'}`}
                        >
                          Continue to Payment
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Step 3: Payment */}
                  {currentStep === 3 && (
                    <div className="space-y-4">
                      <h2 className="text-2xl font-bold text-foreground">Payment Method</h2>

                      {/* Payment Method Selection */}
                      <div className="space-y-3">
                        <label className="flex items-center p-4 border-2 border-border rounded-lg cursor-pointer hover:border-primary transition-colors">
                          <input
                            type="radio"
                            name="paymentMethod"
                            value="card"
                            checked={orderData.paymentMethod === 'card'}
                            onChange={handleInputChange}
                            className="w-5 h-5"
                          />
                          <span className="ml-3 font-semibold text-foreground">Credit/Debit Card</span>
                        </label>

                        <label className="flex items-center p-4 border-2 border-border rounded-lg cursor-pointer hover:border-primary transition-colors">
                          <input
                            type="radio"
                            name="paymentMethod"
                            value="cash"
                            checked={orderData.paymentMethod === 'cash'}
                            onChange={handleInputChange}
                            className="w-5 h-5"
                          />
                          <span className="ml-3 font-semibold text-foreground">Cash on Delivery</span>
                        </label>
                      </div>

                      {/* Card Details */}
                      {orderData.paymentMethod === 'card' && (
                        <div className="bg-secondary/50 rounded-lg p-6 space-y-4 mt-6">
                          <div>
                            <label className="block text-sm font-semibold text-foreground mb-2">
                              Cardholder Name *
                            </label>
                            <input
                              type="text"
                              name="cardName"
                              value={orderData.cardName}
                              onChange={handleInputChange}
                              required
                              placeholder="John Doe"
                              className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground placeholder:text-muted-foreground"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-semibold text-foreground mb-2">
                              Card Number *
                            </label>
                            <input
                              type="text"
                              name="cardNumber"
                              value={orderData.cardNumber}
                              onChange={handleInputChange}
                              required
                              placeholder="1234 5678 9012 3456"
                              className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground placeholder:text-muted-foreground"
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-semibold text-foreground mb-2">
                                Expiry Date *
                              </label>
                              <input
                                type="text"
                                name="expiryDate"
                                value={orderData.expiryDate}
                                onChange={handleInputChange}
                                required
                                placeholder="MM/YY"
                                className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground placeholder:text-muted-foreground"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-semibold text-foreground mb-2">
                                CVV *
                              </label>
                              <input
                                type="text"
                                name="cvv"
                                value={orderData.cvv}
                                onChange={handleInputChange}
                                required
                                placeholder="123"
                                className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground placeholder:text-muted-foreground"
                              />
                            </div>
                          </div>
                        </div>
                      )}

                      {orderData.paymentMethod === 'cash' && (
                        <div className="bg-green-100/50 dark:bg-green-900/20 border border-green-300 dark:border-green-700 rounded-lg p-4">
                          <p className="text-sm text-green-700 dark:text-green-300">
                            Please have the exact amount ready. Our delivery partner will collect payment upon delivery.
                          </p>
                        </div>
                      )}

                      <div className="flex gap-4 pt-4">
                        <button
                          type="button"
                          onClick={() => setCurrentStep(2)}
                          className="flex-1 py-3 rounded-lg font-semibold bg-secondary hover:bg-secondary/80 text-foreground transition-colors"
                        >
                          Back
                        </button>
                        <button
                          type="submit"
                          disabled={!isStep3Valid}
                          className={`flex-1 py-3 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2 ${isStep3Valid ? 'bg-primary hover:bg-primary/90 text-primary-foreground' : 'bg-muted text-muted-foreground cursor-not-allowed'}`}
                        >
                          <Lock size={18} />
                          Place Order
                        </button>
                      </div>
                    </div>
                  )}
                </form>
              )}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-card border border-border rounded-2xl p-6 sticky top-24">
                <h3 className="text-lg font-bold text-foreground mb-6 flex items-center gap-2">
                  <ShoppingBag size={20} />
                  Order Summary
                </h3>

                {/* Order Items */}
                <div className="space-y-4 mb-6 pb-6 border-b border-border">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex gap-3">
                      <div className="w-16 h-16 flex-shrink-0 relative rounded-lg overflow-hidden">
                        <Image
                          src={item.image || "/placeholder.svg"}
                          alt={item.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-foreground">{item.name}</p>
                        <p className="text-sm text-muted-foreground">
                          Qty: {item.quantity}
                        </p>
                        <p className="font-bold text-primary">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Price Breakdown */}
                <div className="space-y-3 text-sm">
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
                      {delivery === 0 ? (
                        <span className="text-green-600 font-semibold">Free</span>
                      ) : (
                        `$${delivery.toFixed(2)}`
                      )}
                    </span>
                  </div>

                  <div className="border-t border-border pt-3 flex justify-between font-bold text-lg text-foreground">
                    <span>Total</span>
                    <span className="text-primary">${total.toFixed(2)}</span>
                  </div>
                </div>

                {delivery > 0 && subtotal > 0 && (
                  <div className="mt-4 p-3 bg-secondary/50 rounded-lg text-xs text-muted-foreground">
                    Add ${(50 - subtotal).toFixed(2)} more for free delivery!
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
