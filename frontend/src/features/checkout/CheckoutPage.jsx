import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, CreditCard, Banknote, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { formatVND } from '../../utils/currency';

export default function CheckoutPage({ cartItems, onClearCart, onAddOrder }) {
  const navigate = useNavigate();

  const [recipientName, setRecipientName] = useState('Nguyễn Văn Khách');
  const [recipientPhone, setRecipientPhone] = useState('0912345678');
  const [deliveryAddress, setDeliveryAddress] = useState('Số 254 Nguyễn Văn Linh, Phường Thạc Gián, Quận Thanh Khê, TP Đà Nẵng');
  const [paymentMethod, setPaymentMethod] = useState('TienMat');
  const [orderNote, setOrderNote] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [placedOrderId, setPlacedOrderId] = useState(null);

  const subtotal = cartItems.reduce((acc, i) => acc + (i.DonGia * i.SoLuong), 0);
  const shippingFee = cartItems.length > 0 ? 15000 : 0;
  const total = subtotal + shippingFee;

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (cartItems.length === 0) return;

    const newOrder = {
      MaDonHang: Date.now(),
      HoVaTen: recipientName,
      SoDienThoai: recipientPhone,
      DiaChiGiao: deliveryAddress,
      TrangThaiDonHang: 'ChoXuLy',
      TongTienMon: subtotal,
      PhiGiaoHang: shippingFee,
      TongThanhToan: total,
      PhuongThucThanhToan: paymentMethod,
      TrangThaiThanhToan: paymentMethod === 'ChuyenKhoan' ? 'DaThanhToan' : 'ChuaThanhToan',
      GhiChuDonHang: orderNote,
      NgayDat: new Date().toISOString(),
      ChiTiet: cartItems.map(item => ({
        MaSanPham: item.MaSanPham,
        TenSanPham: item.TenSanPham,
        TenKichThuoc: item.TenKichThuoc,
        DonGia: item.DonGia,
        SoLuong: item.SoLuong,
        ThanhTien: item.DonGia * item.SoLuong
      }))
    };

    onAddOrder(newOrder);
    onClearCart();
    setPlacedOrderId(newOrder.MaDonHang);
    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <div className="max-w-lg mx-auto bg-white rounded-3xl p-8 border border-emerald-100 shadow-xl text-center space-y-5 animate-scale-up">
        <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <div>
          <h2 className="text-2xl font-extrabold text-gray-900">Đặt Hàng Thành Công!</h2>
          <p className="text-sm text-gray-500 mt-1">
            Mã đơn hàng: <strong className="text-brand-600">#{placedOrderId}</strong>
          </p>
          <p className="text-xs text-gray-400 mt-2">
            Đơn hàng của bạn đã được chuyển tới quầy pha chế và shipper đang được điều phối.
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-gray-50 text-left text-xs space-y-2 border border-gray-100">
          <div className="flex justify-between">
            <span className="text-gray-500">Người nhận:</span>
            <span className="font-semibold text-gray-800">{recipientName} - {recipientPhone}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Địa chỉ giao:</span>
            <span className="font-semibold text-gray-800 truncate max-w-[240px]">{deliveryAddress}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Hình thức:</span>
            <span className="font-semibold text-gray-800">
              {paymentMethod === 'TienMat' ? 'Tiền mặt khi nhận hàng (COD)' : 'Chuyển khoản trực tuyến'}
            </span>
          </div>
          <div className="flex justify-between font-bold text-sm text-brand-600 pt-2 border-t border-gray-200">
            <span>Tổng thanh toán:</span>
            <span>{formatVND(total)}</span>
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          <button
            onClick={() => navigate('/my-orders')}
            className="flex-1 py-3 px-4 rounded-2xl bg-brand-500 hover:bg-brand-600 text-white font-bold text-sm transition-all shadow-md shadow-brand-500/20"
          >
            Theo dõi đơn hàng
          </button>
          <button
            onClick={() => navigate('/')}
            className="flex-1 py-3 px-4 rounded-2xl bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold text-sm transition-all"
          >
            Tiếp tục mua sắm
          </button>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="max-w-md mx-auto text-center py-16 bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
        <p className="font-bold text-gray-700 text-lg mb-2">Giỏ hàng của bạn đang trống</p>
        <p className="text-xs text-gray-400 mb-6">Vui lòng chọn món ăn trước khi vào trang thanh toán.</p>
        <button
          onClick={() => navigate('/')}
          className="px-6 py-2.5 bg-brand-500 text-white font-bold text-sm rounded-xl shadow-md shadow-brand-500/25"
        >
          Quay lại thực đơn
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
        Xác Nhận Đơn Hàng & Thanh Toán
      </h1>

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Form Details: Address & Payment */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Address Box */}
          <div className="bg-white rounded-3xl p-6 border border-orange-100 shadow-sm space-y-4">
            <h3 className="font-bold text-gray-900 text-base flex items-center gap-2">
              <MapPin className="w-5 h-5 text-brand-600" />
              Thông Tin Nhận Hàng (Sổ Địa Chỉ)
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-gray-600 block mb-1">Tên người nhận</label>
                <input
                  type="text"
                  required
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-gray-600 block mb-1">Số điện thoại</label>
                <input
                  type="tel"
                  required
                  value={recipientPhone}
                  onChange={(e) => setRecipientPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-600 block mb-1">Địa chỉ chi tiết</label>
              <input
                type="text"
                required
                value={deliveryAddress}
                onChange={(e) => setDeliveryAddress(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-600 block mb-1">Ghi chú giao hàng</label>
              <input
                type="text"
                placeholder="Ví dụ: Gọi điện khi đến nơi, để ở quầy lễ tân..."
                value={orderNote}
                onChange={(e) => setOrderNote(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>

          {/* Payment Method */}
          <div className="bg-white rounded-3xl p-6 border border-orange-100 shadow-sm space-y-4">
            <h3 className="font-bold text-gray-900 text-base flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-brand-600" />
              Phương Thức Thanh Toán
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label
                onClick={() => setPaymentMethod('TienMat')}
                className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center gap-3 ${
                  paymentMethod === 'TienMat'
                    ? 'border-brand-500 bg-brand-50/50 ring-2 ring-brand-500/20'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <Banknote className="w-6 h-6 text-brand-600" />
                <div>
                  <span className="font-bold text-sm block text-gray-900">Tiền Mặt (COD)</span>
                  <span className="text-xs text-gray-500">Thanh toán khi nhận đồ ăn</span>
                </div>
              </label>

              <label
                onClick={() => setPaymentMethod('ChuyenKhoan')}
                className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center gap-3 ${
                  paymentMethod === 'ChuyenKhoan'
                    ? 'border-brand-500 bg-brand-50/50 ring-2 ring-brand-500/20'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <CreditCard className="w-6 h-6 text-indigo-600" />
                <div>
                  <span className="font-bold text-sm block text-gray-900">Chuyển Khoản / VNPay</span>
                  <span className="text-xs text-gray-500">Quét mã QR tiện lợi</span>
                </div>
              </label>
            </div>
          </div>

        </div>

        {/* Order Summary Column */}
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-orange-100 shadow-sm space-y-4">
            <h3 className="font-bold text-gray-900 text-base">Tóm Tắt Đơn Đặt ({cartItems.length} món)</h3>

            <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
              {cartItems.map((item) => (
                <div key={item.MaChiTietGioHang} className="flex justify-between items-center text-xs">
                  <div>
                    <span className="font-bold text-gray-800">{item.SoLuong}x</span> {item.TenSanPham}
                    <span className="text-gray-400 block text-[11px]">{item.TenKichThuoc}</span>
                  </div>
                  <span className="font-semibold text-gray-900">{formatVND(item.DonGia * item.SoLuong)}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-gray-100 space-y-2 text-xs text-gray-600">
              <div className="flex justify-between">
                <span>Tạm tính tiền món</span>
                <span className="font-semibold text-gray-900">{formatVND(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>Phí vận chuyển</span>
                <span className="font-semibold text-gray-900">{formatVND(shippingFee)}</span>
              </div>
              <div className="flex justify-between text-base font-extrabold text-gray-900 pt-3 border-t border-gray-200">
                <span>Tổng cộng</span>
                <span className="text-brand-600 text-lg">{formatVND(total)}</span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-brand-600 to-orange-500 hover:from-brand-500 hover:to-orange-400 text-white font-bold text-sm shadow-lg shadow-brand-500/25 active:scale-[0.98] transition-all"
            >
              Xác Nhận Đặt Món
            </button>

            <div className="flex items-center justify-center gap-1.5 text-[11px] text-gray-400 text-center">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              Cam kết giao hàng đúng hẹn & an toàn vệ sinh
            </div>
          </div>
        </div>

      </form>
    </div>
  );
}
