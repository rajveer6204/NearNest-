import {
  collection,
  doc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  query,
  where,
  orderBy
} from 'firebase/firestore';
import { db } from './firebase';
import { Shop, Product, Order, SellerApplication, OrderStatus } from '../types';
import { INITIAL_SHOPS, INITIAL_PRODUCTS, INITIAL_APPLICATIONS } from './mockSeedData';

// Storage fallback keys in case Firebase network is offline or unauthenticated
const STORAGE_KEY_SHOPS = 'nearnest_shops_cache';
const STORAGE_KEY_PRODUCTS = 'nearnest_products_cache';
const STORAGE_KEY_ORDERS = 'nearnest_orders_cache';
const STORAGE_KEY_APPS = 'nearnest_apps_cache';

const getCache = <T>(key: string, fallback: T): T => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const setCache = <T>(key: string, data: T): void => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.warn('LocalStorage save error:', e);
  }
};

// 1. SHOPS SERVICE
export const subscribeShops = (onUpdate: (shops: Shop[]) => void) => {
  try {
    const shopsRef = collection(db, 'shops');
    return onSnapshot(
      shopsRef,
      (snapshot) => {
        if (!snapshot.empty) {
          const remoteShops: Shop[] = [];
          snapshot.forEach((docSnap) => {
            remoteShops.push({ ...docSnap.data(), shopId: docSnap.id } as Shop);
          });
          setCache(STORAGE_KEY_SHOPS, remoteShops);
          onUpdate(remoteShops);
        } else {
          // If remote collection is currently empty, provide initial seed shops
          const cached = getCache(STORAGE_KEY_SHOPS, INITIAL_SHOPS);
          onUpdate(cached);
        }
      },
      (error) => {
        console.warn('Firestore subscribeShops notice:', error.message);
        const cached = getCache(STORAGE_KEY_SHOPS, INITIAL_SHOPS);
        onUpdate(cached);
      }
    );
  } catch (err) {
    console.warn('Firestore not ready, using cached shops:', err);
    onUpdate(getCache(STORAGE_KEY_SHOPS, INITIAL_SHOPS));
    return () => {};
  }
};

export const saveShop = async (shop: Shop): Promise<void> => {
  try {
    await setDoc(doc(db, 'shops', shop.shopId), shop, { merge: true });
  } catch (err) {
    console.warn('Direct Firestore save failed, syncing to local cache:', err);
  }
  // Also update local cache
  const shops = getCache<Shop[]>(STORAGE_KEY_SHOPS, INITIAL_SHOPS);
  const index = shops.findIndex(s => s.shopId === shop.shopId);
  if (index >= 0) shops[index] = shop;
  else shops.push(shop);
  setCache(STORAGE_KEY_SHOPS, shops);
};

// 2. PRODUCTS SERVICE
export const subscribeProducts = (shopId: string | null, onUpdate: (products: Product[]) => void) => {
  try {
    const productsRef = collection(db, 'products');
    const q = shopId 
      ? query(productsRef, where('shopId', '==', shopId))
      : productsRef;

    return onSnapshot(
      q,
      (snapshot) => {
        if (!snapshot.empty) {
          const list: Product[] = [];
          snapshot.forEach((docSnap) => {
            list.push({ ...docSnap.data(), productId: docSnap.id } as Product);
          });
          onUpdate(list);
        } else {
          const all = getCache(STORAGE_KEY_PRODUCTS, INITIAL_PRODUCTS);
          const filtered = shopId ? all.filter(p => p.shopId === shopId) : all;
          onUpdate(filtered);
        }
      },
      (error) => {
        console.warn('Firestore subscribeProducts notice:', error.message);
        const all = getCache(STORAGE_KEY_PRODUCTS, INITIAL_PRODUCTS);
        const filtered = shopId ? all.filter(p => p.shopId === shopId) : all;
        onUpdate(filtered);
      }
    );
  } catch (err) {
    const all = getCache(STORAGE_KEY_PRODUCTS, INITIAL_PRODUCTS);
    const filtered = shopId ? all.filter(p => p.shopId === shopId) : all;
    onUpdate(filtered);
    return () => {};
  }
};

