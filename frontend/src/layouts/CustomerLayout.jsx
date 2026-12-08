import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CartDrawer from '../components/CartDrawer';

export default function CustomerLayout({
  children,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  isCartOpen,
  setIsCartOpen,
  currentUser,
  onLogout
}) {
  const cartCount = (cartItems || []).reduce((acc, item) => acc + (item.SoLuong || 1), 0);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/60 selection:bg-brand-500 selection:text-white">
      <Navbar
        cartCount={cartCount}
        currentUser={currentUser}
        onLogout={onLogout}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
        {children}
      </main>

      <Footer />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={onUpdateQuantity}
        onRemoveItem={onRemoveItem}
      />
    </div>
  );
}
