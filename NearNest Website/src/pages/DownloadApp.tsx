import React from 'react';
import {
  Smartphone,
  Download,
  QrCode,
  CheckCircle2,
  Database,
  ArrowRight,
  ShieldCheck,
  Zap,
  Bell,
  MapPin,
  ExternalLink
} from 'lucide-react';
import { firebaseConfig } from '../services/firebase';

export const DownloadApp: React.FC = () => {
  return (
    <div className="min-h-screen pb-20">
      {/* Hero Section */}
      <div className="bg-gradient-to-b from-emerald-950 via-emerald-900 to-nearnest-primary text-white py-16 px-4 sm:px-6 rounded-b-[40px] shadow-xl relative overflow-hidden">
        <div className="max-w-5xl mx-auto text-center space-y-5 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-emerald-200 text-xs font-bold border border-white/15">
            <Smartphone size={14} />
            <span>Android App | v1.0.0</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            Your Neighborhood. <br className="hidden sm:inline" />
            <span className="text-emerald-300">One App.</span>
          </h1>

          <p className="text-sm sm:text-base text-emerald-100 max-w-2xl mx-auto font-medium">
            Discover nearby shops, explore everyday essentials and connect with local stores around you with NearNest.
          </p>

          {/* Download APK Action Buttons */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://github.com/rajveer6204/NearNest-/releases/download/v1.0.0/app-debug.apk"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-white text-nearnest-primary rounded-2xl font-extrabold text-sm hover:bg-emerald-50 shadow-2xl hover:scale-105 transition flex items-center gap-3 group"
            >
              <Download size={20} className="group-hover:translate-y-0.5 transition" />
              <span>Download Android App</span>
            </a>

            <a
              href="https://github.com/rajveer6204/NearNest-/releases/tag/v1.0.0"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-4 bg-white/10 text-white border border-white/25 rounded-2xl font-bold text-sm hover:bg-white/20 transition flex items-center gap-2"
            >
              <span>View GitHub Release</span>
              <ExternalLink size={16} />
            </a>
          </div>

          <p className="text-xs text-emerald-200/80">
            Download the APK and install NearNest on your Android device. You may need to allow installation from unknown sources.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-12 space-y-12">
        {/* Connection Explanation Card */}
        <section className="bg-white p-8 rounded-3xl border border-nearnest-border/80 shadow-card">
          <div className="flex flex-col md:flex-row items-center gap-8 justify-between">
            <div className="space-y-4 max-w-xl">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold">
                <Database size={14} className="text-nearnest-primary" />
                <span>Single Cloud Architecture</span>
              </div>
              <h2 className="text-2xl font-black text-gray-900">
                How the Website & Mobile APK are Connected
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                Both the NearNest Android application and this website connect directly to the <b>same Cloud Firestore database</b> (<code className="bg-emerald-50 text-emerald-800 px-1 py-0.5 rounded font-mono">{firebaseConfig.projectId}</code>).
              </p>
              <ul className="space-y-2 text-xs text-gray-700">
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-nearnest-primary shrink-0" />
                  <span><b>Unified Accounts:</b> Log in with the same email & password on web and mobile.</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-nearnest-primary shrink-0" />
                  <span><b>Real-time Sync:</b> When you place an order on the website, it instantly appears in the shopkeeper's Android app.</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-nearnest-primary shrink-0" />
                  <span><b>Live Inventory:</b> Any product added or updated by a shop owner on mobile shows up on the website in seconds.</span>
                </li>
              </ul>
            </div>

            {/* QR Code Card */}
            <div className="p-6 bg-gradient-to-br from-gray-50 to-emerald-50/50 rounded-3xl border border-gray-200 text-center space-y-3 shrink-0 shadow-sm">
              <div className="w-40 h-40 bg-white rounded-2xl p-2 mx-auto border border-gray-200 flex items-center justify-center shadow-sm">
                <img
                  src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=https://nearnest-website.vercel.app/download-app"
                  alt="QR Code"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="text-xs font-bold text-gray-800">Scan to Install on Phone</div>
              <div className="text-[10px] text-gray-400">Open your mobile camera to scan</div>
            </div>
          </div>
        </section>

        {/* Installation Instructions */}
        <section className="space-y-6">
          <h2 className="text-xl font-extrabold text-gray-900 text-center">
            How to Install the APK on Android
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-3xl border border-nearnest-border/70 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-nearnest-primary font-black flex items-center justify-center text-base">
                1
              </div>
              <h3 className="text-sm font-bold text-gray-900">Download the File</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Click the "Download NearNest APK" button above on your Android browser to download the file directly.
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-nearnest-border/70 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-nearnest-primary font-black flex items-center justify-center text-base">
                2
              </div>
              <h3 className="text-sm font-bold text-gray-900">Allow Unknown Apps</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                If prompted by Android security, open Settings and enable "Allow from this source" for your browser.
              </p>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-nearnest-border/70 shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-nearnest-primary font-black flex items-center justify-center text-base">
                3
              </div>
              <h3 className="text-sm font-bold text-gray-900">Open & Sign In</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Tap the downloaded APK to install. Open NearNest and log in with your email or demo account.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
