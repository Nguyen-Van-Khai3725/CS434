import React from 'react';
import { X, Trash2, ArrowRight, ShoppingBag } from 'lucide-react';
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
        className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
          
          {/* Header */}
          <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-orange-50/50">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-brand-600" />
              <h2 className="font-extrabold text-gray-900 text-lg">Giỏ Hàng Của Bạn</h2>
              <span className="text-xs bg-brand-500 text-white font-bold px-2 py-0.5 rounded-full">
                {cartItems.reduce((s, i) => s + i.SoLuong, 0)}
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600 rounded-xl hover:bg-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {cartItems.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center text-gray-400 py-12">
                <div className="w-20 h-20 rounded-full bg-orange-50 flex items-center justify-center mb-4 text-orange-300">
                  <ShoppingBag className="w-10 h-10" />
                </div>
                <p className="font-bold text-gray-600 mb-1">Giỏ hàng của bạn đang trống</p>
                <p className="text-xs text-gray-400 max-w-xs">
                  Hãy dạo quanh thực đơn và chọn cho mình những món ăn, thức uống hấp dẫn nhé!
                </p>
              </div>
            ) : (
              cartItems.map((item) => (
                <div
                  key={item.MaChiTietGioHang}
                  className="p-3.5 rounded-2xl border border-gray-100 bg-gray-50/50 flex gap-3 relative group"
                >
                  <img
                    src={item.HinhAnh}
                    alt={item.TenSanPham}
                    className="w-18 h-18 rounded-xl object-cover bg-white shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-sm text-gray-900 truncate">
                      {item.TenSanPham}
                    </h4>
                    <p className="text-xs text-brand-600 font-semibold mb-1">
                      {item.TenKichThuoc}
                    </p>

                    {/* Toppings list */}
                    {item.TuyChon && item.TuyChon.length > 0 && (
                      <div className="text-[11px] text-gray-500 mb-2 leading-tight">
                        + {item.TuyChon.map(t => t.TenTuyChon).join(', ')}
                      </div>
                    )}

                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-sm text-gray-900">
                        {formatVND(item.DonGia * item.SoLuong)}
                      </span>

                      {/* Quantity controls */}
                      <div className="flex items-center gap-1.5 bg-white border border-gray-200 rounded-lg p-0.5 shadow-xs">
                        <button
                          onClick={() => onUpdateQuantity(item.MaChiTietGioHang, item.SoLuong - 1)}
                          className="w-5 h-5 flex items-center justify-center text-gray-500 hover:text-gray-800 text-xs"
                        >
                          -
                        </button>
                        <span className="text-xs font-bold w-4 text-center">{item.SoLuong}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.MaChiTietGioHang, item.SoLuong + 1)}
                          className="w-5 h-5 flex items-center justify-center text-gray-500 hover:text-gray-800 text-xs"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => onRemoveItem(item.MaChiTietGioHang)}
                    className="text-gray-300 hover:text-red-500 transition-colors p-1"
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
            <div className="p-5 border-t border-gray-100 bg-gray-50/70 space-y-3">
              <div className="space-y-1.5 text-xs text-gray-600">
                <div className="flex justify-between">
                  <span>Tạm tính tiền món</span>
                  <span className="font-semibold text-gray-900">{formatVND(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Phí giao hàng dự kiến</span>
                  <span className="font-semibold text-gray-900">{formatVND(shippingFee)}</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-gray-900 pt-2 border-t border-gray-200">
                  <span>Tổng thanh toán</span>
                  <span className="text-brand-600 font-extrabold text-base">{formatVND(total)}</span>
                </div>
              </div>

              <Link
                to="/checkout"
                onClick={onClose}
                className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-brand-600 to-orange-500 hover:from-brand-500 hover:to-orange-400 text-white font-bold text-sm shadow-lg shadow-brand-500/25 flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
              >
                Tiến hành đặt hàng
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
