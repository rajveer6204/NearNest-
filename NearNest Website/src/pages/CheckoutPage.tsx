import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  MapPin,
  Phone,
  User,
  CheckCircle2,
  CreditCard,
  Banknote,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Store
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useLocation } from '../context/LocationContext';
import { createOrderInFirestore } from '../services/firestoreService';
import { Order, OrderItem } from '../types';

export const CheckoutPage: React.FC = () => {
  const { cart, activeShopId, activeShopName, subtotal, deliveryFee, totalAmount, clearCart } = useCart();
  const { user } = useAuth();
  const { location } = useLocation();
  const navigate = useNavigate();

  const [customerName, setCustomerName] = useState(user?.name || 'Rahul Sharma');
  const [customerPhone, setCustomerPhone] = useState('+91 98765 43210');
  const [deliveryAddress, setDeliveryAddress] = useState(location.addressName || 'Flat 402, Block B, Sector 12');
  const [landmark, setLandmark] = useState('Opposite Community Park');
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'UPI'>('COD');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [placedOrderId, setPlacedOrderId] = useState<string | null>(null);
  const [confirmedShopName, setConfirmedShopName] = useState<string>('');

  if (cart.length === 0 && !placedOrderId) {
    return (
      <div className="max-w-xl mx-auto py-20 px-4 text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-emerald-50 text-nearnest-primary mx-auto flex items-center justify-center">
          <ShoppingBag size={28} />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">Your Cart is Empty</h2>
        <p className="text-gray-500 text-sm">Please add items from a nearby shop to proceed to checkout.</p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-nearnest-primary text-white text-xs font-bold rounded-xl"
        >
          <ArrowLeft size={16} />
          <span>Explore Nearby Shops</span>
        </Link>
      </div>
    );
  }

  // Handle Order Placement
  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeShopId) return;

    setIsSubmitting(true);

    const orderItems: OrderItem[] = cart.map((item) => ({
      productId: item.product.productId,
      productName: item.product.name,
      productImage: item.product.imageUrl || '',
      quantity: item.quantity,
      unit: item.product.unit || '1 Unit',
      priceAtOrder: item.product.price,
      itemSubtotal: item.product.price * item.quantity
    }));

    const newOrder: Order = {
      orderId: '',
      customerUid: user?.uid || 'customer_guest',
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      shopId: activeShopId,
      shopName: activeShopName || 'Neighborhood Store',
      sellerUid: 'seller_assigned',
      items: orderItems,
      subtotal,
      deliveryFee,
      totalAmount,
      deliveryAddress: `${deliveryAddress.trim()}${landmark ? ` (Landmark: ${landmark.trim()})` : ''}`,
      paymentMethod: paymentMethod === 'COD' ? 'Cash on Delivery (COD)' : 'UPI (GPay/PhonePe)',
      paymentStatus: paymentMethod === 'COD' ? 'PENDING' : 'COMPLETED',
      orderStatus: 'PENDING',
      createdAt: Date.now(),
      updatedAt: Date.now()
    };

    try {
      const shopLabel = activeShopName || 'Neighborhood Store';
      const orderId = await createOrderInFirestore(newOrder);
      setConfirmedShopName(shopLabel);
      setPlacedOrderId(orderId);
      clearCart();

      // Trigger celebratory confetti
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 }
      });
    } catch (err) {
      console.error('Order creation error:', err);
      alert('Failed to place order. Please check your network and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // If order was placed, show confirmation screen
  if (placedOrderId) {
    return (
      <div className="max-w-2xl mx-auto py-16 px-4 text-center">
        <div className="bg-white p-8 sm:p-12 rounded-3xl border border-emerald-100 shadow-xl space-y-6 animate-scaleUp">
          <div className="w-20 h-20 rounded-full bg-emerald-100 text-nearnest-primary mx-auto flex items-center justify-center shadow-inner">
            <CheckCircle2 size={42} />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
              Order Confirmed
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-gray-900">
              Order Placed Successfully!
            </h1>
            <p className="text-sm text-gray-500 max-w-md mx-auto">
              Your order has been transmitted directly to <b>{confirmedShopName || 'the neighborhood store'}</b>. The shopkeeper will prepare your items for immediate neighborhood delivery.
            </p>
          </div>

          <div className="p-4 bg-emerald-50/70 border border-emerald-200/60 rounded-2xl max-w-sm mx-auto space-y-1 font-mono text-xs text-emerald-950">
            <div className="text-gray-400 font-sans text-[11px]">NearNest Order Tracking ID</div>
            <div className="text-base font-extrabold text-nearnest-primary">{placedOrderId}</div>
            <div className="text-[11px] text-emerald-700 font-sans">Synced in real-time to Cloud Firestore</div>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/orders"
              className="px-6 py-3 bg-nearnest-primary text-white text-xs font-bold rounded-xl hover:bg-nearnest-primary-hover shadow-md transition"
            >
              Track Live Order
            </Link>
            <Link
              to="/"
              className="px-6 py-3 bg-gray-100 text-gray-700 text-xs font-bold rounded-xl hover:bg-gray-200 transition"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20">
      <div className="bg-white border-b border-gray-100 py-4 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-bold text-gray-600 hover:text-nearnest-primary transition"
          >
            <ArrowLeft size={16} />
            <span>Return to Shop</span>
          </Link>
          <div className="flex items-center gap-2 text-xs font-bold text-gray-800">
            <Store size={14} className="text-nearnest-primary" />
            <span>Ordering from: {activeShopName}</span>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-8">
        <h1 className="text-2xl font-black text-gray-900 mb-6">Checkout & Delivery</h1>

        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Form: Delivery Address & Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Delivery Contact Details */}
            <div className="bg-white p-6 rounded-3xl border border-nearnest-border/70 shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-sm font-bold text-gray-900 border-b border-gray-100 pb-3">
                <User size={18} className="text-nearnest-primary" />
                <span>1. Contact & Customer Details</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs text-gray-800 focus:outline-none focus:border-nearnest-primary"
                    placeholder="Your Name"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Mobile Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs text-gray-800 focus:outline-none focus:border-nearnest-primary"
                    placeholder="+91 98765 00000"
                  />
                </div>
              </div>
            </div>

            {/* Delivery Address (5 KM Local Radius) */}
            <div className="bg-white p-6 rounded-3xl border border-nearnest-border/70 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <div className="flex items-center gap-2 text-sm font-bold text-gray-900">
                  <MapPin size={18} className="text-nearnest-primary" />
                  <span>2. Delivery Address (Within 5 KM)</span>
                </div>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                  Local Radius
                </span>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">House / Flat / Street Address</label>
                  <textarea
                    required
                    rows={2}
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs text-gray-800 focus:outline-none focus:border-nearnest-primary"
                    placeholder="House number, apartment name, street name"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Prominent Landmark</label>
                  <input
                    type="text"
                    value={landmark}
                    onChange={(e) => setLandmark(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-xs text-gray-800 focus:outline-none focus:border-nearnest-primary"
                    placeholder="Near Community Center, Metro Pillar, etc."
                  />
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white p-6 rounded-3xl border border-nearnest-border/70 shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-sm font-bold text-gray-900 border-b border-gray-100 pb-3">
                <CreditCard size={18} className="text-nearnest-primary" />
                <span>3. Payment Method</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label
                  onClick={() => setPaymentMethod('COD')}
                  className={`flex items-center gap-3 p-3.5 rounded-2xl border cursor-pointer transition ${
                    paymentMethod === 'COD'
                      ? 'border-nearnest-primary bg-emerald-50/50 text-nearnest-primary'
                      : 'border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <Banknote size={20} className={paymentMethod === 'COD' ? 'text-nearnest-primary' : 'text-gray-400'} />
                  <div>
                    <div className="text-xs font-bold text-gray-900">Cash on Delivery (COD)</div>
                    <div className="text-[11px] text-gray-500">Pay when your order arrives</div>
                  </div>
                </label>

                <label
                  onClick={() => setPaymentMethod('UPI')}
                  className={`flex items-center gap-3 p-3.5 rounded-2xl border cursor-pointer transition ${
                    paymentMethod === 'UPI'
                      ? 'border-nearnest-primary bg-emerald-50/50 text-nearnest-primary'
                      : 'border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  <CreditCard size={20} className={paymentMethod === 'UPI' ? 'text-nearnest-primary' : 'text-gray-400'} />
                  <div>
                    <div className="text-xs font-bold text-gray-900">UPI / QR Code</div>
                    <div className="text-[11px] text-gray-500">Google Pay, PhonePe, Paytm</div>
                  </div>
                </label>
              </div>
            </div>
          </div>

          {/* Right Summary Sidebar */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-3xl border border-nearnest-border/70 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-gray-900 border-b border-gray-100 pb-3">
                Order Summary ({cart.length} items)
              </h3>

              <div className="divide-y divide-gray-100 max-h-56 overflow-y-auto pr-1">
                {cart.map((item) => (
                  <div key={item.product.productId} className="py-2.5 flex items-center justify-between text-xs">
                    <div>
                      <div className="font-bold text-gray-800">{item.product.name}</div>
                      <div className="text-[11px] text-gray-400">{item.quantity} x ₹{item.product.price}</div>
                    </div>
                    <span className="font-bold text-gray-900">₹{item.product.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t border-gray-100 space-y-2 text-xs">
                <div className="flex justify-between text-gray-500">
                  <span>Subtotal</span>
                  <span className="font-semibold text-gray-800">₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Delivery (Within 5 KM)</span>
                  <span>{deliveryFee === 0 ? <b className="text-emerald-700">FREE</b> : `₹${deliveryFee}`}</span>
                </div>
                <div className="flex justify-between text-base font-black text-gray-900 pt-2 border-t border-gray-100">
                  <span>Total Amount</span>
                  <span className="text-nearnest-primary">₹{totalAmount}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 bg-nearnest-primary text-white rounded-2xl font-bold text-xs hover:bg-nearnest-primary-hover shadow-lg hover:shadow-xl transition disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <span>Transmitting to Shop...</span>
                ) : (
                  <span>Confirm & Place Order (₹{totalAmount})</span>
                )}
              </button>

              <div className="flex items-center justify-center gap-1.5 text-[10px] text-gray-400 text-center">
                <ShieldCheck size={14} className="text-emerald-600 shrink-0" />
                <span>NearNest Buyer Protection • Direct Shop Delivery</span>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
