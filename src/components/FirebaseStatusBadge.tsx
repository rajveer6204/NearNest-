import React, { useState } from 'react';
import { Database, Smartphone, Globe, CheckCircle2, RefreshCw, X, ExternalLink } from 'lucide-react';
import { firebaseConfig } from '../services/firebase';

export const FirebaseStatusBadge: React.FC = () => {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <button
        onClick={() => setShowModal(true)}
        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800 hover:bg-emerald-100 transition shadow-sm"
        title="Click to view App-to-Web Sync details"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600"></span>
        </span>
        <span className="hidden sm:inline">Connected to Firebase:</span>
        <span className="font-mono font-bold text-nearnest-primary">{firebaseConfig.projectId}</span>
      </button>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-gray-100 relative">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-gray-100 text-gray-500 transition"
            >
              <X size={20} />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-nearnest-primary/10 flex items-center justify-center text-nearnest-primary">
                <Database size={26} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">Live Firebase Synchronization</h3>
                <p className="text-xs text-emerald-700 font-medium">Real-time sync between Website & Mobile APK</p>
              </div>
            </div>

            <div className="space-y-3 mb-6">
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-100 flex items-start gap-3">
                <CheckCircle2 className="text-emerald-600 mt-0.5 shrink-0" size={18} />
                <div className="text-xs text-emerald-900">
                  <span className="font-bold">Single Source of Truth:</span> Both the Android App (<code className="bg-white px-1 py-0.5 rounded text-emerald-800 font-mono">com.nearnest.app</code>) and this Website are directly linked to the identical Cloud Firestore database (<code className="bg-white px-1 py-0.5 rounded font-mono text-emerald-800">{firebaseConfig.projectId}</code>).
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl border border-gray-100 bg-gray-50/70">
                  <div className="flex items-center gap-2 font-bold text-gray-800 mb-1">
                    <Smartphone size={16} className="text-nearnest-primary" />
                    NearNest Android App
                  </div>
                  <ul className="text-gray-600 space-y-1 list-disc list-inside">
                    <li>Kotlin & Jetpack Compose</li>
                    <li>Reads <code className="text-gray-800">google-services.json</code></li>
                    <li>Real-time snapshots on orders</li>
                  </ul>
                </div>

                <div className="p-3 rounded-xl border border-gray-100 bg-gray-50/70">
                  <div className="flex items-center gap-2 font-bold text-gray-800 mb-1">
                    <Globe size={16} className="text-nearnest-primary" />
                    NearNest Web Portal
                  </div>
                  <ul className="text-gray-600 space-y-1 list-disc list-inside">
                    <li>React + TypeScript + Vite</li>
                    <li>Firebase SDK v10 Modular</li>
                    <li>Live synchronized carts & orders</li>
                  </ul>
                </div>
              </div>

              <div className="p-3 bg-gray-50 rounded-xl text-xs space-y-1 font-mono text-gray-700">
                <div><span className="text-gray-400">Project ID:</span> {firebaseConfig.projectId}</div>
                <div><span className="text-gray-400">Auth Domain:</span> {firebaseConfig.authDomain}</div>
                <div><span className="text-gray-400">Storage:</span> {firebaseConfig.storageBucket}</div>
                <div><span className="text-gray-400">Sender ID:</span> {firebaseConfig.messagingSenderId}</div>
                {firebaseConfig.measurementId && (
                  <div><span className="text-gray-400">Measurement ID:</span> {firebaseConfig.measurementId}</div>
                )}
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-nearnest-primary text-white text-xs font-bold rounded-xl hover:bg-nearnest-primary-hover transition"
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
