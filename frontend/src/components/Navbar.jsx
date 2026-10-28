import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ShoppingBag,
  Sparkles,
  LogOut,
  UtensilsCrossed,
  ShieldCheck,
  UserCheck,
  User,
  ChevronDown,
  Clock,
  Layers
} from 'lucide-react';

export default function Navbar({
  cartCount = 0,
  currentUser,
  onLogout,
  onOpenCart
}) {
  const location = useLocation();
  const navigate = useNavigate();
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);

  // Get Role details
  const getRoleBadge = (role) => {
    switch (role) {
      case 'QuanTriVien':
        return { label: 'Quản Trị Viên', bg: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20' };
      case 'NhanVien':
        return { label: 'Nhân Viên', bg: 'bg-indigo-500/10 text-indigo-600 border-indigo-500/20' };
      default:
        return { label: 'Khách Hàng', bg: 'bg-brand-500/10 text-brand-600 border-brand-500/20' };
    }
  };

  const roleInfo = getRoleBadge(currentUser?.role);

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-xl border-b border-orange-100/80 shadow-xs transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-3 group shrink-0">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-brand-600 via-orange-500 to-amber-400 flex items-center justify-center text-white shadow-lg shadow-brand-500/25 group-hover:scale-105 group-hover:rotate-3 transition-all duration-300">
            <UtensilsCrossed className="w-5 h-5 stroke-[2.2]" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xl font-black bg-gradient-to-r from-brand-600 via-orange-600 to-amber-600 bg-clip-text text-transparent tracking-tight">
                F&B Delights
              </span>
              <span className="text-[10px] font-black uppercase px-1.5 py-0.5 rounded-md bg-brand-50 text-brand-600 border border-brand-200/60">
                PRO
              </span>
            </div>
            <span className="block text-[11px] font-bold text-slate-400 tracking-wide">
              Đồ Ăn & Thức Uống CS403C
            </span>
          </div>
        </Link>

        {/* Navigation Links (Customer only or general exploration) */}
        {(!currentUser || currentUser.role === 'KhachHang') && (
          <nav className="hidden md:flex items-center gap-1.5 bg-slate-100/70 p-1.5 rounded-2xl border border-slate-200/50">
            <Link
              to="/"
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 ${
                location.pathname === '/'
                  ? 'bg-white text-brand-600 shadow-sm'
                  : 'text-slate-600 hover:text-brand-600 hover:bg-white/60'
              }`}
            >
              Thực Đơn Món
            </Link>
            <Link
              to="/recommendations"
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all duration-200 ${
                location.pathname === '/recommendations'
                  ? 'bg-white text-amber-600 shadow-sm'
                  : 'text-slate-600 hover:text-amber-600 hover:bg-white/60'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              Gợi Ý Món Yêu Thích
            </Link>
            <Link
              to="/my-orders"
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 ${
                location.pathname === '/my-orders'
                  ? 'bg-white text-brand-600 shadow-sm'
                  : 'text-slate-600 hover:text-brand-600 hover:bg-white/60'
              }`}
            >
              Đơn Của Tôi
            </Link>
          </nav>
        )}

        {/* Admin Navigation Shortcut */}
        {currentUser?.role === 'QuanTriVien' && (
          <div className="hidden md:flex items-center gap-2">
            <Link
              to="/admin"
              className="px-4 py-2 rounded-xl bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 text-xs font-extrabold flex items-center gap-2 transition-all shadow-xs"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              Trang Quản Trị Hệ Thống (Admin Portal)
            </Link>
            <Link
              to="/"
              className="px-3.5 py-2 rounded-xl text-slate-500 hover:text-slate-800 text-xs font-semibold hover:bg-slate-100 transition-colors"
            >
              Xem Menu Khách
            </Link>
          </div>
        )}

        {/* Staff Navigation Shortcut */}
        {currentUser?.role === 'NhanVien' && (
          <div className="hidden md:flex items-center gap-2">
            <Link
              to="/staff"
              className="px-4 py-2 rounded-xl bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border border-indigo-200 text-xs font-extrabold flex items-center gap-2 transition-all shadow-xs"
            >
              <UserCheck className="w-4 h-4 text-indigo-600" />
              Cổng Quản Lý Đơn & Chấm Công (Staff Portal)
            </Link>
            <Link
              to="/"
              className="px-3.5 py-2 rounded-xl text-slate-500 hover:text-slate-800 text-xs font-semibold hover:bg-slate-100 transition-colors"
            >
              Xem Menu Khách
            </Link>
          </div>
        )}

        {/* Right Section: User & Cart */}
        <div className="flex items-center gap-3">
          
          {/* Cart Button (Always visible for customers/guests) */}
          {(!currentUser || currentUser.role === 'KhachHang') && (
            <button
              onClick={onOpenCart}
              className="relative p-2.5 bg-gradient-to-tr from-brand-50 to-orange-100/50 hover:from-brand-100 hover:to-orange-200/50 text-brand-600 rounded-2xl transition-all active:scale-95 flex items-center justify-center border border-orange-200/60 shadow-xs group"
              title="Xem giỏ hàng"
            >
              <ShoppingBag className="w-5 h-5 group-hover:scale-110 transition-transform" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-brand-600 to-orange-500 text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center shadow-md animate-bounce border-2 border-white">
                  {cartCount}
                </span>
              )}
            </button>
          )}

          {/* User Profile Pill or Login Button */}
          {currentUser ? (
            <div className="relative">
              <button
                onClick={() => setIsUserDropdownOpen(!isUserDropdownOpen)}
                className="flex items-center gap-2.5 p-1.5 pr-3 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200 shadow-xs transition-all"
              >
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-white text-xs font-black shadow-xs ${
                  currentUser.role === 'QuanTriVien'
                    ? 'bg-gradient-to-tr from-emerald-600 to-teal-400'
                    : currentUser.role === 'NhanVien'
                    ? 'bg-gradient-to-tr from-indigo-600 to-blue-400'
                    : 'bg-gradient-to-tr from-brand-600 to-amber-400'
                }`}>
                  {currentUser.name ? currentUser.name.charAt(0).toUpperCase() : 'U'}
                </div>

                <div className="text-left hidden sm:block">
                  <div className="text-xs font-bold text-slate-800 leading-tight max-w-[120px] truncate">
                    {currentUser.name}
                  </div>
                  <span className={`inline-block text-[10px] font-extrabold px-1.5 py-0.2 rounded-md border mt-0.5 ${roleInfo.bg}`}>
                    {roleInfo.label}
                  </span>
                </div>

                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {/* Dropdown Menu */}
              {isUserDropdownOpen && (
                <>
                  <div
                    className="fixed inset-0 z-30"
                    onClick={() => setIsUserDropdownOpen(false)}
                  />
                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-3xl border border-slate-100 shadow-2xl p-2 z-40 animate-scale-up space-y-1">
                    
                    <div className="p-3 bg-slate-50 rounded-2xl mb-1">
                      <div className="text-xs font-bold text-slate-900">{currentUser.name}</div>
                      <div className="text-[11px] text-slate-500 truncate">{currentUser.email}</div>
                      <div className="mt-1.5 inline-block text-[10px] font-black px-2 py-0.5 rounded-md border bg-white text-slate-700">
                        Vai trò: <strong className="text-brand-600">{roleInfo.label}</strong>
                      </div>
                    </div>

                    {currentUser.role === 'QuanTriVien' && (
                      <button
                        onClick={() => {
                          setIsUserDropdownOpen(false);
                          navigate('/admin');
                        }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-bold text-emerald-700 hover:bg-emerald-50 rounded-xl transition-colors text-left"
                      >
                        <ShieldCheck className="w-4 h-4 text-emerald-600" />
                        Bảng điều khiển Admin
                      </button>
                    )}

                    {currentUser.role === 'NhanVien' && (
                      <button
                        onClick={() => {
                          setIsUserDropdownOpen(false);
                          navigate('/staff');
                        }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-bold text-indigo-700 hover:bg-indigo-50 rounded-xl transition-colors text-left"
                      >
                        <UserCheck className="w-4 h-4 text-indigo-600" />
                        Bàn giao ca & Duyệt đơn
                      </button>
                    )}

                    {currentUser.role === 'KhachHang' && (
                      <button
                        onClick={() => {
                          setIsUserDropdownOpen(false);
                          navigate('/my-orders');
                        }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 rounded-xl transition-colors text-left"
                      >
                        <Clock className="w-4 h-4 text-brand-600" />
                        Lịch sử đơn đặt hàng
                      </button>
                    )}

                    <div className="border-t border-slate-100 my-1 pt-1">
                      <button
                        onClick={() => {
                          setIsUserDropdownOpen(false);
                          onLogout();
                        }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-bold text-rose-600 hover:bg-rose-50 rounded-xl transition-colors text-left"
                      >
                        <LogOut className="w-4 h-4" />
                        Đăng xuất tài khoản
                      </button>
                    </div>

                  </div>
                </>
              )}
            </div>
          ) : (
            <Link
              to="/login"
              className="flex items-center gap-2 py-2 px-4 rounded-2xl bg-gradient-to-r from-brand-600 to-orange-500 hover:from-brand-500 hover:to-orange-400 text-white font-extrabold text-xs shadow-md shadow-brand-500/20 active:scale-95 transition-all"
            >
              <User className="w-4 h-4" />
              <span>Đăng Nhập</span>
            </Link>
          )}

        </div>

      </div>
    </header>
  );
}
