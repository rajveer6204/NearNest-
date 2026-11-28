import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  MapPin,
  Star,
  Clock,
  ArrowLeft,
  Store,
  Phone,
  Search,
  ShoppingBag,
  ShieldCheck
} from 'lucide-react';
import { Shop, Product } from '../types';
import { subscribeShops, subscribeProducts } from '../services/firestoreService';
import { useLocation } from '../context/LocationContext';
import { useCart } from '../context/CartContext';
import { ProductCard } from '../components/ProductCard';

export const ShopDetails: React.FC = () => {
  const { shopId } = useParams<{ shopId: string }>();
  const { calculateDistance } = useLocation();
  const { totalItems, subtotal, setIsDrawerOpen } = useCart();

  const [shop, setShop] = useState<Shop | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubShops = subscribeShops((allShops) => {
      const found = allShops.find((s) => s.shopId === shopId);
      if (found) setShop(found);
      setLoading(false);
    });

    const unsubProducts = subscribeProducts(shopId || null, (allProducts) => {
      setProducts(allProducts);
    });

    return () => {
      unsubShops();
      unsubProducts();
    };
  }, [shopId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-nearnest-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!shop) {
    return (
      <div className="max-w-xl mx-auto py-20 px-4 text-center space-y-4">
        <h2 className="text-2xl font-bold text-gray-800">Shop Not Found</h2>
        <p className="text-gray-500 text-sm">The shop you are looking for does not exist or has been relocated.</p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-nearnest-primary text-white text-xs font-bold rounded-xl"
        >
          <ArrowLeft size={16} />
          <span>Back to Nearby Shops</span>
        </Link>
      </div>
    );
  }

  const distanceKm = calculateDistance(shop.latitude, shop.longitude);

  // Extract categories inside this shop
  const shopCategories = Array.from(new Set(products.map((p) => p.category)));

  const filteredProducts = products.filter((p) => {
    const matchesCategory = selectedCategory ? p.category === selectedCategory : true;
    const matchesSearch = searchQuery
      ? p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
      : true;
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen pb-20">
      {/* Top back navigation */}
      <div className="bg-white border-b border-gray-100 py-3 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-bold text-gray-600 hover:text-nearnest-primary transition"
          >
            <ArrowLeft size={16} />
            <span>Back to All Shops</span>
          </Link>
          <span className="text-xs text-gray-400 font-medium">{shop.category}</span>
        </div>
      </div>

      {/* Shop Hero Banner */}
      <div className="relative h-64 sm:h-80 bg-gray-900 overflow-hidden">
        <img
          src={shop.image || 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=1200&q=80'}
          alt={shop.shopName}
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/40 to-transparent" />

        <div className="absolute bottom-6 left-4 right-4 sm:left-8 sm:right-8 max-w-7xl mx-auto text-white space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`px-2.5 py-1 rounded-full text-xs font-extrabold uppercase ${
              shop.isOpen ? 'bg-emerald-500 text-white' : 'bg-red-500 text-white'
            }`}>
              {shop.isOpen ? 'Open Now' : 'Closed'}
            </span>
            <span className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-white/20 backdrop-blur-md">
              <Star size={13} className="text-amber-400 fill-amber-400" />
              <span>{shop.rating || 4.5}</span>
            </span>
            <span className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/30 backdrop-blur-md border border-emerald-400/30 text-emerald-200">
              <MapPin size={13} />
              <span>{distanceKm} km away (Within 5 KM)</span>
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black tracking-tight">{shop.shopName}</h1>
          <p className="text-xs sm:text-sm text-gray-300 max-w-2xl">{shop.description}</p>
          <p className="text-xs text-emerald-300 flex items-center gap-1.5 pt-1">
            <MapPin size={14} />
            <span>{shop.address}</span>
          </p>
        </div>
      </div>

      {/* Catalog & Shop Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 space-y-6">
        {/* Search inside shop & Category Pills */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-3xl border border-nearnest-border/70 shadow-sm">
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
            <input
              type="text"
              placeholder={`Search products in ${shop.shopName}...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-800 placeholder-gray-400 focus:outline-none focus:border-nearnest-primary"
            />
          </div>

          {/* Sub-categories in shop */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-1 scrollbar-none">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition border ${
                selectedCategory === null
                  ? 'bg-nearnest-primary text-white border-nearnest-primary'
                  : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
              }`}
            >
              All Items ({products.length})
            </button>
            {shopCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat === selectedCategory ? null : cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition border ${
                  selectedCategory === cat
                    ? 'bg-nearnest-primary text-white border-nearnest-primary'
                    : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-900">
              Available Products ({filteredProducts.length})
            </h2>
            <span className="text-xs text-emerald-700 font-semibold bg-emerald-50 px-2.5 py-1 rounded-lg">
              Packed fresh upon order
            </span>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="p-12 text-center bg-white rounded-3xl border border-gray-100 shadow-sm space-y-2">
              <ShoppingBag className="mx-auto text-gray-300" size={32} />
              <h3 className="text-sm font-bold text-gray-700">No products found</h3>
              <p className="text-xs text-gray-400">Try clearing the search query or category filter.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {filteredProducts.map((prod) => (
                <ProductCard key={prod.productId} product={prod} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Floating Bottom Cart Bar (if items in cart) */}
      {totalItems > 0 && (
        <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:w-96 z-40 animate-slideUp">
          <button
            onClick={() => setIsDrawerOpen(true)}
            className="w-full bg-nearnest-primary text-white p-4 rounded-2xl shadow-2xl flex items-center justify-between hover:bg-nearnest-primary-hover transition border border-emerald-400/30 group"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center font-bold text-xs">
                {totalItems}
              </div>
              <div className="text-left">
                <div className="text-xs text-emerald-200">View Basket</div>
                <div className="text-sm font-extrabold">₹{subtotal}</div>
              </div>
            </div>
            <div className="flex items-center gap-1 font-bold text-xs bg-white text-nearnest-primary px-3 py-1.5 rounded-xl group-hover:translate-x-1 transition">
              <span>Checkout</span>
            </div>
          </button>
        </div>
      )}
    </div>
  );
};
