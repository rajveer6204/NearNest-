import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { LocationProvider } from './context/LocationContext';
import { CartProvider } from './context/CartContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { CustomerHome } from './pages/CustomerHome';
import { ShopDetails } from './pages/ShopDetails';
import { CheckoutPage } from './pages/CheckoutPage';
import { CustomerOrders } from './pages/CustomerOrders';
import { SellerPortal } from './pages/SellerPortal';
import { AdminPortal } from './pages/AdminPortal';
import { DownloadApp } from './pages/DownloadApp';
import { LoginPage } from './pages/LoginPage';
import { SignUpPage } from './pages/SignUpPage';

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <LocationProvider>
        <CartProvider>
          <Router>
            <div className="min-h-screen flex flex-col bg-nearnest-bg selection:bg-nearnest-primary selection:text-white">
              <Navbar />
              <div className="flex-1">
                <Routes>
                  <Route path="/" element={<CustomerHome />} />
                  <Route path="/shop/:shopId" element={<ShopDetails />} />
                  <Route path="/checkout" element={<CheckoutPage />} />
                  <Route path="/orders" element={<CustomerOrders />} />
                  <Route path="/seller" element={<SellerPortal />} />
                  <Route path="/admin" element={<AdminPortal />} />
                  <Route path="/download-app" element={<DownloadApp />} />
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/signup" element={<SignUpPage />} />
                </Routes>
              </div>
              <CartDrawer />
              <Footer />
            </div>
          </Router>
        </CartProvider>
      </LocationProvider>
    </AuthProvider>
  );
};

export default App;
