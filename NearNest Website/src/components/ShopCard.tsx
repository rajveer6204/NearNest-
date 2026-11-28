import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Star, Clock, Store, ChevronRight } from 'lucide-react';
import { Shop } from '../types';
import { useLocation } from '../context/LocationContext';

interface ShopCardProps {
  shop: Shop;
}

export const ShopCard: React.FC<ShopCardProps> = ({ shop }) => {
  const { calculateDistance } = useLocation();
  const distanceKm = calculateDistance(shop.latitude, shop.longitude);

  return (
    <div className="bg-white rounded-3xl border border-nearnest-border/80 overflow-hidden shadow-card hover:shadow-hover transition duration-300 flex flex-col group">
      {/* Shop Image & Badges */}
      <div className="relative h-44 overflow-hidden bg-gray-100">
        <img
          src={shop.image || 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=600&q=80'}
          alt={shop.shopName}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

        {/* Top Floating Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
          <span className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold tracking-wide uppercase shadow-sm ${
            shop.isOpen
              ? 'bg-emerald-500 text-white'
              : 'bg-gray-800/80 text-gray-200 backdrop-blur-sm'
          }`}>
            {shop.isOpen ? 'Open Now' : 'Closed'}
          </span>

          <span className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-white/90 backdrop-blur-md text-gray-800 shadow-sm">
            <Star size={13} className="text-amber-500 fill-amber-500" />
            <span>{shop.rating || 4.5}</span>
          </span>
        </div>

        {/* Bottom Distance & Category Overlay */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs">
          <div className="flex items-center gap-1 font-semibold bg-black/40 backdrop-blur-sm px-2 py-1 rounded-lg">
            <MapPin size={13} className="text-emerald-400" />
            <span>{distanceKm} km away</span>
          </div>
          <span className="bg-emerald-600/90 backdrop-blur-sm px-2.5 py-1 rounded-lg font-bold">
            {shop.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-base font-extrabold text-gray-900 group-hover:text-nearnest-primary transition line-clamp-1 mb-1">
            {shop.shopName}
          </h3>
          <p className="text-xs text-gray-500 line-clamp-2 mb-3">
            {shop.description || 'Quality everyday goods and neighborhood essentials.'}
          </p>
          <div className="flex items-center gap-1.5 text-[11px] text-gray-400 font-medium">
            <Store size={13} className="text-gray-400 shrink-0" />
            <span className="truncate">{shop.address}</span>
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
          <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg">
            Delivery in 15-30 mins
          </span>

          <Link
            to={`/shop/${shop.shopId}`}
            className="inline-flex items-center gap-1 px-3.5 py-1.5 bg-nearnest-primary text-white text-xs font-bold rounded-xl hover:bg-nearnest-primary-hover shadow-sm transition"
          >
            <span>Visit Shop</span>
            <ChevronRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
};
