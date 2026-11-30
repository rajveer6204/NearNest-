import React from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, Store, ShieldCheck } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    activeShopName,
    updateQuantity,
    removeFromCart,
    clearCart,
    subtotal,
    deliveryFee,
    totalAmount,
    isDrawerOpen,
    setIsDrawerOpen
  } = useCart();

  const navigate = useNavigate();

  if (!isDrawerOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={() => setIsDrawerOpen(false)}
        className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity animate-fadeIn"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between animate-slideIn">
          {/* Header */}
          <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-nearnest-bg">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-emerald-100 flex items-center justify-center text-nearnest-primary">
                <ShoppingBag size={18} />
              </div>
              <div>
                <h3 className="text-base font-bold text-gray-900">Your Basket</h3>
                {activeShopName && (
                  <p className="text-xs text-gray-500 flex items-center gap-1">
                    <Store size={12} className="text-nearnest-primary" />
                    <span>From {activeShopName}</span>
                  </p>
                )}
              </div>
            </div>
            <button
              onClick={() => setIsDrawerOpen(false)}
              className="p-2 rounded-xl text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition"
            >
              <X size={20} />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 text-gray-400">
                <div className="w-16 h-16 rounded-full bg-emerald-50 text-nearnest-primary flex items-center justify-center mb-3">
                  <ShoppingBag size={28} />
                </div>
                <h4 className="text-base font-bold text-gray-800 mb-1">Your cart is empty</h4>
                <p className="text-xs text-gray-500 max-w-xs mb-4">
                  Explore fresh local groceries and products from shops within 5 KM of your doorstep.
                </p>
                <button
                  onClick={() => setIsDrawerOpen(false)}
                  className="px-5 py-2.5 bg-nearnest-primary text-white rounded-xl text-xs font-bold hover:bg-nearnest-primary-hover shadow-sm transition"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between text-xs text-gray-400 pb-1">
                  <span>{cart.length} unique item{cart.length > 1 ? 's' : ''}</span>
                  <button
                    onClick={clearCart}
                    className="text-red-600 hover:text-red-700 font-semibold flex items-center gap-1"
                  >
                    <Trash2 size={13} />
                    <span>Clear All</span>
                  </button>
                </div>

                {cart.map((item) => (
                  <div
                    key={item.product.productId}
                    className="flex items-center gap-3 p-3 rounded-2xl border border-gray-100 bg-gray-50/50 hover:bg-gray-50 transition"
                  >
                    <img
                      src={item.product.imageUrl || 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=150&q=80'}
                      alt={item.product.name}
                      className="w-14 h-14 object-cover rounded-xl bg-white border border-gray-100 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-bold text-gray-900 truncate">{item.product.name}</h4>
                      <p className="text-[11px] text-gray-400 mb-1">{item.product.unit}</p>
                      <span className="text-xs font-extrabold text-nearnest-primary">
                        ₹{item.product.price * item.quantity}
                      </span>
                    </div>

                    {/* Stepper */}
                    <div className="flex items-center bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm text-xs font-bold shrink-0">
                      <button
                        onClick={() => updateQuantity(item.product.productId, -1)}
                        className="px-2 py-1.5 hover:bg-gray-100 transition text-gray-600"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="px-2.5 text-gray-900">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.productId, 1)}
                        className="px-2 py-1.5 hover:bg-gray-100 transition text-gray-600"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>
                ))}

                {/* Free Delivery Promo Bar */}
                {subtotal < 250 && (
                  <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-900 flex items-center justify-between">
                    <span>Add <b>₹{250 - subtotal}</b> more for FREE local delivery!</span>
                    <span className="text-[10px] bg-amber-200 px-1.5 py-0.5 rounded font-bold">5 KM</span>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Footer & Checkout button */}
          {cart.length > 0 && (
            <div className="p-5 border-t border-gray-100 bg-white space-y-4">
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-gray-500">
                  <span>Item Subtotal</span>
                  <span className="font-semibold text-gray-800">₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Delivery Fee (Within 5 KM)</span>
                  <span>{deliveryFee === 0 ? <b className="text-emerald-700">FREE</b> : `₹${deliveryFee}`}</span>
                </div>
                <div className="flex justify-between text-sm font-extrabold text-gray-900 pt-2 border-t border-gray-100">
                  <span>Grand Total</span>
                  <span className="text-nearnest-primary">₹{totalAmount}</span>
                </div>
              </div>

              <button
                onClick={() => {
                  setIsDrawerOpen(false);
                  navigate('/checkout');
                }}
                className="w-full py-3.5 bg-nearnest-primary text-white rounded-2xl font-bold text-sm hover:bg-nearnest-primary-hover shadow-lg hover:shadow-xl transition flex items-center justify-center gap-2 group"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition" />
              </button>

              <div className="flex items-center justify-center gap-1.5 text-[10px] text-gray-400">
                <ShieldCheck size={14} className="text-emerald-600" />
                <span>Directly processed by local neighborhood store</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
