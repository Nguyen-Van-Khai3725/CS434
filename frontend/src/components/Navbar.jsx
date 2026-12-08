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
import AccountModal from './AccountModal';

export default function Navbar({
  cartCount = 0,
  currentUser,
  onLogout,
  onOpenCart
}) {
  const location = useLocation();
  const navigate = useNavigate();
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const [isAccountModalOpen, setIsAccountModalOpen] = useState(false);

  // Get Role details (Unified Orange & White Brand Theme)
  const getRoleBadge = (role) => {
    switch (role) {
      case 'QuanTriVien':
        return { label: 'Quản Trị Viên', bg: 'bg-orange-50 text-brand-700 border-orange-200' };
      case 'NhanVien':
        return { label: 'Nhân Viên', bg: 'bg-amber-50 text-amber-800 border-amber-200' };
      default:
        return { label: 'Khách Hàng', bg: 'bg-orange-50 text-brand-700 border-orange-200' };
    }
  };

  const roleInfo = getRoleBadge(currentUser?.role);

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-orange-100 shadow-xs transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 sm:h-20 flex items-center justify-between gap-4 lg:gap-8">
        
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-3 group shrink-0">
          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-tr from-brand-600 via-orange-500 to-amber-400 flex items-center justify-center text-white shadow-md shadow-brand-500/20 group-hover:scale-105 transition-all">
            <UtensilsCrossed className="w-5 h-5 stroke-[2.2]" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xl sm:text-2xl font-black bg-gradient-to-r from-brand-600 via-orange-600 to-amber-600 bg-clip-text text-transparent tracking-tight">
                F&B Store
              </span>
              <span className="text-[10px] font-black uppercase px-1.5 py-0.2 rounded-md bg-brand-50 text-brand-700 border border-brand-200">
                PRO
              </span>
            </div>
            <span className="block text-[11px] font-bold text-slate-400 tracking-wide">
              Đồ Ăn & Thức Uống CS403C
            </span>
          </div>
        </Link>

        {/* Navigation Links - Expanded & Beautifully Balanced Across the Middle */}
        {(!currentUser || currentUser.role === 'KhachHang') && (
          <nav className="hidden md:flex items-center justify-between gap-2 bg-slate-100/90 p-1.5 rounded-2xl border border-slate-200/80 shadow-2xs flex-1 max-w-2xl mx-2 lg:mx-6">
            <Link
              to="/"
              className={`flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 flex items-center justify-center gap-2 text-center whitespace-nowrap ${
                location.pathname === '/'
                  ? 'bg-white text-brand-600 shadow-sm border border-orange-200 font-black'
                  : 'text-slate-600 hover:text-brand-600 hover:bg-white/60'
              }`}
            >
              <BookOpen className="w-4 h-4 text-brand-500 shrink-0" />
              <span>Thực Đơn Món</span>
            </Link>
            <Link
              to="/recommendations"
              className={`flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 flex items-center justify-center gap-2 text-center whitespace-nowrap ${
                location.pathname === '/recommendations'
                  ? 'bg-white text-amber-600 shadow-sm border border-amber-200 font-black'
                  : 'text-slate-600 hover:text-amber-600 hover:bg-white/60'
              }`}
            >
              <Sparkles className="w-4 h-4 text-amber-500 fill-amber-500 shrink-0" />
              <span>Gợi Ý Món Yêu Thích</span>
            </Link>
            <Link
              to="/cart"
              className={`flex-1 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 flex items-center justify-center gap-1.5 text-center whitespace-nowrap ${
                location.pathname === '/cart'
                  ? 'bg-white text-brand-600 shadow-sm border border-orange-200 font-black'
                  : 'text-slate-600 hover:text-brand-600 hover:bg-white/60'
              }`}
            >
              <ShoppingBag className="w-4 h-4 text-brand-500 shrink-0" />
              <span>Giỏ Hàng</span>
              {cartCount > 0 && (
                <span className="text-[10px] font-black px-1.5 py-0.2 rounded-full bg-brand-500 text-white shadow-2xs">
                  {cartCount}
                </span>
              )}
            </Link>
            <Link
              to="/my-orders"
              className={`flex-1 py-2.5 px-3 sm:px-4 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 flex items-center justify-center gap-2 text-center whitespace-nowrap ${
                location.pathname === '/my-orders'
                  ? 'bg-white text-brand-600 shadow-sm border border-orange-200 font-black'
                  : 'text-slate-600 hover:text-brand-600 hover:bg-white/60'
              }`}
            >
              <Clock className="w-4 h-4 text-brand-500 shrink-0" />
              <span>Đơn Của Tôi</span>
            </Link>
          </nav>
        )}

        {/* Admin Navigation Shortcut */}
        {currentUser?.role === 'QuanTriVien' && (
          <div className="hidden md:flex items-center gap-3 flex-1 justify-center max-w-2xl">
            <Link
              to="/admin"
              className="px-5 py-2.5 rounded-2xl bg-orange-50 text-brand-700 hover:bg-orange-100 border border-orange-200 text-xs sm:text-sm font-black flex items-center gap-2 transition-all shadow-2xs"
            >
              <ShieldCheck className="w-4 h-4 text-brand-500" />
              Không Gian Quản Trị Hệ Thống (Admin)
            </Link>
            <Link
              to="/staff"
              className="px-4 py-2.5 rounded-2xl text-slate-600 hover:text-brand-600 hover:bg-orange-50/60 text-xs font-bold transition-colors"
            >
              Cổng Nhân Viên
            </Link>
            <Link
              to="/"
              className="px-4 py-2.5 rounded-2xl text-slate-600 hover:text-brand-600 hover:bg-orange-50/60 text-xs font-bold transition-colors"
            >
              Xem Menu Khách
            </Link>
          </div>
        )}

        {/* Staff Navigation Shortcut */}
        {currentUser?.role === 'NhanVien' && (
          <div className="hidden md:flex items-center gap-3 flex-1 justify-center max-w-2xl">
            <Link
              to="/staff"
              className="px-5 py-2.5 rounded-2xl bg-orange-50 text-brand-700 hover:bg-orange-100 border border-orange-200 text-xs sm:text-sm font-black flex items-center gap-2 transition-all shadow-2xs"
            >
              <UserCheck className="w-4 h-4 text-brand-500" />
              Cổng Quản Lý Đơn & Chấm Công (Staff)
            </Link>
            <Link
              to="/"
              className="px-4 py-2.5 rounded-2xl text-slate-600 hover:text-brand-600 hover:bg-orange-50/60 text-xs font-bold transition-colors"
            >
              Xem Menu Khách
            </Link>
          </div>
        )}

        {/* Right Section: User & Cart */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          
          {/* Cart Button */}
          {(!currentUser || currentUser.role === 'KhachHang') && (
            <button
              onClick={onOpenCart}
              className="relative p-2.5 bg-gradient-to-tr from-brand-50 to-orange-100/60 hover:from-brand-100 hover:to-orange-200 text-brand-700 rounded-2xl transition-all active:scale-95 flex items-center justify-center border border-orange-200 shadow-2xs group"
              title="Mở giỏ hàng của tôi"
            >
              <ShoppingBag className="w-5 h-5 group-hover:scale-110 transition-transform" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-brand-600 to-rose-500 text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center shadow-md animate-bounce border-2 border-white">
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
                className="flex items-center gap-2.5 p-1.5 pr-3 rounded-2xl bg-white hover:bg-orange-50/40 border border-slate-200/90 shadow-2xs transition-all cursor-pointer"
              >
                <div className="w-8 h-8 rounded-xl flex items-center justify-center text-white text-xs font-black shadow-xs bg-gradient-to-tr from-brand-600 via-orange-500 to-amber-400">
                  {currentUser.name ? currentUser.name.charAt(0).toUpperCase() : 'U'}
                </div>

                <div className="text-left hidden sm:block">
                  <div className="text-xs font-bold text-slate-800 leading-tight max-w-[130px] truncate">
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
                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-3xl border border-slate-200 shadow-2xl p-2 z-40 animate-scale-up space-y-1">
                    
                    <div className="p-3 bg-gradient-to-r from-orange-50/80 to-amber-50/40 rounded-2xl mb-1 border border-orange-100">
                      <div className="text-xs font-black text-slate-900">{currentUser.name}</div>
                      <div className="text-[11px] text-slate-500 truncate mt-0.5">{currentUser.email}</div>
                      <div className="mt-1.5 inline-block text-[10px] font-black px-2 py-0.5 rounded-md border bg-white text-brand-700 border-orange-200 shadow-2xs">
                        Vai trò: {roleInfo.label}
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setIsUserDropdownOpen(false);
                        setIsAccountModalOpen(true);
                      }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-orange-50 hover:text-brand-600 rounded-xl transition-colors text-left cursor-pointer"
                    >
                      <User className="w-4 h-4 text-brand-600" />
                      Thông tin tài khoản & Địa chỉ
                    </button>

                    {currentUser.role === 'QuanTriVien' && (
                      <button
                        onClick={() => {
                          setIsUserDropdownOpen(false);
                          navigate('/admin');
                        }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-bold text-brand-700 hover:bg-orange-50 rounded-xl transition-colors text-left cursor-pointer"
                      >
                        <ShieldCheck className="w-4 h-4 text-brand-500" />
                        Bảng điều khiển Admin
                      </button>
                    )}

                    {currentUser.role === 'NhanVien' && (
                      <button
                        onClick={() => {
                          setIsUserDropdownOpen(false);
                          navigate('/staff');
                        }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-bold text-brand-700 hover:bg-orange-50 rounded-xl transition-colors text-left cursor-pointer"
                      >
                        <UserCheck className="w-4 h-4 text-brand-500" />
                        Bàn giao ca & Duyệt đơn
                      </button>
                    )}

                    {currentUser.role === 'KhachHang' && (
                      <button
                        onClick={() => {
                          setIsUserDropdownOpen(false);
                          navigate('/my-orders');
                        }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-orange-50 hover:text-brand-600 rounded-xl transition-colors text-left cursor-pointer"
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
                        className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-bold text-rose-600 hover:bg-rose-50 rounded-xl transition-colors text-left cursor-pointer"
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
              className="flex items-center gap-2 py-2.5 px-4.5 rounded-2xl bg-gradient-to-r from-brand-600 to-orange-500 hover:from-brand-500 hover:to-orange-400 text-white font-extrabold text-xs shadow-md shadow-brand-500/20 active:scale-95 transition-all"
            >
              <User className="w-4 h-4" />
              <span>Đăng Nhập</span>
            </Link>
          )}

        </div>

      </div>
    </header>

    {/* Account Profile & Address Modal (Directly Connected to MySQL) */}
    <AccountModal
      isOpen={isAccountModalOpen}
      onClose={() => setIsAccountModalOpen(false)}
      currentUser={currentUser}
      onUserUpdated={() => {
        window.location.reload();
      }}
    />
  </>
);
}