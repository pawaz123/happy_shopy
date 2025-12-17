import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Trash2, Plus, Minus, Tag, Check } from 'lucide-react';
import * as api from '../services/mockDb';
import { Coupon } from '../types';

export const Cart = () => {
  const { cart, removeFromCart, updateCartQuantity, clearCart, auth } = useStore();
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [couponError, setCouponError] = useState('');
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const discountAmount = appliedCoupon 
    ? (appliedCoupon.discountType === 'PERCENTAGE' 
        ? (subtotal * appliedCoupon.value) / 100 
        : appliedCoupon.value)
    : 0;
  
  const total = Math.max(0, subtotal - discountAmount);

  const handleApplyCoupon = async () => {
    setCouponError('');
    const coupon = await api.validateCoupon(couponCode, subtotal);
    if (coupon) {
      setAppliedCoupon(coupon);
    } else {
      setAppliedCoupon(null);
      setCouponError('Invalid coupon or minimum amount not met');
    }
  };

  const handleCheckout = async () => {
    if (!auth.isAuthenticated) {
        alert("Please login to complete purchase");
        return;
    }
    setIsCheckingOut(true);
    await api.placeOrder({
        id: `ord_${Date.now()}`,
        userId: auth.user!.id,
        items: cart,
        totalAmount: total,
        couponUsed: appliedCoupon?.code,
        discountAmount,
        status: 'PENDING',
        createdAt: new Date().toISOString()
    });
    setOrderPlaced(true);
    clearCart();
    setIsCheckingOut(false);
  };

  if (orderPlaced) {
    return (
        <div className="container mx-auto px-4 py-20 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check size={40} className="text-green-600" />
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Order Placed Successfully!</h2>
            <p className="text-gray-500 mb-8">Thank you for shopping with DeoDap Clone.</p>
            <button onClick={() => window.location.hash = '/'} className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700">
                Continue Shopping
            </button>
        </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-gray-400 mb-4">Your Cart is Empty</h2>
        <button onClick={() => window.location.hash = '/'} className="text-blue-600 font-medium hover:underline">Start Shopping</button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-8">Shopping Cart ({cart.length} items)</h1>
      
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Cart Items */}
        <div className="flex-1 space-y-4">
          {cart.map((item) => (
            <div key={item.id} className="flex gap-4 bg-white p-4 rounded-xl border border-gray-200">
              <div className="w-24 h-24 bg-gray-50 rounded-lg flex-shrink-0">
                <img src={item.images[0]} alt={item.title} className="w-full h-full object-cover rounded-lg" />
              </div>
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-medium text-gray-800 line-clamp-1">{item.title}</h3>
                  <p className="text-sm text-gray-500">Unit Price: ₹{item.price}</p>
                </div>
                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center gap-3 bg-gray-50 rounded-lg p-1">
                    <button onClick={() => updateCartQuantity(item.id, item.quantity - 1)} className="p-1 hover:bg-white rounded shadow-sm">
                        <Minus size={16} />
                    </button>
                    <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                    <button onClick={() => updateCartQuantity(item.id, item.quantity + 1)} className="p-1 hover:bg-white rounded shadow-sm">
                        <Plus size={16} />
                    </button>
                  </div>
                  <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition-colors">
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-lg">₹{item.price * item.quantity}</p>
                <p className="text-xs text-green-600 line-through">₹{item.mrp * item.quantity}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Checkout Sidebar */}
        <div className="lg:w-96 space-y-6">
          {/* Coupon */}
          <div className="bg-white p-6 rounded-xl border border-gray-200">
            <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Tag size={18} /> Apply Coupon
            </h3>
            <div className="flex gap-2">
                <input 
                    type="text" 
                    placeholder="Enter code" 
                    className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm uppercase"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                />
                <button 
                    onClick={handleApplyCoupon}
                    className="bg-gray-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-800"
                >
                    Apply
                </button>
            </div>
            {couponError && <p className="text-red-500 text-xs mt-2">{couponError}</p>}
            {appliedCoupon && (
                <div className="mt-3 bg-green-50 text-green-700 p-2 rounded text-sm border border-green-200 flex justify-between items-center">
                    <span>Coupon <b>{appliedCoupon.code}</b> applied!</span>
                    <button onClick={() => setAppliedCoupon(null)} className="text-xs underline">Remove</button>
                </div>
            )}
            <div className="mt-2 text-xs text-gray-400">Try code: <b>WELCOME10</b></div>
          </div>

          {/* Summary */}
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
            <h3 className="font-bold text-lg mb-4">Order Summary</h3>
            <div className="space-y-3 text-sm text-gray-600 mb-6">
                <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>₹{subtotal}</span>
                </div>
                <div className="flex justify-between">
                    <span>Discount</span>
                    <span className="text-green-600">-₹{discountAmount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                    <span>Shipping</span>
                    <span className="text-green-600">FREE</span>
                </div>
                <div className="border-t pt-3 mt-3 flex justify-between font-bold text-gray-900 text-lg">
                    <span>Total</span>
                    <span>₹{total.toFixed(2)}</span>
                </div>
            </div>
            <button 
                onClick={handleCheckout}
                disabled={isCheckingOut}
                className="w-full bg-orange-500 text-white py-3 rounded-xl font-bold hover:bg-orange-600 transition-colors shadow-lg shadow-orange-200 disabled:opacity-50"
            >
                {isCheckingOut ? 'Processing...' : 'Proceed to Checkout'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