export const saveProduct = async (product: Product): Promise<void> => {
  try {
    await setDoc(doc(db, 'products', product.productId), product, { merge: true });
  } catch (err) {
    console.warn('Firestore saveProduct notice:', err);
  }
  const all = getCache<Product[]>(STORAGE_KEY_PRODUCTS, INITIAL_PRODUCTS);
  const idx = all.findIndex(p => p.productId === product.productId);
  if (idx >= 0) all[idx] = product;
  else all.push(product);
  setCache(STORAGE_KEY_PRODUCTS, all);
};

export const deleteProductDoc = async (productId: string): Promise<void> => {
  try {
    await deleteDoc(doc(db, 'products', productId));
  } catch (err) {
    console.warn('Firestore deleteProduct notice:', err);
  }
  const all = getCache<Product[]>(STORAGE_KEY_PRODUCTS, INITIAL_PRODUCTS).filter(p => p.productId !== productId);
  setCache(STORAGE_KEY_PRODUCTS, all);
};

// 3. ORDERS SERVICE (matches OrderDoc from Android app)
export const subscribeOrders = (
  filter: { role: 'CUSTOMER' | 'SELLER' | 'ADMIN'; uid?: string; shopId?: string },
  onUpdate: (orders: Order[]) => void
) => {
  try {
    const ordersRef = collection(db, 'orders');
    let q = query(ordersRef, orderBy('createdAt', 'desc'));

    if (filter.role === 'CUSTOMER' && filter.uid) {
      q = query(ordersRef, where('customerUid', '==', filter.uid));
    } else if (filter.role === 'SELLER' && filter.shopId) {
      q = query(ordersRef, where('shopId', '==', filter.shopId));
    }

    return onSnapshot(
      q,
      (snapshot) => {
        const remoteOrders: Order[] = [];
        snapshot.forEach((docSnap) => {
          remoteOrders.push({ ...docSnap.data(), orderId: docSnap.id } as Order);
        });

        // Merge with locally cached orders that might not be in Firestore yet (e.g. demo/offline mode)
        const cached = getCache<Order[]>(STORAGE_KEY_ORDERS, []);
        const remoteIds = new Set(remoteOrders.map(o => o.orderId));
        const localOnly = cached.filter(o => {
          if (remoteIds.has(o.orderId)) return false;
          if (filter.role === 'CUSTOMER' && filter.uid) return o.customerUid === filter.uid;
          if (filter.role === 'SELLER' && filter.shopId) return o.shopId === filter.shopId;
          return true;
        });

        const merged = [...remoteOrders, ...localOnly].sort((a, b) => b.createdAt - a.createdAt);
        if (filter.role === 'ADMIN') {
          setCache(STORAGE_KEY_ORDERS, merged);
        }
        onUpdate(merged);
      },
      (error) => {
        console.warn('Firestore subscribeOrders notice:', error.message);
        let cached = getCache<Order[]>(STORAGE_KEY_ORDERS, []);
        if (filter.role === 'CUSTOMER' && filter.uid) {
          cached = cached.filter(o => o.customerUid === filter.uid);
        } else if (filter.role === 'SELLER' && filter.shopId) {
          cached = cached.filter(o => o.shopId === filter.shopId);
        }
        cached.sort((a, b) => b.createdAt - a.createdAt);
        onUpdate(cached);
      }
    );
  } catch (err) {
    console.warn('Firestore subscribeOrders fallback:', err);
    onUpdate(getCache<Order[]>(STORAGE_KEY_ORDERS, []));
    return () => {};
  }
};

export const createOrderInFirestore = async (order: Order): Promise<string> => {
  const finalOrderId = order.orderId || `NN-${Math.floor(10000 + Math.random() * 90000)}`;
  const orderWithId = {
    ...order,
    orderId: finalOrderId,
    createdAt: Date.now(),
    updatedAt: Date.now()
  };

  try {
    await setDoc(doc(db, 'orders', finalOrderId), orderWithId);
  } catch (err) {
    console.warn('Direct Firestore order creation failed, persisting locally:', err);
  }

  // Also cache locally
  const orders = getCache<Order[]>(STORAGE_KEY_ORDERS, []);
  orders.unshift(orderWithId);
  setCache(STORAGE_KEY_ORDERS, orders);

  return finalOrderId;
};

