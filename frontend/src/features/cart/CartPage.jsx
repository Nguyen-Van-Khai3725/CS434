import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ArrowLeft,
  Tag,
  Check,
  ShieldCheck,
  Clock,
  Truck,
  Sparkles,
  Utensils,
  AlertCircle
} from 'lucide-react';
import { formatVND } from '../../utils/currency';

export default function CartPage({
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart
}) {
  const navigate = useNavigate();

  // Coupon state
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState('');

  // Available Promo Codes
  const validCoupons = {
    FNB20: { code: 'FNB20', label: 'Giảm 20.000đ cho đơn từ 60.000đ', discount: 20000, minOrder: 60000 },
    FREESHIP: { code: 'FREESHIP', label: 'Miễn phí giao hàng (15.000đ)', discount: 15000, isFreeShip: true, minOrder: 50000 },
    CHAOBANMOI: { code: 'CHAOBANMOI', label: 'Ưu đãi bạn mới giảm 10%', rate: 0.1, minOrder: 0 },
  };

  const totalItemsCount = cartItems.reduce((acc, item) => acc + item.SoLuong, 0);
  const subtotal = cartItems.reduce((sum, item) => sum + item.DonGia * item.SoLuong, 0);

  // Free shipping threshold at 120,000đ
  const freeShipThreshold = 120000;
  const isFreeShipEligible = subtotal >= freeShipThreshold || (appliedCoupon && appliedCoupon.isFreeShip);
  const shippingFee = cartItems.length > 0 ? (isFreeShipEligible ? 0 : 15000) : 0;

  // Calculate discount
  let discountAmount = 0;
  if (appliedCoupon) {
    if (appliedCoupon.isFreeShip) {
      discountAmount = 15000;
    } else if (appliedCoupon.discount) {
      discountAmount = appliedCoupon.discount;
    } else if (appliedCoupon.rate) {
      discountAmount = Math.round(subtotal * appliedCoupon.rate);
    }
  }

  const finalTotal = Math.max(0, subtotal + shippingFee - (appliedCoupon?.isFreeShip ? 0 : discountAmount));

  const handleApplyCoupon = (e) => {
    e?.preventDefault();
    setCouponError('');
    const code = couponCode.trim().toUpperCase();

    if (!code) {
      setCouponError('Vui lòng nhập mã ưu đãi');
      return;
    }

    const matched = validCoupons[code];
    if (!matched) {
      setCouponError('Mã ưu đãi không hợp lệ hoặc đã hết hạn');
      return;
    }

    if (subtotal < matched.minOrder) {
      setCouponError(`Đơn hàng phải tối thiểu ${formatVND(matched.minOrder)} để áp dụng mã này`);
      return;
    }

    setAppliedCoupon(matched);
    setCouponCode('');
  };

  const handleApplyQuickCoupon = (code) => {
    const matched = validCoupons[code];
    if (subtotal < matched.minOrder) {
      setCouponError(`Đơn hàng phải tối thiểu ${formatVND(matched.minOrder)} để áp dụng mã này`);
      return;
    }
    setAppliedCoupon(matched);
    setCouponError('');
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCouponError('');
  };

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-xs font-bold text-slate-400">
        <Link to="/" className="hover:text-brand-600 transition-colors">
          Trang Chủ
        </Link>
        <span>/</span>
        <span className="text-slate-800 font-black">Giỏ Hàng Của Bạn</span>
      </nav>

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-orange-100 pb-5">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-brand-600 to-orange-500 text-white flex items-center justify-center shadow-md shadow-brand-500/25 shrink-0">
            <ShoppingBag className="w-6 h-6 stroke-[2.2]" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2.5">
              <span>Giỏ Hàng Của Bạn</span>
              <span className="text-xs sm:text-sm font-black px-2.5 py-0.5 rounded-full bg-orange-50 text-brand-700 border border-orange-200">
                {totalItemsCount} món
              </span>
            </h1>
            <p className="text-xs text-slate-400 font-medium mt-0.5">
              Kiểm tra các món đã chọn, áp dụng mã ưu đãi và tiến hành đặt món
            </p>
          </div>
        </div>

        {cartItems.length > 0 && onClearCart && (
          <button
            onClick={onClearCart}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-slate-400 hover:text-rose-600 hover:bg-rose-50 border border-transparent hover:border-rose-200 transition-all cursor-pointer self-start sm:self-auto"
            title="Xóa toàn bộ món trong giỏ"
          >
            <Trash2 className="w-4 h-4" />
            <span>Xóa sạch giỏ hàng</span>
          </button>
        )}
      </div>

      {/* Cart Content: Empty State vs. 2-Column Grid */}
      {cartItems.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 sm:p-20 text-center border border-slate-200/90 shadow-xs space-y-4 max-w-2xl mx-auto my-6">
          <div className="w-24 h-24 rounded-full bg-orange-50 text-brand-500 border border-orange-200/60 flex items-center justify-center mx-auto shadow-inner">
            <ShoppingBag className="w-12 h-12 stroke-[2.2]" />
          </div>
          <div className="space-y-1">
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">
              Giỏ hàng của bạn đang trống!
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 max-w-md mx-auto leading-relaxed">
              Bạn chưa thêm món ăn hoặc thức uống nào. Hãy khám phá ngay thực đơn hơn 100 món ngon hấp dẫn của F&B Delights nhé!
            </p>
          </div>
          <div className="pt-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-brand-600 to-orange-500 hover:from-brand-500 hover:to-orange-400 text-white font-black text-xs sm:text-sm shadow-xl shadow-brand-500/25 active:scale-95 transition-all"
            >
              <Utensils className="w-4 h-4" />
              <span>Khám Phá Thực Đơn 100 Món Ngon</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: ITEMS LIST */}
          <div className="lg:col-span-8 space-y-4">
            
            {/* Free Shipping Incentive Bar */}
            <div className="bg-white p-4 rounded-2xl border border-orange-100/90 shadow-xs space-y-2">
              <div className="flex items-center justify-between text-xs font-black">
                <span className="flex items-center gap-2 text-slate-800">
                  <Truck className="w-4 h-4 text-brand-500" />
                  {isFreeShipEligible
                    ? 'Bạn đã được Miễn phí giao hàng toàn quốc!'
                    : `Mua thêm ${formatVND(freeShipThreshold - subtotal)} để được MIỄN PHÍ SHIP`}
                </span>
                <span className="text-brand-600 font-extrabold text-[11px]">
                  {Math.min(100, Math.round((subtotal / freeShipThreshold) * 100))}%
                </span>
              </div>
              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-brand-500 to-amber-500 rounded-full transition-all duration-500"
                  style={{
                    width: `${Math.min(100, Math.round((subtotal / freeShipThreshold) * 100))}%`
                  }}
                />
              </div>
            </div>

            {/* List of Cart Items */}
            <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs divide-y divide-slate-100 overflow-hidden">
              {cartItems.map((item) => (
                <div
                  key={item.MaChiTietGioHang}
                  className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-orange-50/20 transition-colors group"
                >
                  {/* Photo & Details */}
                  <div className="flex items-start gap-4">
                    <div className="w-20 h-20 sm:w-22 sm:h-22 rounded-2xl overflow-hidden bg-slate-100 shrink-0 border border-slate-200/80 shadow-xs relative">
                      <img
                        src={item.HinhAnh}
                        alt={item.TenSanPham}
                        className="w-full h-full object-cover group-hover:scale-106 transition-transform duration-300"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://images.unsplash.com/photo-1756132540944-ad87ca91f358?w=500';
                        }}
                      />
                    </div>

                    <div className="space-y-1">
                      <h3 className="font-black text-sm sm:text-base text-slate-900 group-hover:text-brand-600 transition-colors leading-snug">
                        {item.TenSanPham}
                      </h3>

                      <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                        <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-md bg-orange-50 text-brand-700 border border-orange-200/60">
                          {item.TenKichThuoc || 'Tiêu chuẩn'}
                        </span>
                      </div>

                      {/* Toppings list */}
                      {item.TuyChon && item.TuyChon.length > 0 && (
                        <p className="text-[11.5px] text-slate-500 font-medium">
                          <strong className="text-slate-400">Topping:</strong>{' '}
                          {item.TuyChon.map((t) => t.TenTuyChon).join(', ')}
                        </p>
                      )}

                      {/* Customer Note */}
                      {item.GhiChu && (
                        <p className="text-[11px] text-amber-800 bg-amber-50 px-2 py-0.5 rounded-md inline-block border border-amber-200/50 italic font-medium">
                          "{item.GhiChu}"
                        </p>
                      )}

                      <div className="text-xs font-bold text-slate-400 sm:hidden pt-1">
                        Đơn giá: <strong className="text-slate-700">{formatVND(item.DonGia)}</strong>
                      </div>
                    </div>
                  </div>

                  {/* Quantity & Item Subtotal */}
                  <div className="flex items-center justify-between sm:justify-end gap-6 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                    
                    {/* Stepper +/- */}
                    <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-xl p-1 shadow-2xs">
                      <button
                        onClick={() => onUpdateQuantity(item.MaChiTietGioHang, item.SoLuong - 1)}
                        className="w-7 h-7 flex items-center justify-center text-slate-600 hover:text-slate-900 bg-white hover:bg-slate-100 rounded-lg shadow-xs active:scale-90 transition-all cursor-pointer"
                        title="Giảm số lượng"
                      >
                        <Minus className="w-3.5 h-3.5 stroke-[2.5]" />
                      </button>
                      <span className="text-xs font-black w-7 text-center text-slate-900">
                        {item.SoLuong}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.MaChiTietGioHang, item.SoLuong + 1)}
                        className="w-7 h-7 flex items-center justify-center text-slate-600 hover:text-slate-900 bg-white hover:bg-slate-100 rounded-lg shadow-xs active:scale-90 transition-all cursor-pointer"
                        title="Tăng số lượng"
                      >
                        <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                      </button>
                    </div>

                    {/* Price */}
                    <div className="text-right min-w-[90px]">
                      <span className="font-black text-base sm:text-lg text-brand-600 tracking-tight block">
                        {formatVND(item.DonGia * item.SoLuong)}
                      </span>
                    </div>

                    {/* Delete item button */}
                    <button
                      onClick={() => onRemoveItem(item.MaChiTietGioHang)}
                      className="p-2 text-slate-300 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all cursor-pointer"
                      title="Xóa món này khỏi giỏ"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Back to Menu Action */}
            <div className="pt-2 flex items-center justify-between">
              <Link
                to="/"
                className="inline-flex items-center gap-2 text-xs font-bold text-brand-600 hover:text-brand-700 hover:underline"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Tiếp tục chọn thêm món khác</span>
              </Link>
            </div>

          </div>

          {/* RIGHT COLUMN: ORDER SUMMARY & COUPONS */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Promo Code Card */}
            <div className="bg-white p-5 rounded-3xl border border-slate-200/80 shadow-xs space-y-3">
              <h3 className="font-black text-sm text-slate-900 flex items-center gap-2">
                <Tag className="w-4 h-4 text-brand-600" />
                Mã Giảm Giá & Khuyến Mãi
              </h3>

              {appliedCoupon ? (
                <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-black text-emerald-800 block">
                      Đã áp dụng: {appliedCoupon.code}
                    </span>
                    <span className="text-[11px] text-emerald-600">
                      {appliedCoupon.label}
                    </span>
                  </div>
                  <button
                    onClick={handleRemoveCoupon}
                    className="text-slate-400 hover:text-rose-600 font-black text-xs p-1"
                    title="Bỏ áp dụng mã này"
                  >
                    Gỡ
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="space-y-2">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                      placeholder="Nhập mã ưu đãi..."
                      className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs uppercase font-bold focus:outline-none focus:ring-2 focus:ring-brand-500"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-black text-xs transition-colors cursor-pointer"
                    >
                      Áp Dụng
                    </button>
                  </div>

                  {couponError && (
                    <p className="text-[11px] text-rose-600 font-bold">{couponError}</p>
                  )}

                  {/* Suggestion Chips */}
                  <div className="pt-1 space-y-1.5">
                    <span className="text-[10.5px] text-slate-400 font-bold block">
                      Gợi ý mã hot hôm nay:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleApplyQuickCoupon('FNB20')}
                        className="px-2 py-1 rounded-lg text-[10.5px] font-bold bg-orange-50 text-brand-700 border border-orange-200 hover:bg-orange-100 transition-colors cursor-pointer"
                      >
                        FNB20 (-20k)
                      </button>
                      <button
                        type="button"
                        onClick={() => handleApplyQuickCoupon('FREESHIP')}
                        className="px-2 py-1 rounded-lg text-[10.5px] font-bold bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100 transition-colors cursor-pointer"
                      >
                        FREESHIP
                      </button>
                      <button
                        type="button"
                        onClick={() => handleApplyQuickCoupon('CHAOBANMOI')}
                        className="px-2 py-1 rounded-lg text-[10.5px] font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
                      >
                        CHAOBANMOI (-10%)
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </div>

            {/* Price Summary Card */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
              <h3 className="font-black text-base text-slate-900 border-b border-slate-100 pb-3">
                Tóm Tắt Đơn Hàng
              </h3>

              <div className="space-y-2.5 text-xs text-slate-600 font-medium">
                <div className="flex justify-between items-center">
                  <span>Tạm tính tiền món ({totalItemsCount} món):</span>
                  <span className="font-bold text-slate-900 text-sm">{formatVND(subtotal)}</span>
                </div>

                <div className="flex justify-between items-center">
                  <span className="flex items-center gap-1">
                    <span>Phí vận chuyển:</span>
                    {isFreeShipEligible && (
                      <span className="text-[10px] bg-emerald-50 text-emerald-700 font-black px-1.5 py-0.2 rounded">
                        Freeship
                      </span>
                    )}
                  </span>
                  <span className="font-bold text-slate-900">
                    {shippingFee === 0 ? (
                      <span className="text-emerald-600 font-black">Miễn phí</span>
                    ) : (
                      formatVND(shippingFee)
                    )}
                  </span>
                </div>

                {discountAmount > 0 && (
                  <div className="flex justify-between items-center text-emerald-600 font-bold">
                    <span>Khuyến mãi ({appliedCoupon?.code}):</span>
                    <span>-{formatVND(discountAmount)}</span>
                  </div>
                )}

                <div className="pt-3 border-t border-slate-100 flex justify-between items-baseline">
                  <div>
                    <span className="font-black text-slate-900 text-base block">
                      Tổng Thanh Toán:
                    </span>
                    <span className="text-[11px] text-slate-400 font-normal">
                      (Đã bao gồm thuế & phí phục vụ)
                    </span>
                  </div>
                  <span className="font-black text-2xl text-brand-600 tracking-tight">
                    {formatVND(finalTotal)}
                  </span>
                </div>
              </div>

              {/* Checkout Action Button */}
              <button
                onClick={() => navigate('/checkout')}
                className="w-full py-4 px-4 rounded-2xl bg-gradient-to-r from-brand-600 via-orange-600 to-amber-500 hover:from-brand-500 hover:to-orange-400 text-white font-black text-sm shadow-xl shadow-brand-500/25 active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Tiến Hành Đặt Hàng</span>
                <ArrowRight className="w-4 h-4 stroke-[2.8]" />
              </button>

              {/* Reassurance Badges */}
              <div className="pt-2 border-t border-slate-100 grid grid-cols-2 gap-2 text-[10.5px] text-slate-500 font-medium">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-brand-500 shrink-0" />
                  <span>Giao nhanh 20-30p</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-brand-500 shrink-0" />
                  <span>Đảm bảo độ ngon</span>
                </div>
              </div>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}

