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
  BookOpen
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
        return { label: 'Quản Trị Viên', bg: 'bg-emerald-50 text-emerald-700 border-emerald-300' };
      case 'NhanVien':
        return { label: 'Nhân Viên', bg: 'bg-indigo-50 text-indigo-700 border-indigo-300' };
      default:
        return { label: 'Khách Hàng', bg: 'bg-orange-50 text-brand-700 border-orange-300' };
    }
  };

  const roleInfo = getRoleBadge(currentUser?.role);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-xl border-b border-orange-200/80 shadow-md shadow-orange-500/5 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-22 sm:h-24 flex items-center justify-between gap-4">
        
        {/* Brand Logo - Bigger & Bolder */}
        <Link to="/" className="flex items-center gap-3.5 group shrink-0">
          <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-tr from-brand-600 via-orange-500 to-amber-400 flex items-center justify-center text-white shadow-xl shadow-brand-500/30 group-hover:scale-108 group-hover:rotate-3 transition-all duration-300">
            <UtensilsCrossed className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2.3]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-2xl sm:text-3xl font-black bg-gradient-to-r from-brand-600 via-orange-600 to-amber-600 bg-clip-text text-transparent tracking-tight">
                F&B Delights
              </span>
              <span className="text-[11px] font-black uppercase px-2 py-0.5 rounded-lg bg-brand-50 text-brand-700 border border-brand-200">
                PRO
              </span>
            </div>
            <span className="block text-xs sm:text-sm font-extrabold text-slate-500 tracking-wide mt-0.5">
              Đồ Ăn & Thức Uống CS403C
            </span>
          </div>
        </Link>

        {/* Navigation Links - Bigger & Prominent */}
        {(!currentUser || currentUser.role === 'KhachHang') && (
          <nav className="hidden md:flex items-center gap-2 bg-slate-100/80 p-2 rounded-2xl border border-slate-200 shadow-inner">
            <Link
              to="/"
              className={`px-5 py-2.5 sm:px-6 sm:py-3 rounded-xl text-sm sm:text-base font-black transition-all duration-200 flex items-center gap-2 ${
                location.pathname === '/'
                  ? 'bg-gradient-to-r from-brand-600 to-orange-500 text-white shadow-md shadow-brand-500/25 scale-102'
                  : 'text-slate-700 hover:text-brand-600 hover:bg-white'
              }`}
            >
              <BookOpen className="w-4 h-4 sm:w-5 sm:h-5" />
              Thực Đơn Món
            </Link>
            <Link
              to="/recommendations"
              className={`px-5 py-2.5 sm:px-6 sm:py-3 rounded-xl text-sm sm:text-base font-black flex items-center gap-2 transition-all duration-200 ${
                location.pathname === '/recommendations'
                  ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-md shadow-amber-500/25 scale-102'
                  : 'text-slate-700 hover:text-amber-600 hover:bg-white'
              }`}
            >
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400 fill-amber-400" />
              Gợi Ý Món Yêu Thích
            </Link>
            <Link
              to="/my-orders"
              className={`px-5 py-2.5 sm:px-6 sm:py-3 rounded-xl text-sm sm:text-base font-black flex items-center gap-2 transition-all duration-200 ${
                location.pathname === '/my-orders'
                  ? 'bg-gradient-to-r from-brand-600 to-orange-500 text-white shadow-md shadow-brand-500/25 scale-102'
                  : 'text-slate-700 hover:text-brand-600 hover:bg-white'
              }`}
            >
              <Clock className="w-4 h-4 sm:w-5 sm:h-5" />
              Đơn Của Tôi
            </Link>
          </nav>
        )}

        {/* Admin Navigation Shortcut */}
        {currentUser?.role === 'QuanTriVien' && (
          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/admin"
              className="px-5 py-2.5 sm:px-6 sm:py-3 rounded-2xl bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-300 text-sm font-black flex items-center gap-2.5 transition-all shadow-sm"
            >
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              Không Gian Quản Trị Hệ Thống (Admin Portal)
            </Link>
            <Link
              to="/"
              className="px-4 py-2.5 rounded-2xl text-slate-600 hover:text-slate-900 text-sm font-bold hover:bg-slate-100 transition-colors"
            >
              Xem Menu Khách
            </Link>
          </div>
        )}

        {/* Staff Navigation Shortcut */}
        {currentUser?.role === 'NhanVien' && (
          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/staff"
              className="px-5 py-2.5 sm:px-6 sm:py-3 rounded-2xl bg-indigo-50 text-indigo-800 hover:bg-indigo-100 border border-indigo-300 text-sm font-black flex items-center gap-2.5 transition-all shadow-sm"
            >
              <UserCheck className="w-5 h-5 text-indigo-600" />
              Cổng Quản Lý Đơn & Chấm Công (Staff Portal)
            </Link>
            <Link
              to="/"
              className="px-4 py-2.5 rounded-2xl text-slate-600 hover:text-slate-900 text-sm font-bold hover:bg-slate-100 transition-colors"
            >
              Xem Menu Khách
            </Link>
          </div>
        )}

        {/* Right Section: User & Cart */}
        <div className="flex items-center gap-3 sm:gap-4">
          
          {/* Cart Button (Always prominent for customer/guests) */}
          {(!currentUser || currentUser.role === 'KhachHang') && (
            <button
              onClick={onOpenCart}
              className="relative p-3 sm:p-3.5 bg-gradient-to-tr from-brand-50 via-orange-100/70 to-amber-100/60 hover:from-brand-100 hover:to-orange-200 text-brand-700 rounded-2xl transition-all active:scale-95 flex items-center justify-center border border-orange-300/80 shadow-sm group"
              title="Mở giỏ hàng của tôi"
            >
              <ShoppingBag className="w-6 h-6 group-hover:scale-115 transition-transform" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-gradient-to-r from-brand-600 to-rose-500 text-white text-xs font-black w-6 h-6 rounded-full flex items-center justify-center shadow-lg animate-bounce border-2 border-white">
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
                className="flex items-center gap-3 p-2 pr-4 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200/90 shadow-sm hover:shadow-md transition-all"
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white text-sm font-black shadow-md ${
                  currentUser.role === 'QuanTriVien'
                    ? 'bg-gradient-to-tr from-emerald-600 to-teal-400'
                    : currentUser.role === 'NhanVien'
                    ? 'bg-gradient-to-tr from-indigo-600 to-blue-400'
                    : 'bg-gradient-to-tr from-brand-600 to-amber-400'
                }`}>
                  {currentUser.name ? currentUser.name.charAt(0).toUpperCase() : 'U'}
                </div>

                <div className="text-left hidden sm:block">
                  <div className="text-sm font-black text-slate-900 leading-tight max-w-[140px] truncate">
                    {currentUser.name}
                  </div>
                  <span className={`inline-block text-[11px] font-black px-2 py-0.5 rounded-md border mt-0.5 ${roleInfo.bg}`}>
                    {roleInfo.label}
                  </span>
                </div>

                <ChevronDown className="w-4 h-4 text-slate-400" />
              </button>

              {/* Dropdown Menu */}
              {isUserDropdownOpen && (
                <>
                  <div
                    className="fixed inset-0 z-30"
                    onClick={() => setIsUserDropdownOpen(false)}
                  />
                  <div className="absolute right-0 mt-2 w-72 bg-white rounded-3xl border border-slate-200 shadow-2xl p-2.5 z-40 animate-scale-up space-y-1">
                    
                    <div className="p-3.5 bg-slate-50 rounded-2xl mb-1.5 border border-slate-100">
                      <div className="text-sm font-black text-slate-900">{currentUser.name}</div>
                      <div className="text-xs text-slate-500 truncate mt-0.5">{currentUser.email}</div>
                      <div className="mt-2 inline-block text-xs font-black px-2.5 py-1 rounded-lg border bg-white text-slate-800 shadow-2xs">
                        Vai trò: <strong className="text-brand-600">{roleInfo.label}</strong>
                      </div>
                    </div>

                    {currentUser.role === 'QuanTriVien' && (
                      <button
                        onClick={() => {
                          setIsUserDropdownOpen(false);
                          navigate('/admin');
                        }}
                        className="w-full flex items-center gap-3 px-3.5 py-2.5 text-xs sm:text-sm font-extrabold text-emerald-700 hover:bg-emerald-50 rounded-xl transition-colors text-left"
                      >
                        <ShieldCheck className="w-5 h-5 text-emerald-600" />
                        Bảng điều khiển Admin
                      </button>
                    )}

                    {currentUser.role === 'NhanVien' && (
                      <button
                        onClick={() => {
                          setIsUserDropdownOpen(false);
                          navigate('/staff');
                        }}
                        className="w-full flex items-center gap-3 px-3.5 py-2.5 text-xs sm:text-sm font-extrabold text-indigo-700 hover:bg-indigo-50 rounded-xl transition-colors text-left"
                      >
                        <UserCheck className="w-5 h-5 text-indigo-600" />
                        Bàn giao ca & Duyệt đơn
                      </button>
                    )}

                    {currentUser.role === 'KhachHang' && (
                      <button
                        onClick={() => {
                          setIsUserDropdownOpen(false);
                          navigate('/my-orders');
                        }}
                        className="w-full flex items-center gap-3 px-3.5 py-2.5 text-xs sm:text-sm font-extrabold text-slate-700 hover:bg-orange-50 hover:text-brand-600 rounded-xl transition-colors text-left"
                      >
                        <Clock className="w-5 h-5 text-brand-600" />
                        Lịch sử đơn đặt hàng
                      </button>
                    )}

                    <div className="border-t border-slate-100 my-1 pt-1">
                      <button
                        onClick={() => {
                          setIsUserDropdownOpen(false);
                          onLogout();
                        }}
                        className="w-full flex items-center gap-3 px-3.5 py-2.5 text-xs sm:text-sm font-extrabold text-rose-600 hover:bg-rose-50 rounded-xl transition-colors text-left"
                      >
                        <LogOut className="w-5 h-5" />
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
              className="flex items-center gap-2 py-3 px-6 rounded-2xl bg-gradient-to-r from-brand-600 to-orange-500 hover:from-brand-500 hover:to-orange-400 text-white font-black text-sm shadow-lg shadow-brand-500/25 active:scale-95 transition-all"
            >
              <User className="w-5 h-5" />
              <span>Đăng Nhập</span>
            </Link>
          )}

        </div>

      </div>
    </header>
  );
}