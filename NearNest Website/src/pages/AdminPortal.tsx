import React, { useState, useEffect } from 'react';
import {
  Shield,
  CheckCircle,
  XCircle,
  Database,
  Store,
  Users,
  Package,
  Clock,
  Sparkles,
  AlertTriangle,
  Award
} from 'lucide-react';
import { SellerApplication, Shop, Order } from '../types';
import {
  subscribeApplications,
  subscribeShops,
  subscribeOrders,
  approveSellerApp,
  rejectSellerApp,
  seedLiveFirestore
} from '../services/firestoreService';
import { firebaseConfig } from '../services/firebase';
import { useAuth } from '../context/AuthContext';

export const AdminPortal: React.FC = () => {
  const { user } = useAuth();
  const adminName = user?.name || 'Rajveer';

  // Enforce role separation for real authenticated accounts
  if (!user || (!user.isDemo && user.role !== 'ADMIN')) {
    return (
      <div className="max-w-lg mx-auto py-20 px-4 text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-violet-50 text-violet-600 mx-auto flex items-center justify-center">
          <Shield size={28} />
        </div>
        <h2 className="text-xl font-black text-gray-900">Admin Access Required</h2>
        <p className="text-xs text-gray-500">
          You are currently signed in as {user ? `${user.name} (${user.role})` : 'a guest'}. Only authorized Admin accounts can access NearNest Administration.
        </p>
        <div className="flex justify-center gap-3 pt-2">
          <a href="/login" className="px-5 py-2.5 bg-violet-600 text-white text-xs font-bold rounded-xl">
            Login
          </a>
          <a href="/" className="px-5 py-2.5 bg-gray-100 text-gray-700 text-xs font-bold rounded-xl">
            Back to Home
          </a>
        </div>
      </div>
    );
  }
  const [activeTab, setActiveTab] = useState<'APPS' | 'SHOPS' | 'ORDERS' | 'USERS'>('APPS');
  const [applications, setApplications] = useState<SellerApplication[]>([]);
  const [shops, setShops] = useState<Shop[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [seeding, setSeeding] = useState(false);
  const [seedResult, setSeedResult] = useState<string | null>(null);

  // Mock initial users matching AdminUsersScreen.kt
  const [users, setUsers] = useState([
    { id: 'u1', name: 'Rahul Sharma', email: 'rahul.sharma@example.com', phone: '+91 98765 43210', role: 'Customer', status: 'ACTIVE' },
    { id: 'u2', name: 'Rajveer Singh', email: 'rajveer.singh@example.com', phone: '+91 98765 43210', role: 'Seller', shopName: 'Fresh Mart Grocery', status: 'ACTIVE' },
    { id: 'u3', name: 'Priya Verma', email: 'priya.verma@example.com', phone: '+91 98123 45678', role: 'Customer', status: 'ACTIVE' },
    { id: 'u4', name: 'Pooja Sharma', email: 'pooja.organic@example.com', phone: '+91 98765 11111', role: 'Seller', shopName: 'Green Basket Organics', status: 'ACTIVE' },
    { id: 'u5', name: 'Deepak Roy', email: 'tech.hub@example.com', phone: '+91 98765 77777', role: 'Seller', shopName: 'Tech Hub Electronics', status: 'SUSPENDED' },
  ]);

  useEffect(() => {
    const unsubApps = subscribeApplications(setApplications);
    const unsubShops = subscribeShops(setShops);
    const unsubOrders = subscribeOrders({ role: 'ADMIN' }, setOrders);

    return () => {
      unsubApps();
      unsubShops();
      unsubOrders();
    };
  }, []);

  const handleApprove = async (appId: string) => {
    const approvalId = await approveSellerApp(appId);
    alert(`Application Approved! Seller Approval ID: ${approvalId}`);
  };

  const handleReject = async (appId: string) => {
    const reason = prompt('Please enter the rejection reason:', 'Incomplete store address verification');
    if (reason) {
      await rejectSellerApp(appId, reason);
    }
  };

  const handleSeedFirebase = async () => {
    setSeeding(true);
    setSeedResult(null);
    try {
      const res = await seedLiveFirestore();
      if (res.success) {
        setSeedResult(`Successfully seeded ${res.count} documents to Firebase project "${firebaseConfig.projectId}"!`);
      } else {
        setSeedResult(`Notice: ${res.error || 'Check Firebase rules/network'}`);
      }
    } catch (e: any) {
      setSeedResult(`Error: ${e.message}`);
    } finally {
      setSeeding(false);
    }
  };

  const toggleUserStatus = (userId: string) => {
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id === userId) {
          return { ...u, status: u.status === 'ACTIVE' ? 'SUSPENDED' : 'ACTIVE' };
        }
        return u;
      })
    );
  };

  const pendingApps = applications.filter((a) => a.status === 'PENDING');

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 py-5 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-violet-100 flex items-center justify-center text-violet-700 shadow-sm font-black text-lg">
              R
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl font-black text-gray-900">NearNest Administration</h1>
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-violet-100 text-violet-700">
                  Co-Founder: Rajveer Singh
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
                  Admin: {adminName}
                </span>
              </div>
              <p className="text-xs text-gray-400">Welcome, <b>Rajveer Singh</b> • Connected to {firebaseConfig.projectId}</p>
            </div>
          </div>

          {/* Seed Firebase Tool */}
          <div className="flex items-center gap-3">
            <button
              onClick={handleSeedFirebase}
              disabled={seeding}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold bg-violet-600 text-white hover:bg-violet-700 shadow-md hover:shadow-lg transition disabled:opacity-50"
              title="Populate Cloud Firestore with verified shops and products"
            >
              <Database size={15} />
              <span>{seeding ? 'Seeding Firestore...' : 'Seed Sample Data to Cloud Firebase'}</span>
            </button>
          </div>
        </div>

        {seedResult && (
          <div className="max-w-7xl mx-auto mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-900 flex items-center gap-2 animate-fadeIn">
            <Sparkles size={16} className="text-emerald-600 shrink-0" />
            <span>{seedResult}</span>
          </div>
        )}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 space-y-8">
        {/* Co-Founder Spotlight Card */}
        <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-violet-900 to-purple-700 rounded-3xl p-6 text-white shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-white/10 blur-2xl pointer-events-none" />
          <div className="flex items-center gap-4 relative z-10">
            <div className="w-16 h-16 rounded-2xl bg-white/15 backdrop-blur-md border border-white/25 flex items-center justify-center text-2xl font-black text-white shadow-inner shrink-0">
              RS
            </div>
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-400/20 border border-amber-300/30 text-amber-200 text-[10px] font-extrabold uppercase tracking-wider">
                <Award size={12} />
                <span>Co-Founder • NearNest</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black tracking-tight">Rajveer Singh</h2>
              <p className="text-xs text-violet-100/90">
                Co-Founder & Platform Lead • Hyperlocal 5 KM Neighborhood Commerce
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 relative z-10">
            <div className="px-3.5 py-2 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 text-xs">
              <div className="text-[10px] text-violet-200 uppercase font-bold">Role</div>
              <div className="font-extrabold">Co-Founder & Admin</div>
            </div>
            <div className="px-3.5 py-2 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 text-xs">
              <div className="text-[10px] text-violet-200 uppercase font-bold">Platform</div>
              <div className="font-extrabold">Web + Android App</div>
            </div>
          </div>
        </div>

        {/* Metric Cards Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm space-y-1">
            <div className="flex items-center justify-between text-gray-400 text-xs font-semibold">
              <span>Pending Applications</span>
              <Clock size={16} className="text-amber-500" />
            </div>
            <div className="text-2xl font-black text-gray-900">{pendingApps.length}</div>
            <div className="text-[11px] text-amber-600 font-medium">Sellers awaiting approval</div>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm space-y-1">
            <div className="flex items-center justify-between text-gray-400 text-xs font-semibold">
              <span>Verified Shops</span>
              <Store size={16} className="text-nearnest-primary" />
            </div>
            <div className="text-2xl font-black text-gray-900">{shops.length}</div>
            <div className="text-[11px] text-emerald-600 font-medium">Serving within 5 KM</div>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm space-y-1">
            <div className="flex items-center justify-between text-gray-400 text-xs font-semibold">
              <span>Marketplace Orders</span>
              <Package size={16} className="text-blue-500" />
            </div>
            <div className="text-2xl font-black text-gray-900">{orders.length}</div>
            <div className="text-[11px] text-blue-600 font-medium">Orders across all stores</div>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm space-y-1">
            <div className="flex items-center justify-between text-gray-400 text-xs font-semibold">
              <span>Active Users</span>
              <Users size={16} className="text-purple-500" />
            </div>
            <div className="text-2xl font-black text-gray-900">{users.length}</div>
            <div className="text-[11px] text-purple-600 font-medium">Customers & Shop owners</div>
          </div>
        </div>

        {/* Tab Controls */}
        <div className="flex items-center gap-2 border-b border-gray-200 pb-2 text-xs font-bold overflow-x-auto">
          <button
            onClick={() => setActiveTab('APPS')}
            className={`px-4 py-2 rounded-xl transition ${
              activeTab === 'APPS'
                ? 'bg-violet-600 text-white shadow-sm'
                : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            Seller Applications ({applications.length})
          </button>
          <button
            onClick={() => setActiveTab('SHOPS')}
            className={`px-4 py-2 rounded-xl transition ${
              activeTab === 'SHOPS'
                ? 'bg-violet-600 text-white shadow-sm'
                : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            Manage Shops ({shops.length})
          </button>
          <button
            onClick={() => setActiveTab('ORDERS')}
            className={`px-4 py-2 rounded-xl transition ${
              activeTab === 'ORDERS'
                ? 'bg-violet-600 text-white shadow-sm'
                : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            All Orders ({orders.length})
          </button>
          <button
            onClick={() => setActiveTab('USERS')}
            className={`px-4 py-2 rounded-xl transition ${
              activeTab === 'USERS'
                ? 'bg-violet-600 text-white shadow-sm'
                : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            Platform Users ({users.length})
          </button>
        </div>

        {/* TAB 1: Seller Applications */}
        {activeTab === 'APPS' && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-gray-900">Seller Approval Workflow</h2>
            <div className="space-y-3">
              {applications.map((app) => (
                <div
                  key={app.id}
                  className="bg-white p-5 rounded-3xl border border-nearnest-border/70 shadow-sm space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-100 pb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-extrabold text-gray-900">{app.shopName}</span>
                        <span className="text-xs text-gray-400 font-medium">({app.category})</span>
                      </div>
                      <div className="text-xs text-gray-500">Applicant: <b>{app.applicantName}</b> • {app.phone} • {app.email}</div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-extrabold uppercase ${
                        app.status === 'APPROVED'
                          ? 'bg-emerald-100 text-emerald-800'
                          : app.status === 'REJECTED'
                          ? 'bg-red-100 text-red-800'
                          : 'bg-amber-100 text-amber-800'
                      }`}>
                        {app.status}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-gray-600">{app.description}</p>
                  <p className="text-[11px] text-gray-400"><b>Shop Address:</b> {app.address}</p>

                  {app.approvalId && (
                    <div className="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-xl inline-block">
                      Approval ID: {app.approvalId}
                    </div>
                  )}

                  {app.status === 'PENDING' && (
                    <div className="flex justify-end gap-2 pt-2 border-t border-gray-100">
                      <button
                        onClick={() => handleReject(app.id)}
                        className="px-4 py-1.5 text-xs font-bold text-red-600 hover:bg-red-50 rounded-xl transition"
                      >
                        Reject Application
                      </button>
                      <button
                        onClick={() => handleApprove(app.id)}
                        className="px-4 py-1.5 text-xs font-bold bg-nearnest-primary text-white rounded-xl hover:bg-nearnest-primary-hover shadow-sm transition"
                      >
                        Approve Seller
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: Manage Shops */}
        {activeTab === 'SHOPS' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {shops.map((shop) => (
              <div key={shop.shopId} className="bg-white p-5 rounded-3xl border border-nearnest-border/70 shadow-sm space-y-3">
                <div className="flex items-center justify-between">
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                    shop.isOpen ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-100 text-gray-600'
                  }`}>
                    {shop.isOpen ? 'Open' : 'Closed'}
                  </span>
                  <span className="text-xs font-bold text-gray-400">{shop.category}</span>
                </div>
                <h3 className="text-sm font-bold text-gray-900">{shop.shopName}</h3>
                <p className="text-xs text-gray-500 line-clamp-2">{shop.description}</p>
                <div className="text-[11px] text-gray-400 truncate">{shop.address}</div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 3: All Orders Feed */}
        {activeTab === 'ORDERS' && (
          <div className="space-y-3">
            {orders.length === 0 ? (
              <div className="p-8 text-center bg-white rounded-3xl text-gray-400 text-xs">
                No orders recorded yet.
              </div>
            ) : (
              orders.map((o) => (
                <div key={o.orderId} className="bg-white p-4 rounded-2xl border border-gray-100 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold text-gray-900">Order #{o.orderId} • {o.shopName}</div>
                    <div className="text-gray-400">Customer: {o.customerName} ({o.customerPhone})</div>
                  </div>
                  <div className="text-right">
                    <div className="font-black text-nearnest-primary">₹{o.totalAmount}</div>
                    <span className="text-[10px] font-extrabold uppercase text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                      {o.orderStatus}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* TAB 4: Users Management */}
        {activeTab === 'USERS' && (
          <div className="bg-white rounded-3xl border border-nearnest-border/70 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-gray-50 text-gray-500 uppercase tracking-wider font-bold border-b border-gray-100">
                  <tr>
                    <th className="px-5 py-3.5">Name</th>
                    <th className="px-5 py-3.5">Role</th>
                    <th className="px-5 py-3.5">Email</th>
                    <th className="px-5 py-3.5">Phone</th>
                    <th className="px-5 py-3.5">Status</th>
                    <th className="px-5 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {users.map((u) => (
                    <tr key={u.id} className="hover:bg-gray-50/50">
                      <td className="px-5 py-3.5 font-bold text-gray-900">
                        {u.name}
                        {u.shopName && <div className="text-[10px] text-gray-400 font-normal">{u.shopName}</div>}
                      </td>
                      <td className="px-5 py-3.5 font-semibold text-gray-600">{u.role}</td>
                      <td className="px-5 py-3.5 text-gray-500">{u.email}</td>
                      <td className="px-5 py-3.5 text-gray-500">{u.phone}</td>
                      <td className="px-5 py-3.5">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          u.status === 'ACTIVE' ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {u.status}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <button
                          onClick={() => toggleUserStatus(u.id)}
                          className={`text-xs font-bold hover:underline ${
                            u.status === 'ACTIVE' ? 'text-red-600' : 'text-emerald-700'
                          }`}
                        >
                          {u.status === 'ACTIVE' ? 'Suspend' : 'Activate'}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
