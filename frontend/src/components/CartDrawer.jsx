import React from 'react';
import { X, Trash2, ArrowRight, ShoppingBag, Plus, Minus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatVND } from '../utils/currency';

export default function CartDrawer({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem }) {
  if (!isOpen) return null;

  const subtotal = cartItems.reduce((sum, item) => sum + (item.DonGia * item.SoLuong), 0);
  const shippingFee = cartItems.length > 0 ? 15000 : 0;
  const total = subtotal + shippingFee;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-fade-in">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-6 sm:pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col border-l border-slate-200 animate-slide-right">
          
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between bg-gradient-to-r from-orange-50 via-amber-50 to-orange-50/50 shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-600 to-orange-500 text-white flex items-center justify-center shadow-md shadow-brand-500/25">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-black text-slate-900 text-base sm:text-lg">Giỏ Hàng Của Tôi</h2>
                <span className="text-xs text-brand-600 font-extrabold">
                  {cartItems.reduce((s, i) => s + i.SoLuong, 0)} món đã chọn
                </span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-800 rounded-2xl hover:bg-white border border-transparent hover:border-slate-200 transition-all shadow-xs"
              title="Đóng giỏ hàng"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3.5 divide-y divide-slate-100">
            {cartItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center text-slate-400 py-16 space-y-4">
                <div className="w-24 h-24 rounded-3xl bg-orange-50 flex items-center justify-center text-orange-400 border border-orange-100 shadow-inner">
                  <ShoppingBag className="w-12 h-12" />
                </div>
                <div>
                  <p className="font-black text-slate-800 text-lg">Giỏ hàng của bạn đang trống</p>
                  <p className="text-xs text-slate-400 max-w-xs mt-1 leading-relaxed">
                    Hãy dạo quanh thực đơn và chọn cho mình những món ăn, thức uống hấp dẫn nhé!
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="px-6 py-3 rounded-2xl bg-gradient-to-r from-brand-600 to-orange-500 text-white font-black text-xs sm:text-sm shadow-lg shadow-brand-500/25 hover:from-brand-500 hover:to-orange-400 transition-all active:scale-95"
                >
                  Khám phá thực đơn ngay
                </button>
              </div>
            ) : (
              cartItems.map((item) => (
                <div
                  key={item.MaChiTietGioHang}
                  className="pt-3.5 first:pt-0 flex gap-3.5 items-start group relative"
                >
                  <div className="w-20 h-20 rounded-2xl overflow-hidden bg-slate-100 shrink-0 border border-slate-200/80 shadow-sm relative">
                    <img
                      src={item.HinhAnh}
                      alt={item.TenSanPham}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://images.unsplash.com/photo-1756132540944-ad87ca91f358?w=500';
                      }}
                    />
                  </div>

                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-black text-sm text-slate-900 group-hover:text-brand-600 transition-colors line-clamp-1">
                        {item.TenSanPham}
                      </h4>
                      <button
                        onClick={() => onRemoveItem(item.MaChiTietGioHang)}
                        className="text-slate-300 hover:text-rose-500 transition-colors p-1 -mr-1"
                        title="Xóa món"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-md bg-orange-50 text-brand-700 border border-orange-200/60">
                        {item.TenKichThuoc || 'Tiêu chuẩn'}
                      </span>
                    </div>

                    {/* Toppings list */}
                    {item.TuyChon && item.TuyChon.length > 0 && (
                      <div className="text-[11px] text-slate-500 font-medium leading-tight pt-0.5">
                        <span className="text-slate-400">Topping:</span>{' '}
                        {item.TuyChon.map(t => t.TenTuyChon).join(', ')}
                      </div>
                    )}

                    {item.GhiChu && (
                      <div className="text-[10.5px] text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md inline-block italic">
                        "{item.GhiChu}"
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-2">
                      <span className="font-black text-sm sm:text-base text-slate-900">
                        {formatVND(item.DonGia * item.SoLuong)}
                      </span>

                      {/* Quantity controls */}
                      <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-xl p-1 shadow-xs">
                        <button
                          onClick={() => onUpdateQuantity(item.MaChiTietGioHang, item.SoLuong - 1)}
                          className="w-6 h-6 flex items-center justify-center text-slate-600 hover:text-slate-900 bg-white hover:bg-slate-100 rounded-lg shadow-xs active:scale-90 transition-all"
                          title="Giảm số lượng"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-black w-6 text-center text-slate-900">
                          {item.SoLuong}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.MaChiTietGioHang, item.SoLuong + 1)}
                          className="w-6 h-6 flex items-center justify-center text-slate-600 hover:text-slate-900 bg-white hover:bg-slate-100 rounded-lg shadow-xs active:scale-90 transition-all"
                          title="Tăng số lượng"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Checkout Summary */}
          {cartItems.length > 0 && (
            <div className="p-4 sm:p-5 border-t border-slate-200 bg-slate-50/90 space-y-3 shrink-0 shadow-lg">
              <div className="space-y-1.5 text-xs text-slate-600 font-medium">
                <div className="flex justify-between">
                  <span>Tạm tính tiền món</span>
                  <span className="font-bold text-slate-900">{formatVND(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Phí giao hàng dự kiến</span>
                  <span className="font-bold text-slate-900">{formatVND(shippingFee)}</span>
                </div>
                <div className="flex justify-between items-baseline pt-2 border-t border-slate-200">
                  <span className="font-black text-slate-900 text-sm">Tổng cộng</span>
                  <span className="text-brand-600 font-black text-xl">{formatVND(total)}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <Link
                  to="/cart"
                  onClick={onClose}
                  className="w-full py-3 px-3 rounded-2xl bg-white hover:bg-orange-50 text-brand-700 border border-orange-200/90 font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-xs"
                >
                  <ShoppingBag className="w-3.5 h-3.5 text-brand-500" />
                  <span>Trang Giỏ Hàng</span>
                </Link>

                <Link
                  to="/checkout"
                  onClick={onClose}
                  className="w-full py-3 px-3 rounded-2xl bg-gradient-to-r from-brand-600 via-orange-600 to-amber-500 hover:from-brand-500 hover:to-orange-400 text-white font-black text-xs shadow-md shadow-brand-500/20 flex items-center justify-center gap-1.5 transition-all active:scale-[0.98]"
                >
                  <span>Đặt Món Ngay</span>
                  <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
                </Link>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}