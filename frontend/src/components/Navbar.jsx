import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Sparkles, User, ShieldCheck, ClipboardList, UtensilsCrossed } from 'lucide-react';

export default function Navbar({ cartCount = 0, currentRole, onSwitchRole, onOpenCart }) {
  const location = useLocation();

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-orange-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-brand-600 to-amber-400 flex items-center justify-center text-white shadow-md shadow-brand-500/20 group-hover:scale-105 transition-transform">
            <UtensilsCrossed className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xl font-extrabold bg-gradient-to-r from-brand-600 via-orange-600 to-amber-600 bg-clip-text text-transparent tracking-tight">
              F&B Delights
            </span>
            <span className="block text-xs font-semibold text-gray-500 uppercase tracking-wider">
              Đồ Ăn & Thức Uống CS403C
            </span>
          </div>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          <Link
            to="/"
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
              location.pathname === '/'
                ? 'bg-brand-50 text-brand-600'
                : 'text-gray-600 hover:text-brand-600 hover:bg-gray-50'
            }`}
          >
            Thực đơn món
          </Link>
          <Link
            to="/recommendations"
            className={`px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-1.5 transition-colors ${
              location.pathname === '/recommendations'
                ? 'bg-amber-50 text-amber-700'
                : 'text-gray-600 hover:text-amber-600 hover:bg-gray-50'
            }`}
          >
            <Sparkles className="w-4 h-4 text-amber-500 fill-amber-500" />
            Gợi ý món yêu thích
          </Link>
          <Link
            to="/my-orders"
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
              location.pathname === '/my-orders'
                ? 'bg-brand-50 text-brand-600'
                : 'text-gray-600 hover:text-brand-600 hover:bg-gray-50'
            }`}
          >
            Đơn của tôi
          </Link>
        </nav>

        {/* Action Controls & Role Switcher */}
        <div className="flex items-center gap-3">
          
          {/* Quick Role Switcher for Demo & Evaluation */}
          <div className="hidden sm:flex items-center gap-1 bg-gray-100 p-1 rounded-xl text-xs font-semibold text-gray-600">
            <span className="px-2 text-gray-400">Xem với vai trò:</span>
            <button
              onClick={() => onSwitchRole('KhachHang')}
              className={`px-2.5 py-1 rounded-lg transition-all ${
                currentRole === 'KhachHang'
                  ? 'bg-white text-brand-600 shadow-sm font-bold'
                  : 'hover:text-gray-900'
              }`}
            >
              Khách
            </button>
            <button
              onClick={() => onSwitchRole('NhanVien')}
              className={`px-2.5 py-1 rounded-lg transition-all ${
                currentRole === 'NhanVien'
                  ? 'bg-white text-indigo-600 shadow-sm font-bold'
                  : 'hover:text-gray-900'
              }`}
            >
              Nhân viên
            </button>
            <button
              onClick={() => onSwitchRole('QuanTriVien')}
              className={`px-2.5 py-1 rounded-lg transition-all ${
                currentRole === 'QuanTriVien'
                  ? 'bg-white text-emerald-600 shadow-sm font-bold'
                  : 'hover:text-gray-900'
              }`}
            >
              Admin
            </button>
          </div>

          {/* Portal Links based on role */}
          {currentRole === 'NhanVien' && (
            <Link
              to="/staff"
              className="px-3 py-2 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 rounded-xl text-xs font-bold flex items-center gap-1"
            >
              <ClipboardList className="w-4 h-4" />
              Cổng Nhân Viên
            </Link>
          )}

          {currentRole === 'QuanTriVien' && (
            <Link
              to="/admin"
              className="px-3 py-2 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded-xl text-xs font-bold flex items-center gap-1"
            >
              <ShieldCheck className="w-4 h-4" />
              Trang Quản Trị
            </Link>
          )}

          {/* Cart Button */}
          <button
            onClick={onOpenCart}
            className="relative p-2.5 bg-brand-50 hover:bg-brand-100 text-brand-600 rounded-2xl transition-transform active:scale-95 flex items-center justify-center"
            title="Xem giỏ hàng"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-brand-600 text-white text-[11px] font-black w-5 h-5 rounded-full flex items-center justify-center shadow-md animate-bounce">
                {cartCount}
              </span>
            )}
          </button>
        </div>

      </div>
    </header>
  );
}
