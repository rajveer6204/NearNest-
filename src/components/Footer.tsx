import React from 'react';
import { Link } from 'react-router-dom';
import { Smartphone, Shield, Store, MapPin, Heart, ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-nearnest-border/70 mt-16 text-xs text-gray-600">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Brand info */}
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center gap-2">
              <img src="/logo.svg" alt="NearNest" className="w-8 h-8 rounded-lg" />
              <span className="text-lg font-extrabold text-gray-900">NearNest</span>
            </div>
            <p className="text-gray-500 leading-relaxed">
              Your neighborhood shopping marketplace connecting you with trusted independent shops within a strict 5 KM radius.
            </p>
            <div className="flex items-center gap-2 text-nearnest-primary font-bold">
              <MapPin size={14} />
              <span>Hyperlocal 5 KM Delivery</span>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-bold text-gray-900 uppercase tracking-wider mb-3 text-[11px]">Explore</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="hover:text-nearnest-primary transition">Nearby Shops</Link></li>
              <li><Link to="/orders" className="hover:text-nearnest-primary transition">Track Orders</Link></li>
              <li><Link to="/seller" className="hover:text-nearnest-primary transition flex items-center gap-1">Seller Portal <ArrowUpRight size={12}/></Link></li>
              <li><Link to="/admin" className="hover:text-nearnest-primary transition flex items-center gap-1">Admin Dashboard <ArrowUpRight size={12}/></Link></li>
            </ul>
          </div>

          {/* Connected App */}
          <div>
            <h4 className="font-bold text-gray-900 uppercase tracking-wider mb-3 text-[11px]">Mobile App</h4>
            <p className="text-gray-500 mb-3">Get the official NearNest APK on your Android device for instant order alerts & faster checkout.</p>
            <Link
              to="/download-app"
              className="inline-flex items-center gap-2 px-3 py-2 bg-emerald-50 text-nearnest-primary border border-emerald-200 rounded-xl font-bold hover:bg-emerald-100 transition"
            >
              <Smartphone size={16} />
              <span>Download Android APK</span>
            </Link>
          </div>

          {/* Technology Architecture */}
          <div>
            <h4 className="font-bold text-gray-900 uppercase tracking-wider mb-3 text-[11px]">Platform Architecture</h4>
            <div className="p-3 bg-gray-50 rounded-xl space-y-1.5 text-gray-500 border border-gray-100">
              <div className="flex justify-between">
                <span>Android App:</span>
                <span className="font-bold text-gray-800">Kotlin / Compose</span>
              </div>
              <div className="flex justify-between">
                <span>Web Client:</span>
                <span className="font-bold text-gray-800">React / Vite</span>
              </div>
              <div className="flex justify-between">
                <span>Shared Database:</span>
                <span className="font-bold text-emerald-700">Cloud Firestore</span>
              </div>
              <div className="flex justify-between">
                <span>Shared Auth:</span>
                <span className="font-bold text-emerald-700">Firebase Auth</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-gray-400">
          <p>© {new Date().getFullYear()} NearNest Marketplace. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Empowering neighborhood businesses <Heart size={13} className="text-red-500 fill-red-500" />
          </p>
        </div>
      </div>
    </footer>
  );
};
