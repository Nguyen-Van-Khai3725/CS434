import React from 'react';
import { X, Trash2, ArrowRight, ShoppingBag, Sparkles } from 'lucide-react';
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
        className="absolute inset-0 bg-slate-900/50 backdrop-blur-xs transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col border-l border-slate-100 animate-slide-right">
          
          {/* Header */}
          <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-gradient-to-r from-orange-50/60 to-amber-50/60">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-brand-500 text-white flex items-center justify-center shadow-md shadow-brand-500/20">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <div>
                <h2 className="font-black text-slate-900 text-base">Giỏ Hàng Của Bạn</h2>
                <span className="text-[11px] text-slate-400 font-medium">
                  {cartItems.reduce((s, i) => s + i.SoLuong, 0)} phần món đã chọn
                </span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-700 rounded-xl hover:bg-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-3.5">
            {cartItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center text-slate-400 py-16 space-y-3">
                <div className="w-20 h-20 rounded-3xl bg-orange-50 flex items-center justify-center text-orange-300">
                  <ShoppingBag className="w-10 h-10" />
                </div>
                <p className="font-extrabold text-slate-700 text-base">Giỏ hàng của bạn đang trống</p>
                <p className="text-xs text-slate-400 max-w-xs leading-relaxed">
                  Hãy dạo quanh thực đơn và chọn cho mình những món ăn, thức uống hấp dẫn nhé!
                </p>
                <button
                  onClick={onClose}
                  className="mt-2 px-5 py-2.5 rounded-2xl bg-brand-500 text-white font-bold text-xs shadow-md shadow-brand-500/25"
                >
                  Khám phá thực đơn ngay
                </button>
              </div>
            ) : (
              cartItems.map((item) => (
                <div
                  key={item.MaChiTietGioHang}
                  className="p-3.5 rounded-3xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:border-brand-200 transition-all flex gap-3.5 relative group shadow-2xs"
                >
                  <img
                    src={item.HinhAnh}
                    alt={item.TenSanPham}
                    className="w-18 h-18 rounded-2xl object-cover bg-white shrink-0 shadow-2xs"
                  />
                  <div className="flex-1 min-w-0 space-y-1">
                    <h4 className="font-extrabold text-xs sm:text-sm text-slate-900 truncate">
                      {item.TenSanPham}
                    </h4>

                    <div className="text-[11px] font-bold text-brand-600">
                      {item.TenKichThuoc}
                    </div>

                    {/* Toppings list */}
                    {item.TuyChon && item.TuyChon.length > 0 && (
                      <div className="text-[10.5px] text-slate-500 leading-tight">
                        + {item.TuyChon.map(t => t.TenTuyChon).join(', ')}
                      </div>
                    )}

                    {item.GhiChu && (
                      <div className="text-[10px] text-amber-600 italic">
                        "{item.GhiChu}"
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-1.5">
                      <span className="font-black text-sm text-slate-900">
                        {formatVND(item.DonGia * item.SoLuong)}
                      </span>

                      {/* Quantity controls */}
                      <div className="flex items-center gap-1.5 bg-white border border-slate-200 rounded-xl p-0.5 shadow-2xs">
                        <button
                          onClick={() => onUpdateQuantity(item.MaChiTietGioHang, item.SoLuong - 1)}
                          className="w-6 h-6 flex items-center justify-center text-slate-500 hover:text-slate-900 text-xs rounded-lg hover:bg-slate-100 active:scale-90 transition-transform"
                        >
                          -
                        </button>
                        <span className="text-xs font-black w-5 text-center text-slate-800">{item.SoLuong}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.MaChiTietGioHang, item.SoLuong + 1)}
                          className="w-6 h-6 flex items-center justify-center text-slate-500 hover:text-slate-900 text-xs rounded-lg hover:bg-slate-100 active:scale-90 transition-transform"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => onRemoveItem(item.MaChiTietGioHang)}
                    className="text-slate-300 hover:text-rose-500 transition-colors p-1"
                    title="Xóa món"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Footer Checkout Summary */}
          {cartItems.length > 0 && (
            <div className="p-5 border-t border-slate-100 bg-slate-50/80 space-y-3.5 shrink-0">
              <div className="space-y-1.5 text-xs text-slate-600">
                <div className="flex justify-between">
                  <span>Tạm tính tiền món</span>
                  <span className="font-bold text-slate-900">{formatVND(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Phí giao hàng</span>
                  <span className="font-bold text-slate-900">{formatVND(shippingFee)}</span>
                </div>
                <div className="flex justify-between text-sm font-black text-slate-900 pt-2 border-t border-slate-200">
                  <span>Tổng thanh toán</span>
                  <span className="text-brand-600 font-black text-lg">{formatVND(total)}</span>
                </div>
              </div>

              <Link
                to="/checkout"
                onClick={onClose}
                className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-brand-600 to-orange-500 hover:from-brand-500 hover:to-orange-400 text-white font-black text-xs sm:text-sm shadow-xl shadow-brand-500/25 flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
              >
                Tiến Hành Đặt Món
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