export const updateOrderStatusInFirestore = async (orderId: string, newStatus: OrderStatus): Promise<void> => {
  try {
    await updateDoc(doc(db, 'orders', orderId), {
      orderStatus: newStatus,
      updatedAt: Date.now()
    });
  } catch (err) {
    console.warn('Firestore update order status notice:', err);
  }

  const orders = getCache<Order[]>(STORAGE_KEY_ORDERS, []);
  const target = orders.find(o => o.orderId === orderId);
  if (target) {
    target.orderStatus = newStatus;
    target.updatedAt = Date.now();
    setCache(STORAGE_KEY_ORDERS, orders);
  }
};

// 4. SELLER APPLICATIONS SERVICE
export const subscribeApplications = (onUpdate: (apps: SellerApplication[]) => void) => {
  try {
    const appsRef = collection(db, 'sellerApplications');
    return onSnapshot(
      appsRef,
      (snapshot) => {
        if (!snapshot.empty) {
          const list: SellerApplication[] = [];
          snapshot.forEach((docSnap) => {
            list.push({ ...docSnap.data(), id: docSnap.id } as SellerApplication);
          });
          onUpdate(list);
        } else {
          onUpdate(getCache(STORAGE_KEY_APPS, INITIAL_APPLICATIONS));
        }
      },
      () => {
        onUpdate(getCache(STORAGE_KEY_APPS, INITIAL_APPLICATIONS));
      }
    );
  } catch {
    onUpdate(getCache(STORAGE_KEY_APPS, INITIAL_APPLICATIONS));
    return () => {};
  }
};

export const approveSellerApp = async (appId: string): Promise<string> => {
  const approvalId = `NN-APPROVED-${Math.floor(1000 + Math.random() * 9000)}`;
  try {
    await updateDoc(doc(db, 'sellerApplications', appId), {
      status: 'APPROVED',
      approvalId
    });
  } catch (e) {
    console.warn('approveSellerApp notice:', e);
  }

  const apps = getCache<SellerApplication[]>(STORAGE_KEY_APPS, INITIAL_APPLICATIONS);
  const target = apps.find(a => a.id === appId);
  if (target) {
    target.status = 'APPROVED';
    target.approvalId = approvalId;
    setCache(STORAGE_KEY_APPS, apps);
  }
  return approvalId;
};

export const rejectSellerApp = async (appId: string, reason: string): Promise<void> => {
  try {
    await updateDoc(doc(db, 'sellerApplications', appId), {
      status: 'REJECTED',
      rejectionReason: reason
    });
  } catch (e) {
    console.warn('rejectSellerApp notice:', e);
  }

  const apps = getCache<SellerApplication[]>(STORAGE_KEY_APPS, INITIAL_APPLICATIONS);
  const target = apps.find(a => a.id === appId);
  if (target) {
    target.status = 'REJECTED';
    target.rejectionReason = reason;
    setCache(STORAGE_KEY_APPS, apps);
  }
};

// 5. ONE-CLICK DATABASE SEEDER (Syncs Initial Data into Cloud Firestore)
export const seedLiveFirestore = async (): Promise<{ success: boolean; count: number; error?: string }> => {
  let count = 0;
  try {
    for (const shop of INITIAL_SHOPS) {
      await setDoc(doc(db, 'shops', shop.shopId), shop, { merge: true });
      count++;
    }
    for (const prod of INITIAL_PRODUCTS) {
      await setDoc(doc(db, 'products', prod.productId), prod, { merge: true });
      count++;
    }
    for (const app of INITIAL_APPLICATIONS) {
      await setDoc(doc(db, 'sellerApplications', app.id), app, { merge: true });
      count++;
    }
    return { success: true, count };
  } catch (err: any) {
    console.error('Error seeding Firestore:', err);
    return { success: false, count, error: err.message || 'Permission denied or network issue' };
  }
};
