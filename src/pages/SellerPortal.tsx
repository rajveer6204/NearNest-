import React, { useState, useEffect } from 'react';
import {
  Store,
  Package,
  Clock,
  TrendingUp,
  Plus,
  CheckCircle,
  Truck,
  Power,
  Edit,
  Trash2,
  DollarSign,
  AlertCircle
} from 'lucide-react';
import { Order, Product, Shop, OrderStatus } from '../types';
import {
  subscribeOrders,
  subscribeProducts,
  subscribeShops,
  updateOrderStatusInFirestore,
  saveProduct,
  deleteProductDoc,
  saveShop
} from '../services/firestoreService';
import { useAuth } from '../context/AuthContext';

export const SellerPortal: React.FC = () => {
  const { user } = useAuth();
  const sellerShopId = user?.shopId || 's1';

  // Enforce role separation for real authenticated accounts
  if (!user || (!user.isDemo && user.role !== 'SELLER' && user.role !== 'ADMIN')) {
    return (
      <div className="max-w-lg mx-auto py-20 px-4 text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-blue-50 text-blue-600 mx-auto flex items-center justify-center">
          <Store size={28} />
        </div>
        <h2 className="text-xl font-black text-gray-900">Seller Account Required</h2>
        <p className="text-xs text-gray-500">
          Please log in with a Seller account or register your shop to access the Seller Portal.
        </p>
        <div className="flex justify-center gap-3 pt-2">
          <a href="/login" className="px-5 py-2.5 bg-blue-600 text-white text-xs font-bold rounded-xl">
            Login
          </a>
          <a href="/signup" className="px-5 py-2.5 bg-gray-100 text-gray-700 text-xs font-bold rounded-xl">
            Register Shop
          </a>
        </div>
      </div>
    );
  }

  const [activeTab, setActiveTab] = useState<'ORDERS' | 'INVENTORY' | 'PROFILE'>('ORDERS');
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [shop, setShop] = useState<Shop | null>(null);

  // Add Product Modal State
  const [showAddModal, setShowAddModal] = useState(false);
  const [newProdName, setNewProdName] = useState('');
  const [newProdCategory, setNewProdCategory] = useState('Grocery');
  const [newProdPrice, setNewProdPrice] = useState('');
  const [newProdUnit, setNewProdUnit] = useState('1 kg');
  const [newProdStock, setNewProdStock] = useState('20');
  const [newProdImage, setNewProdImage] = useState('');

  useEffect(() => {
    // 1. Subscribe to shop info
    const unsubShops = subscribeShops((shops) => {
      const current = shops.find((s) => s.shopId === sellerShopId);
      if (current) setShop(current);
    });

    // 2. Subscribe to orders for this shop
    const unsubOrders = subscribeOrders(
      { role: 'SELLER', shopId: sellerShopId },
      (list) => {
        setOrders(list);
      }
    );

    // 3. Subscribe to products for this shop
    const unsubProducts = subscribeProducts(sellerShopId, (list) => {
      setProducts(list);
    });

    return () => {
      unsubShops();
      unsubOrders();
      unsubProducts();
    };
  }, [sellerShopId]);

  // Handle Order Status Transitions
  const handleUpdateStatus = async (orderId: string, nextStatus: OrderStatus) => {
    try {
      await updateOrderStatusInFirestore(orderId, nextStatus);
    } catch (e) {
      console.error('Failed to update order status:', e);
    }
  };

  // Toggle Shop Open/Close
  const handleToggleShopOpen = async () => {
    if (!shop) return;
    const updated: Shop = { ...shop, isOpen: !shop.isOpen };
    setShop(updated);
    await saveShop(updated);
  };

  // Add New Product
  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdName || !newProdPrice) return;

    const newProd: Product = {
      productId: `p_${Date.now()}`,
      shopId: sellerShopId,
      shopName: shop?.shopName || 'NearNest Store',
      name: newProdName.trim(),
      category: newProdCategory,
      description: 'Fresh local inventory',
      price: parseFloat(newProdPrice) || 0,
      unit: newProdUnit.trim(),
      stockQuantity: parseInt(newProdStock, 10) || 10,
      imageUrl: newProdImage.trim() || 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=400&q=80',
      isAvailable: true
    };

    await saveProduct(newProd);
    setShowAddModal(false);
    setNewProdName('');
    setNewProdPrice('');
    setNewProdImage('');
  };

  const pendingOrders = orders.filter((o) => o.orderStatus === 'PENDING');
  const activeOrders = orders.filter((o) => !['DELIVERED', 'CANCELLED'].includes(o.orderStatus));
  const totalRevenue = orders
    .filter((o) => o.orderStatus !== 'CANCELLED')
    .reduce((sum, o) => sum + o.totalAmount, 0);

  return (
    <div className="min-h-screen pb-20">
      {/* Top Banner */}
      <div className="bg-white border-b border-gray-100 py-4 px-4 sm:px-6">
        {!user.isDemo && user.role === 'SELLER' && user.approvalStatus !== 'APPROVED' && (
          <div className="max-w-7xl mx-auto mb-4 p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-center gap-2.5">
            <AlertCircle size={16} className="text-amber-600 shrink-0" />
            <span>
              <b>Application Status: {user.approvalStatus || 'PENDING'}</b> — Your seller registration has been submitted to NearNest Admin. Once approved, you can publish products and receive live orders.
            </span>
          </div>
        )}
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center text-blue-700">
              <Store size={22} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-black text-gray-900">{shop?.shopName || 'Fresh Mart Store'}</h1>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-700">
                  Verified Seller
                </span>
              </div>
              <p className="text-xs text-gray-400">Seller Dashboard • {shop?.address || 'Sector 12 Market'}</p>
            </div>
          </div>

          {/* Open/Close status toggle */}
          <div className="flex items-center gap-3">
            <button
              onClick={handleToggleShopOpen}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition shadow-sm ${
                shop?.isOpen
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                  : 'bg-red-50 text-red-800 border border-red-200 hover:bg-red-100'
              }`}
            >
              <Power size={14} className={shop?.isOpen ? 'text-emerald-600' : 'text-red-600'} />
              <span>{shop?.isOpen ? 'Store is OPEN' : 'Store is CLOSED'}</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 space-y-8">
        {/* Metric Cards Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm space-y-1">
            <div className="flex items-center justify-between text-gray-400 text-xs font-semibold">
              <span>Pending Orders</span>
              <Clock size={16} className="text-amber-500" />
            </div>
            <div className="text-2xl font-black text-gray-900">{pendingOrders.length}</div>
            <div className="text-[11px] text-amber-600 font-medium">Requires immediate confirmation</div>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm space-y-1">
            <div className="flex items-center justify-between text-gray-400 text-xs font-semibold">
              <span>Active Orders</span>
              <Package size={16} className="text-nearnest-primary" />
            </div>
            <div className="text-2xl font-black text-gray-900">{activeOrders.length}</div>
            <div className="text-[11px] text-emerald-600 font-medium">Preparing & Out for delivery</div>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm space-y-1">
            <div className="flex items-center justify-between text-gray-400 text-xs font-semibold">
              <span>Total Revenue</span>
              <DollarSign size={16} className="text-emerald-600" />
            </div>
            <div className="text-2xl font-black text-gray-900">₹{totalRevenue}</div>
            <div className="text-[11px] text-gray-400 font-medium">{orders.length} total orders processed</div>
          </div>

          <div className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm space-y-1">
            <div className="flex items-center justify-between text-gray-400 text-xs font-semibold">
              <span>Live Products</span>
              <Store size={16} className="text-blue-500" />
            </div>
            <div className="text-2xl font-black text-gray-900">{products.length}</div>
            <div className="text-[11px] text-blue-600 font-medium">Listed in neighborhood catalog</div>
          </div>
        </div>

        {/* Tab Controls */}
        <div className="flex items-center gap-2 border-b border-gray-200 pb-2 text-xs font-bold">
          <button
            onClick={() => setActiveTab('ORDERS')}
            className={`px-4 py-2 rounded-xl transition ${
              activeTab === 'ORDERS'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            Live Orders Queue ({orders.length})
          </button>
          <button
            onClick={() => setActiveTab('INVENTORY')}
            className={`px-4 py-2 rounded-xl transition ${
              activeTab === 'INVENTORY'
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            Manage Products & Stock ({products.length})
          </button>
        </div>

        {/* TAB 1: Live Incoming Orders */}
        {activeTab === 'ORDERS' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-gray-900">Incoming Customer Orders</h2>
              <span className="text-xs text-gray-400">Updates automatically via Cloud Firestore</span>
            </div>

            {orders.length === 0 ? (
              <div className="p-12 text-center bg-white rounded-3xl border border-gray-100 shadow-sm space-y-2">
                <Package className="mx-auto text-gray-300" size={32} />
                <h3 className="text-sm font-bold text-gray-700">No incoming orders yet</h3>
                <p className="text-xs text-gray-400">Orders placed on the website or mobile app will appear here instantly.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <div
                    key={order.orderId}
                    className="bg-white rounded-3xl border border-nearnest-border/70 p-5 shadow-sm space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-100 pb-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-black text-gray-900">Order #{order.orderId}</span>
                          <span className="text-xs text-gray-400 font-normal">by {order.customerName}</span>
                          <span className="text-xs text-gray-400">({order.customerPhone})</span>
                        </div>
                        <div className="text-xs text-gray-500 mt-0.5">
                          <b>Delivery Address:</b> {order.deliveryAddress}
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="text-xs font-bold text-gray-500">
                          Total: <b className="text-nearnest-primary text-sm">₹{order.totalAmount}</b>
                        </span>
                        <span className="px-3 py-1 rounded-full text-xs font-extrabold uppercase bg-emerald-50 text-nearnest-primary border border-emerald-200">
                          {order.orderStatus}
                        </span>
                      </div>
                    </div>

                    {/* Items List */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 text-xs">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="p-2.5 bg-gray-50 rounded-xl flex items-center justify-between">
                          <span className="font-semibold text-gray-800">{item.quantity}x {item.productName}</span>
                          <span className="text-gray-500">₹{item.itemSubtotal}</span>
                        </div>
                      ))}
                    </div>

                    {/* Order Action Buttons */}
                    <div className="flex flex-wrap items-center justify-end gap-2 pt-2 border-t border-gray-100">
                      {order.orderStatus === 'PENDING' && (
                        <button
                          onClick={() => handleUpdateStatus(order.orderId, 'CONFIRMED')}
                          className="px-4 py-2 bg-nearnest-primary text-white text-xs font-bold rounded-xl hover:bg-nearnest-primary-hover shadow-sm transition"
                        >
                          Confirm Order
                        </button>
                      )}
                      {order.orderStatus === 'CONFIRMED' && (
                        <button
                          onClick={() => handleUpdateStatus(order.orderId, 'PREPARING')}
                          className="px-4 py-2 bg-purple-600 text-white text-xs font-bold rounded-xl hover:bg-purple-700 shadow-sm transition"
                        >
                          Start Preparing
                        </button>
                      )}
                      {order.orderStatus === 'PREPARING' && (
                        <button
                          onClick={() => handleUpdateStatus(order.orderId, 'READY')}
                          className="px-4 py-2 bg-teal-600 text-white text-xs font-bold rounded-xl hover:bg-teal-700 shadow-sm transition"
                        >
                          Mark Ready for Delivery
                        </button>
                      )}
                      {order.orderStatus === 'READY' && (
                        <button
                          onClick={() => handleUpdateStatus(order.orderId, 'DELIVERED')}
                          className="px-4 py-2 bg-emerald-700 text-white text-xs font-bold rounded-xl hover:bg-emerald-800 shadow-sm transition"
                        >
                          Mark Delivered
                        </button>
                      )}
                      {order.orderStatus === 'DELIVERED' && (
                        <span className="text-xs text-emerald-700 font-bold flex items-center gap-1">
                          <CheckCircle size={14} />
                          <span>Order Completed</span>
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: Manage Products & Stock */}
        {activeTab === 'INVENTORY' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-gray-900">Your Product Catalog</h2>
                <p className="text-xs text-gray-500">Products are visible to customers within 5 KM</p>
              </div>

              <button
                onClick={() => setShowAddModal(true)}
                className="flex items-center gap-1.5 px-4 py-2 bg-nearnest-primary text-white text-xs font-bold rounded-xl hover:bg-nearnest-primary-hover shadow-sm transition"
              >
                <Plus size={16} />
                <span>Add New Product</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {products.map((prod) => (
                <div
                  key={prod.productId}
                  className="bg-white p-4 rounded-3xl border border-nearnest-border/70 shadow-sm flex items-center gap-4 justify-between"
                >
                  <img
                    src={prod.imageUrl || 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=150&q=80'}
                    alt={prod.name}
                    className="w-16 h-16 object-cover rounded-2xl bg-gray-50 border border-gray-100 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-bold text-gray-900 truncate">{prod.name}</h4>
                    <p className="text-[11px] text-gray-400">{prod.unit} • Stock: {prod.stockQuantity}</p>
                    <span className="text-xs font-extrabold text-nearnest-primary">₹{prod.price}</span>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => deleteProductDoc(prod.productId)}
                      className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition"
                      title="Delete Product"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Add Product Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-gray-100 space-y-4">
            <h3 className="text-base font-bold text-gray-900">Add Product to Shop</h3>
            <form onSubmit={handleAddProduct} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-gray-700 mb-1">Product Name</label>
                <input
                  type="text"
                  required
                  value={newProdName}
                  onChange={(e) => setNewProdName(e.target.value)}
                  placeholder="e.g. Fresh Brown Bread"
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:border-nearnest-primary"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-gray-700 mb-1">Category</label>
                  <select
                    value={newProdCategory}
                    onChange={(e) => setNewProdCategory(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:border-nearnest-primary bg-white"
                  >
                    <option value="Grocery">Grocery</option>
                    <option value="Fruits & Veggies">Fruits & Veggies</option>
                    <option value="Dairy & Bakery">Dairy & Bakery</option>
                    <option value="Stationery">Stationery</option>
                    <option value="Hardware">Hardware</option>
                    <option value="Pharmacy">Pharmacy</option>
                    <option value="Others">Others</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-gray-700 mb-1">Price (₹)</label>
                  <input
                    type="number"
                    required
                    value={newProdPrice}
                    onChange={(e) => setNewProdPrice(e.target.value)}
                    placeholder="e.g. 50"
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:border-nearnest-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-gray-700 mb-1">Unit</label>
                  <input
                    type="text"
                    value={newProdUnit}
                    onChange={(e) => setNewProdUnit(e.target.value)}
                    placeholder="e.g. 1 kg, 500g, 1 Pack"
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:border-nearnest-primary"
                  />
                </div>
                <div>
                  <label className="block font-bold text-gray-700 mb-1">Stock Quantity</label>
                  <input
                    type="number"
                    value={newProdStock}
                    onChange={(e) => setNewProdStock(e.target.value)}
                    placeholder="e.g. 25"
                    className="w-full px-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:border-nearnest-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">Image URL (Optional)</label>
                <input
                  type="url"
                  value={newProdImage}
                  onChange={(e) => setNewProdImage(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:border-nearnest-primary"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 bg-gray-100 text-gray-700 font-bold rounded-xl hover:bg-gray-200 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-nearnest-primary text-white font-bold rounded-xl hover:bg-nearnest-primary-hover shadow-sm transition"
                >
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
