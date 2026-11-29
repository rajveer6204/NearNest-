import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  PackageCheck,
  Clock,
  CheckCircle,
  Truck,
  Store,
  ChevronRight,
  ArrowLeft,
  ShoppingBag,
  AlertCircle
} from 'lucide-react';
import { Order, OrderStatus } from '../types';
import { subscribeOrders } from '../services/firestoreService';
import { useAuth } from '../context/AuthContext';

export const CustomerOrders: React.FC = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState<'ALL' | 'ACTIVE' | 'COMPLETED'>('ALL');

  useEffect(() => {
    const unsub = subscribeOrders(
      { role: 'CUSTOMER', uid: user?.uid || 'customer_guest' },
      (list) => {
        setOrders(list);
        setLoading(false);
      }
    );
    return () => unsub();
  }, [user]);

  const filteredOrders = orders.filter((o) => {
    if (activeFilter === 'ACTIVE') return !['DELIVERED', 'CANCELLED'].includes(o.orderStatus);
    if (activeFilter === 'COMPLETED') return o.orderStatus === 'DELIVERED';
    return true;
  });

  const getStatusColor = (status: OrderStatus) => {
    switch (status) {
      case 'PENDING': return 'bg-amber-100 text-amber-800 border-amber-200';
      case 'CONFIRMED': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'PREPARING': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'READY': return 'bg-teal-100 text-teal-800 border-teal-200';
      case 'DELIVERED': return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'CANCELLED': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getTimelineStep = (status: OrderStatus) => {
    switch (status) {
      case 'PENDING': return 1;
      case 'CONFIRMED': return 2;
      case 'PREPARING': return 3;
      case 'READY': return 4;
      case 'DELIVERED': return 5;
      default: return 0;
    }
  };

  return (
    <div className="min-h-screen pb-20">
      <div className="bg-white border-b border-gray-100 py-4 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Link to="/" className="text-gray-400 hover:text-gray-600 transition mr-2">
              <ArrowLeft size={18} />
            </Link>
            <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center text-nearnest-primary">
              <PackageCheck size={18} />
            </div>
            <div>
              <h1 className="text-base font-extrabold text-gray-900">Your Orders</h1>
              <p className="text-[11px] text-gray-400">Live order tracking from neighborhood shops</p>
            </div>
          </div>

          <div className="flex gap-1 bg-gray-100 p-1 rounded-xl text-xs font-bold">
            <button
              onClick={() => setActiveFilter('ALL')}
              className={`px-3 py-1 rounded-lg transition ${activeFilter === 'ALL' ? 'bg-white shadow-xs text-gray-900' : 'text-gray-500'}`}
            >
              All ({orders.length})
            </button>
            <button
              onClick={() => setActiveFilter('ACTIVE')}
              className={`px-3 py-1 rounded-lg transition ${activeFilter === 'ACTIVE' ? 'bg-white shadow-xs text-nearnest-primary' : 'text-gray-500'}`}
            >
              Active
            </button>
            <button
              onClick={() => setActiveFilter('COMPLETED')}
              className={`px-3 py-1 rounded-lg transition ${activeFilter === 'COMPLETED' ? 'bg-white shadow-xs text-gray-900' : 'text-gray-500'}`}
            >
              Delivered
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 space-y-6">
        {loading ? (
          <div className="py-20 text-center">
            <div className="w-8 h-8 border-4 border-nearnest-primary border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-xs text-gray-400 mt-2">Loading your orders from Firestore...</p>
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="p-12 text-center bg-white rounded-3xl border border-gray-100 shadow-sm space-y-3">
            <div className="w-16 h-16 rounded-full bg-emerald-50 text-nearnest-primary mx-auto flex items-center justify-center">
              <ShoppingBag size={28} />
            </div>
            <h3 className="text-base font-bold text-gray-800">No orders placed yet</h3>
            <p className="text-xs text-gray-500 max-w-sm mx-auto">
              Explore your neighborhood shops within 5 KM and order fresh groceries directly to your door!
            </p>
            <Link
              to="/"
              className="inline-block px-5 py-2.5 bg-nearnest-primary text-white text-xs font-bold rounded-xl hover:bg-nearnest-primary-hover transition"
            >
              Explore Nearby Shops
            </Link>
          </div>
        ) : (
          filteredOrders.map((order) => {
            const step = getTimelineStep(order.orderStatus);
            return (
              <div
                key={order.orderId}
                className="bg-white rounded-3xl border border-nearnest-border/70 p-6 shadow-sm space-y-5"
              >
                {/* Header: Shop name & Order status */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Store size={16} className="text-nearnest-primary" />
                      <h3 className="text-sm font-extrabold text-gray-900">{order.shopName}</h3>
                    </div>
                    <div className="text-[11px] text-gray-400 font-mono">
                      Order #{order.orderId} • {new Date(order.createdAt).toLocaleDateString()} at{' '}
                      {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>

                  <span className={`self-start sm:self-auto px-3 py-1 rounded-full text-xs font-extrabold uppercase border ${getStatusColor(order.orderStatus)}`}>
                    {order.orderStatus}
                  </span>
                </div>

                {/* Progressive Order Tracker */}
                <div className="py-2">
                  <div className="grid grid-cols-5 text-center text-[10px] font-bold text-gray-400 gap-1 mb-2">
                    <span className={step >= 1 ? 'text-nearnest-primary' : ''}>Placed</span>
                    <span className={step >= 2 ? 'text-nearnest-primary' : ''}>Confirmed</span>
                    <span className={step >= 3 ? 'text-nearnest-primary' : ''}>Preparing</span>
                    <span className={step >= 4 ? 'text-nearnest-primary' : ''}>Ready</span>
                    <span className={step >= 5 ? 'text-nearnest-primary' : ''}>Delivered</span>
                  </div>
                  <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden flex">
                    <div
                      className="bg-nearnest-primary h-full transition-all duration-500 rounded-full"
                      style={{ width: `${(step / 5) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Items Summary */}
                <div className="bg-gray-50/70 p-4 rounded-2xl space-y-2 text-xs">
                  <div className="font-bold text-gray-700 text-[11px] uppercase tracking-wider">Items in Order</div>
                  <div className="divide-y divide-gray-200/50">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="py-1.5 flex justify-between text-gray-800">
                        <span>
                          {item.quantity}x {item.productName} ({item.unit})
                        </span>
                        <span className="font-bold">₹{item.itemSubtotal}</span>
                      </div>
                    ))}
                  </div>
                  <div className="pt-2 border-t border-gray-200 flex justify-between font-extrabold text-gray-900 text-xs">
                    <span>Total Paid ({order.paymentMethod})</span>
                    <span className="text-nearnest-primary">₹{order.totalAmount}</span>
                  </div>
                </div>

                {/* Delivery Address */}
                <div className="text-[11px] text-gray-500 flex items-center justify-between">
                  <div><b>Deliver to:</b> {order.deliveryAddress}</div>
                  <div className="font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg">
                    {order.paymentStatus === 'COMPLETED' ? 'Paid via UPI' : 'Cash on Delivery'}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
