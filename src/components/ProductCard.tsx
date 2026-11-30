import React from 'react';
import { Plus, Minus, ShoppingBag, Check } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
  showShopName?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, showShopName = false }) => {
  const { cart, addToCart, updateQuantity } = useCart();
  const cartItem = cart.find(item => item.product.productId === product.productId);
  const quantityInCart = cartItem ? cartItem.quantity : 0;

  return (
    <div className="bg-white rounded-3xl border border-nearnest-border/80 overflow-hidden shadow-card hover:shadow-hover transition duration-300 flex flex-col justify-between p-4 group">
      <div>
        {/* Product Image */}
        <div className="relative h-36 w-full rounded-2xl overflow-hidden bg-gray-50 mb-3">
          <img
            src={product.imageUrl || 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=400&q=80'}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
          />
          {product.stockQuantity <= 5 && product.stockQuantity > 0 && (
            <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-500 text-white shadow-sm">
              Only {product.stockQuantity} left
            </span>
          )}
          {!product.isAvailable && (
            <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex items-center justify-center font-bold text-xs text-red-600">
              Out of Stock
            </div>
          )}
        </div>

        {/* Shop Info (optional) */}
        {showShopName && product.shopName && (
          <div className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider mb-1 line-clamp-1">
            {product.shopName}
          </div>
        )}

        {/* Product Title & Unit */}
        <h4 className="text-sm font-bold text-gray-900 line-clamp-1 group-hover:text-nearnest-primary transition">
          {product.name}
        </h4>
        <div className="text-xs text-gray-400 font-medium mb-2">
          {product.unit || '1 Unit'}
        </div>
      </div>

      {/* Pricing & Add/Stepper Button */}
      <div className="pt-2 border-t border-gray-100 flex items-center justify-between mt-2">
        <div>
          <span className="text-base font-extrabold text-gray-900">₹{product.price}</span>
        </div>

        {quantityInCart === 0 ? (
          <button
            onClick={() => addToCart(product, 1)}
            disabled={!product.isAvailable}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 text-nearnest-primary hover:bg-nearnest-primary hover:text-white border border-emerald-200 transition font-bold text-xs shadow-sm disabled:opacity-50"
          >
            <Plus size={14} />
            <span>ADD</span>
          </button>
        ) : (
          <div className="flex items-center bg-nearnest-primary text-white rounded-xl shadow-sm overflow-hidden text-xs font-bold">
            <button
              onClick={() => updateQuantity(product.productId, -1)}
              className="px-2 py-1.5 hover:bg-nearnest-primary-hover transition"
            >
              <Minus size={13} />
            </button>
            <span className="px-2">{quantityInCart}</span>
            <button
              onClick={() => updateQuantity(product.productId, 1)}
              className="px-2 py-1.5 hover:bg-nearnest-primary-hover transition"
            >
              <Plus size={13} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
