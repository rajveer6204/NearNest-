import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  MapPin,
  Sparkles,
  TrendingUp,
  Store,
  Smartphone,
  ShieldCheck,
  Clock,
  ArrowRight,
  Download,
  ExternalLink
} from 'lucide-react';
import { Shop, Product, Category } from '../types';
import { subscribeShops, subscribeProducts } from '../services/firestoreService';
import { INITIAL_CATEGORIES } from '../services/mockSeedData';
import { useLocation } from '../context/LocationContext';
import { ShopCard } from '../components/ShopCard';
import { ProductCard } from '../components/ProductCard';
import { CategoryFilter } from '../components/CategoryFilter';

export const CustomerHome: React.FC = () => {
  const { location, calculateDistance, isNearby } = useLocation();
  const [shops, setShops] = useState<Shop[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubShops = subscribeShops((data) => {
      setShops(data);
      setLoading(false);
    });

    const unsubProducts = subscribeProducts(null, (data) => {
      setProducts(data);
    });

    return () => {
      unsubShops();
      unsubProducts();
    };
  }, []);

  // Filter shops by 5 KM radius, category, and search query
  const filteredShops = shops.filter((shop) => {
    const matchesDistance = isNearby(shop.latitude, shop.longitude);
    const matchesCategory = selectedCategory ? shop.category.toLowerCase().includes(selectedCategory.toLowerCase()) : true;
    const matchesSearch = searchQuery
      ? shop.shopName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        shop.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        shop.description.toLowerCase().includes(searchQuery.toLowerCase())
      : true;

    return matchesDistance && matchesCategory && matchesSearch;
  });

  // Filter popular products
  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory ? product.category.toLowerCase().includes(selectedCategory.toLowerCase()) : true;
    const matchesSearch = searchQuery
      ? product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase())
      : true;
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen pb-16">
      {/* Hero Banner Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-emerald-900 via-emerald-800 to-nearnest-primary text-white py-14 px-4 sm:px-6 rounded-b-[40px] shadow-xl">
        {/* Background decorative glow circles */}
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-emerald-500/20 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-emerald-400/10 blur-3xl pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center relative z-10 space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-emerald-200 text-xs font-semibold border border-white/15">
            <Sparkles size={14} className="text-amber-300" />
            <span>Hyperlocal Neighborhood Marketplace</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Need It. <span className="text-emerald-300">Get It Nearby.</span>
          </h1>

          <p className="text-sm sm:text-base text-emerald-100 max-w-2xl mx-auto font-medium">
            Your neighborhood. Your shops. Your convenience. Discover independent grocery stores, fresh bakeries, pharmacies, and hardware shops within a strict <b>5 KM radius</b>.
          </p>

          {/* Interactive Search Bar */}
          <div className="max-w-2xl mx-auto mt-6">
            <div className="relative flex items-center bg-white rounded-2xl shadow-2xl p-2 border border-white/20">
              <Search className="text-gray-400 ml-3 mr-2 shrink-0" size={20} />
              <input
                type="text"
                placeholder="Search fresh milk, basmati rice, local grocery, bakery..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-xs sm:text-sm text-gray-800 placeholder-gray-400 focus:outline-none bg-transparent py-1.5"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="px-2 text-xs font-bold text-gray-400 hover:text-gray-600 mr-2"
                >
                  Clear
                </button>
              )}
              <button className="px-5 py-2.5 bg-nearnest-primary text-white text-xs font-bold rounded-xl hover:bg-nearnest-primary-hover shadow-md transition shrink-0">
                Find Nearby
              </button>
            </div>
          </div>

          {/* Location radius indicator badge */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2 text-xs text-emerald-200/90 font-medium">
            <div className="flex items-center gap-1.5 bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full">
              <MapPin size={13} className="text-emerald-300" />
              <span>Location: <b>{location.addressName}</b></span>
            </div>
            <div className="flex items-center gap-1.5 bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full">
              <Clock size={13} className="text-amber-300" />
              <span>Standard delivery: 15 to 30 mins</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 space-y-12">
        {/* Category Filter Bar */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-extrabold text-gray-900">Explore by Category</h2>
              <p className="text-xs text-gray-500">Pick a category to discover neighborhood specialists</p>
            </div>
            {selectedCategory && (
              <button
                onClick={() => setSelectedCategory(null)}
                className="text-xs font-bold text-nearnest-primary hover:underline"
              >
                Clear Filter
              </button>
            )}
          </div>
          <CategoryFilter
            categories={INITIAL_CATEGORIES}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        </section>

        {/* Nearby Shops Section */}
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <h2 className="text-xl font-extrabold text-gray-900">
                  Nearby Shops ({filteredShops.length})
                </h2>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                Open independent stores within <b>5 KM</b> of {location.addressName}
              </p>
            </div>

            <div className="text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-xl self-start border border-emerald-100">
              5 KM Delivery Guaranteed
            </div>
          </div>

          {filteredShops.length === 0 ? (
            <div className="p-12 text-center bg-white rounded-3xl border border-gray-100 shadow-sm space-y-3">
              <div className="w-16 h-16 rounded-full bg-emerald-50 text-nearnest-primary mx-auto flex items-center justify-center">
                <Store size={28} />
              </div>
              <h3 className="text-base font-bold text-gray-800">No shops found matching your criteria</h3>
              <p className="text-xs text-gray-500 max-w-sm mx-auto">
                Try switching the category or adjusting your delivery location in the top bar.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory(null);
                  setSearchQuery('');
                }}
                className="px-4 py-2 bg-nearnest-primary text-white text-xs font-bold rounded-xl hover:bg-nearnest-primary-hover transition"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredShops.map((shop) => (
                <ShopCard key={shop.shopId} shop={shop} />
              ))}
            </div>
          )}
        </section>

        {/* Popular Essentials Near You Section */}
        <section className="space-y-4 pt-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <TrendingUp size={20} className="text-nearnest-primary" />
                <h2 className="text-xl font-extrabold text-gray-900">Popular Essentials Near You</h2>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">Everyday staples available for immediate delivery</p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {filteredProducts.slice(0, 10).map((product) => (
              <ProductCard key={product.productId} product={product} showShopName={true} />
            ))}
          </div>
        </section>

        {/* Download NearNest Android App Section */}
        <section
          id="download-app"
          className="relative overflow-hidden bg-gradient-to-br from-emerald-950 via-emerald-900 to-nearnest-primary rounded-3xl p-6 sm:p-10 lg:p-12 text-white shadow-2xl border border-emerald-700/40"
        >
          {/* Decorative glow */}
          <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-emerald-400/20 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-emerald-300/10 blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10">
            {/* Left Copy & Download CTAs */}
            <div className="space-y-4 max-w-xl text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-emerald-200 text-xs font-bold border border-white/15">
                <Smartphone size={14} className="text-emerald-300" />
                <span>Android App | v1.0.0</span>
              </div>

              <h3 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
                Your Neighborhood. <span className="text-emerald-300">One App.</span>
              </h3>

              <p className="text-xs sm:text-base text-emerald-100/95 leading-relaxed">
                Discover nearby shops, explore everyday essentials and connect with local stores around you with NearNest.
              </p>

              <div className="pt-2 flex flex-wrap gap-3 justify-center lg:justify-start">
                <a
                  href="https://github.com/rajveer6204/NearNest-/releases/download/v1.0.0/app-debug.apk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 bg-white text-nearnest-primary rounded-2xl font-extrabold text-xs sm:text-sm hover:bg-emerald-50 shadow-xl hover:shadow-2xl hover:scale-[1.02] transition flex items-center gap-2.5 group"
                >
                  <Download size={17} className="group-hover:translate-y-0.5 transition" />
                  <span>Download Android App</span>
                </a>

                <a
                  href="https://github.com/rajveer6204/NearNest-/releases/tag/v1.0.0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-3.5 bg-white/10 text-white border border-white/25 rounded-2xl font-bold text-xs sm:text-sm hover:bg-white/20 transition flex items-center gap-2"
                >
                  <span>View GitHub Release</span>
                  <ExternalLink size={15} />
                </a>

                <Link
                  to="/download-app"
                  className="px-4 py-3.5 text-emerald-200 hover:text-white font-bold text-xs flex items-center gap-1.5 transition"
                >
                  <span>Install Guide</span>
                  <ArrowRight size={14} />
                </Link>
              </div>

              <p className="text-[11px] sm:text-xs text-emerald-200/85 pt-1">
                Download the APK and install NearNest on your Android device. You may need to allow installation from unknown sources.
              </p>
            </div>

            {/* Right Mobile Phone Mockup */}
            <div className="shrink-0 flex items-center justify-center">
              <div className="relative w-60 sm:w-64 rounded-[36px] bg-gray-950 p-2.5 shadow-2xl border-4 border-emerald-400/30">
                {/* Speaker / Camera notch */}
                <div className="w-20 h-4 bg-gray-900 rounded-full mx-auto mb-2 flex items-center justify-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/60" />
                  <span className="w-8 h-1 rounded-full bg-gray-700" />
                </div>

                {/* Mockup Screen */}
                <div className="bg-nearnest-bg rounded-[26px] p-3.5 text-gray-900 space-y-3 overflow-hidden">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <img src="/logo.svg" alt="NearNest" className="w-7 h-7 rounded-lg" />
                      <div>
                        <div className="text-xs font-black text-gray-900 leading-none">NearNest</div>
                        <div className="text-[9px] text-emerald-700 font-bold">5 KM Radius</div>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[9px] font-extrabold">
                      LIVE
                    </span>
                  </div>

                  <div className="bg-gradient-to-r from-emerald-800 to-nearnest-primary rounded-2xl p-3 text-white space-y-1">
                    <div className="text-[9px] uppercase tracking-wider text-emerald-200 font-bold">Nearby Essentials</div>
                    <div className="text-xs font-extrabold">Fresh Groceries in 20 min</div>
                    <div className="flex items-center gap-1 text-[9px] text-emerald-100">
                      <MapPin size={10} />
                      <span>Sector 12 Market • 0.8 KM</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="bg-white p-2.5 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
                      <div>
                        <div className="text-[11px] font-bold text-gray-900">Fresh Mart Grocery</div>
                        <div className="text-[9px] text-gray-400">Milk, Bread, Fruits • Open</div>
                      </div>
                      <span className="text-[10px] font-extrabold text-nearnest-primary bg-emerald-50 px-2 py-0.5 rounded-lg">
                        4.8 ★
                      </span>
                    </div>
                    <div className="bg-white p-2.5 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
                      <div>
                        <div className="text-[11px] font-bold text-gray-900">Green Basket Organics</div>
                        <div className="text-[9px] text-gray-400">Farm Veggies • 1.2 KM</div>
                      </div>
                      <span className="text-[10px] font-extrabold text-nearnest-primary bg-emerald-50 px-2 py-0.5 rounded-lg">
                        4.9 ★
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};
