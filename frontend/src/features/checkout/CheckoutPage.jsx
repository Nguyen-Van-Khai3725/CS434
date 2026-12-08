import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  MapPin,
  CreditCard,
  Banknote,
  ShieldCheck,
  CheckCircle2,
  QrCode,
  ArrowRight,
  Clock,
  Sparkles,
  Ticket,
  Plus,
  Check,
  Building
} from 'lucide-react';
import { formatVND } from '../../utils/currency';
import api from '../../services/api';

export default function CheckoutPage({ cartItems, onClearCart, onAddOrder, currentUser }) {
  const navigate = useNavigate();

  // Address state from MySQL
  const [addresses, setAddresses] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState(null);
  const [recipientName, setRecipientName] = useState('');
  const [recipientPhone, setRecipientPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [isLoadingAddresses, setIsLoadingAddresses] = useState(true);

  // New Address Inline Form
  const [isAddingNewAddress, setIsAddingNewAddress] = useState(false);
  const [newRecipientName, setNewRecipientName] = useState('');
  const [newRecipientPhone, setNewRecipientPhone] = useState('');
  const [newDetailAddress, setNewDetailAddress] = useState('');
  const [newWard, setNewWard] = useState('Phường Thạc Gián');
  const [newDistrict, setNewDistrict] = useState('Quận Thanh Khê');
  const [newCity, setNewCity] = useState('TP Đà Nẵng');
  const [saveToBook, setSaveToBook] = useState(true);
  const [isSavingAddress, setIsSavingAddress] = useState(false);

  // Payment & Order State
  const [paymentMethod, setPaymentMethod] = useState('TienMat'); // 'TienMat' or 'ChuyenKhoan'
  const [orderNote, setOrderNote] = useState('');
  const [voucherCode, setVoucherCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [isSuccess, setIsSuccess] = useState(false);
  const [placedOrderId, setPlacedOrderId] = useState(null);
  const [showQrModal, setShowQrModal] = useState(false);

  // Fetch saved addresses from MySQL
  const fetchAddresses = async () => {
    try {
      setIsLoadingAddresses(true);
      const res = await api.get('/address');
      if (res.data?.success && Array.isArray(res.data.data) && res.data.data.length > 0) {
        const addrList = res.data.data;
        setAddresses(addrList);

        // Pre-select default address or first address
        const def = addrList.find(a => a.LaDiaChiMacDinh === 1 || a.LaDiaChiMacDinh === true) || addrList[0];
        if (def) {
          setSelectedAddressId(def.MaDiaChi);
          setRecipientName(def.TenNguoiNhan);
          setRecipientPhone(def.SoDienThoaiNhan);
          const fullAddr = [def.DiaChiChiTiet, def.PhuongXa, def.QuanHuyen, def.TinhThanhPho].filter(Boolean).join(', ');
          setDeliveryAddress(fullAddr);
        }
      } else {
        // Fallback default info from user profile
        setRecipientName(currentUser?.name || 'Khách Hàng');
        setRecipientPhone(currentUser?.phone || '0905123456');
        setDeliveryAddress('Số 254 Nguyễn Văn Linh, Phường Thạc Gián, Quận Thanh Khê, TP Đà Nẵng');
      }
    } catch (e) {
      console.warn('Lỗi khi tải địa chỉ từ CSDL:', e);
      setRecipientName(currentUser?.name || 'Khách Hàng');
      setRecipientPhone(currentUser?.phone || '0905123456');
      setDeliveryAddress('Số 254 Nguyễn Văn Linh, Phường Thạc Gián, Quận Thanh Khê, TP Đà Nẵng');
    } finally {
      setIsLoadingAddresses(false);
    }
  };

  useEffect(() => {
    fetchAddresses();
  }, [currentUser]);

  // Handle selecting an address card
  const handleSelectAddress = (addr) => {
    setSelectedAddressId(addr.MaDiaChi);
    setRecipientName(addr.TenNguoiNhan);
    setRecipientPhone(addr.SoDienThoaiNhan);
    const fullAddr = [addr.DiaChiChiTiet, addr.PhuongXa, addr.QuanHuyen, addr.TinhThanhPho].filter(Boolean).join(', ');
    setDeliveryAddress(fullAddr);
    setIsAddingNewAddress(false);
  };

  // Handle saving a new address to MySQL
  const handleCreateNewAddress = async (e) => {
    e.preventDefault();
    if (!newRecipientName.trim() || !newRecipientPhone.trim() || !newDetailAddress.trim()) {
      alert('Vui lòng điền đầy đủ Tên, Số điện thoại và Địa chỉ chi tiết!');
      return;
    }

    try {
      setIsSavingAddress(true);
      if (saveToBook) {
        const res = await api.post('/address', {
          TenNguoiNhan: newRecipientName.trim(),
          SoDienThoaiNhan: newRecipientPhone.trim(),
          DiaChiChiTiet: newDetailAddress.trim(),
          PhuongXa: newWard.trim(),
          QuanHuyen: newDistrict.trim(),
          TinhThanhPho: newCity.trim(),
          LaDiaChiMacDinh: addresses.length === 0 ? 1 : 0
        });

        if (res.data?.success && res.data.data) {
          const createdAddr = res.data.data;
          await fetchAddresses();
          handleSelectAddress(createdAddr);
        }
      } else {
        // Just use without saving
        setRecipientName(newRecipientName.trim());
        setRecipientPhone(newRecipientPhone.trim());
        const full = [newDetailAddress.trim(), newWard.trim(), newDistrict.trim(), newCity.trim()].filter(Boolean).join(', ');
        setDeliveryAddress(full);
        setSelectedAddressId(null);
      }
      setIsAddingNewAddress(false);
    } catch (err) {
      alert(err.response?.data?.message || 'Lỗi khi lưu địa chỉ mới vào CSDL!');
    } finally {
      setIsSavingAddress(false);
    }
  };

  const subtotal = cartItems.reduce((acc, i) => acc + (i.DonGia * i.SoLuong), 0);
  const shippingFee = cartItems.length > 0 ? 15000 : 0;
  const total = Math.max(0, subtotal + shippingFee - discount);

  const handleApplyVoucher = (e) => {
    e.preventDefault();
    if (voucherCode.toUpperCase() === 'GIAM10K') {
      setDiscount(10000);
    } else if (voucherCode.toUpperCase() === 'FREESHIP') {
      setDiscount(15000);
    } else {
      alert('Mã ưu đãi không hợp lệ! Thử mã: FREESHIP hoặc GIAM10K');
    }
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (cartItems.length === 0) return;

    if (!deliveryAddress.trim() || !recipientName.trim() || !recipientPhone.trim()) {
      alert('Vui lòng chọn hoặc nhập đầy đủ thông tin địa chỉ giao hàng!');
      return;
    }

    if (paymentMethod === 'ChuyenKhoan') {
      setShowQrModal(true);
      return;
    }

    finalizeOrder();
  };

  const finalizeOrder = async () => {
    const newOrderId = Math.floor(1000 + Math.random() * 9000);
    const newOrderPayload = {
      MaDiaChi: selectedAddressId || 1,
      PhuongThucThanhToan: paymentMethod,
      GhiChuDonHang: orderNote,
      HoVaTen: recipientName,
      SoDienThoai: recipientPhone,
      DiaChiGiao: deliveryAddress,
      TongTienMon: subtotal,
      PhiGiaoHang: shippingFee,
      TongThanhToan: total
    };

    if (onAddOrder) {
      await onAddOrder(newOrderPayload);
    }
    if (onClearCart) {
      onClearCart();
    }
    setPlacedOrderId(newOrderId);
    setShowQrModal(false);
    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <div className="max-w-lg mx-auto bg-white rounded-3xl p-8 border border-emerald-200/80 shadow-2xl text-center space-y-6 animate-scale-up my-8">
        <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-emerald-500 to-teal-400 text-white flex items-center justify-center mx-auto shadow-xl shadow-emerald-500/20">
          <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
        </div>

        <div>
          <span className="text-[11px] font-black uppercase px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
            Đặt Hàng Thành Công (Đã Lưu MySQL)
          </span>
          <h2 className="text-2xl font-black text-slate-900 mt-2">Cảm Ơn Quý Khách!</h2>
          <p className="text-xs text-slate-500 mt-1">
            Đơn hàng của bạn đã được ghi nhận vào hệ thống CSDL và đang được chuẩn bị.
          </p>
        </div>

        <div className="bg-slate-50 rounded-2xl p-4 text-left text-xs space-y-2 border border-slate-100">
          <div className="flex justify-between">
            <span className="text-slate-500">Mã đơn hàng:</span>
            <span className="font-mono font-bold text-slate-800">#{placedOrderId}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Người nhận:</span>
            <span className="font-bold text-slate-800">{recipientName} ({recipientPhone})</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Địa chỉ giao:</span>
            <span className="font-bold text-slate-800 text-right max-w-[240px] truncate">{deliveryAddress}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Hình thức thanh toán:</span>
            <span className="font-bold text-brand-600">
              {paymentMethod === 'ChuyenKhoan' ? 'Chuyển Khoản QR (Đã thanh toán)' : 'Tiền mặt khi nhận món (COD)'}
            </span>
          </div>
          <div className="flex justify-between border-t border-slate-200 pt-2 text-sm font-black text-slate-900">
            <span>Tổng số tiền:</span>
            <span className="text-brand-600">{formatVND(total)}</span>
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          <button
            onClick={() => navigate('/my-orders')}
            className="flex-1 py-3 px-4 rounded-2xl bg-brand-500 hover:bg-brand-600 text-white font-extrabold text-xs shadow-lg shadow-brand-500/25 transition-all cursor-pointer"
          >
            Theo dõi đơn hàng
          </button>
          <button
            onClick={() => navigate('/')}
            className="flex-1 py-3 px-4 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-xs transition-all cursor-pointer"
          >
            Tiếp tục mua sắm
          </button>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="max-w-md mx-auto text-center py-20 bg-white rounded-3xl p-8 border border-slate-200/80 shadow-xs space-y-4">
        <p className="font-black text-slate-700 text-lg">Giỏ hàng của bạn đang trống</p>
        <p className="text-xs text-slate-400">Vui lòng chọn món trước khi vào trang thanh toán.</p>
        <button
          onClick={() => navigate('/')}
          className="px-6 py-3 bg-brand-500 text-white font-bold text-xs rounded-2xl shadow-md shadow-brand-500/25 cursor-pointer"
        >
          Quay lại thực đơn
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          Xác Nhận Đơn Hàng & Thanh Toán
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Hoàn tất thông tin nhận hàng và chọn hình thức thanh toán thuận tiện nhất
        </p>
      </div>

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Form Details: Address & Payment */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Section 1: Address Selection and Management */}
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-orange-100 text-brand-600 flex items-center justify-center">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-black text-slate-900 text-base">
                    1. Địa Chỉ Nhận Hàng (DiaChiGiaoHang)
                  </h3>
                  <p className="text-[11px] text-slate-400">Đồng bộ trực tiếp với CSDL MySQL</p>
                </div>
              </div>

              {!isAddingNewAddress && (
                <button
                  type="button"
                  onClick={() => {
                    setNewRecipientName(recipientName || currentUser?.name || '');
                    setNewRecipientPhone(recipientPhone || '');
                    setIsAddingNewAddress(true);
                  }}
                  className="px-3 py-1.5 rounded-xl bg-brand-50 hover:bg-brand-100 text-brand-600 border border-brand-200 text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  + Thêm địa chỉ mới
                </button>
              )}
            </div>

            {/* List of Saved Addresses */}
            {!isAddingNewAddress && addresses.length > 0 && (
              <div className="space-y-2.5">
                <label className="text-xs font-bold text-slate-700 block">
                  Chọn địa chỉ từ sổ địa chỉ đã lưu:
                </label>
                <div className="grid grid-cols-1 gap-2.5">
                  {addresses.map((addr) => {
                    const isSelected = selectedAddressId === addr.MaDiaChi;
                    const isDef = addr.LaDiaChiMacDinh === 1 || addr.LaDiaChiMacDinh === true;
                    return (
                      <div
                        key={addr.MaDiaChi}
                        onClick={() => handleSelectAddress(addr)}
                        className={`p-3.5 rounded-2xl border-2 transition-all cursor-pointer flex items-start justify-between ${
                          isSelected
                            ? 'border-brand-500 bg-brand-50/40 ring-1 ring-brand-500/20 shadow-xs'
                            : 'border-slate-200 hover:border-slate-300 bg-white'
                        }`}
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-extrabold text-xs text-slate-900">{addr.TenNguoiNhan}</span>
                            <span className="text-[11px] text-slate-500 font-bold">({addr.SoDienThoaiNhan})</span>
                            {isDef && (
                              <span className="text-[9px] font-black uppercase px-2 py-0.5 rounded-md bg-brand-500 text-white">
                                Mặc định
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-600 font-medium leading-relaxed">
                            {[addr.DiaChiChiTiet, addr.PhuongXa, addr.QuanHuyen, addr.TinhThanhPho].filter(Boolean).join(', ')}
                          </p>
                        </div>

                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                          isSelected ? 'border-brand-500 bg-brand-500 text-white' : 'border-slate-300'
                        }`}>
                          {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Inline Add Address Form */}
            {isAddingNewAddress && (
              <div className="p-4 rounded-2xl bg-orange-50/60 border border-orange-200 space-y-3 animate-fade-in">
                <div className="flex items-center justify-between pb-2 border-b border-orange-200/60">
                  <span className="text-xs font-black text-brand-900 flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-brand-600" />
                    Thêm Địa Chỉ Giao Hàng Mới (Lưu MySQL)
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsAddingNewAddress(false)}
                    className="text-slate-400 hover:text-slate-600 text-xs font-bold cursor-pointer"
                  >
                    Đóng
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">Tên người nhận *</label>
                    <input
                      type="text"
                      value={newRecipientName}
                      onChange={(e) => setNewRecipientName(e.target.value)}
                      required
                      placeholder="VD: Anh Minh"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">Số điện thoại *</label>
                    <input
                      type="tel"
                      value={newRecipientPhone}
                      onChange={(e) => setNewRecipientPhone(e.target.value)}
                      required
                      placeholder="VD: 0905123456"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">Địa chỉ chi tiết (Số nhà, đường) *</label>
                  <input
                    type="text"
                    value={newDetailAddress}
                    onChange={(e) => setNewDetailAddress(e.target.value)}
                    required
                    placeholder="VD: Số 254 Nguyễn Văn Linh, Tòa A phòng 402"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 bg-white"
                  />
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 mb-1">Phường / Xã</label>
                    <input
                      type="text"
                      value={newWard}
                      onChange={(e) => setNewWard(e.target.value)}
                      className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-800 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 mb-1">Quận / Huyện</label>
                    <input
                      type="text"
                      value={newDistrict}
                      onChange={(e) => setNewDistrict(e.target.value)}
                      className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-800 bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 mb-1">Tỉnh / Thành phố</label>
                    <input
                      type="text"
                      value={newCity}
                      onChange={(e) => setNewCity(e.target.value)}
                      className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-800 bg-white"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="checkbox"
                    id="chk-save-book"
                    checked={saveToBook}
                    onChange={(e) => setSaveToBook(e.target.checked)}
                    className="rounded text-brand-600 focus:ring-brand-500 w-4 h-4 cursor-pointer"
                  />
                  <label htmlFor="chk-save-book" className="text-xs font-bold text-slate-700 cursor-pointer">
                    Lưu địa chỉ này vào sổ địa chỉ (CSDL MySQL)
                  </label>
                </div>

                <div className="flex justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setIsAddingNewAddress(false)}
                    className="px-3 py-1.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
                  >
                    Hủy
                  </button>
                  <button
                    type="button"
                    disabled={isSavingAddress}
                    onClick={handleCreateNewAddress}
                    className="px-4 py-1.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs shadow-xs cursor-pointer"
                  >
                    {isSavingAddress ? 'Đang lưu...' : 'Lưu & Sử Dụng Địa Chỉ Này'}
                  </button>
                </div>
              </div>
            )}

            {/* Fallback inputs if no address selected */}
            {(!addresses.length || isAddingNewAddress === false) && (
              <div className="pt-2 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">Tên người nhận</label>
                    <input
                      type="text"
                      required
                      value={recipientName}
                      onChange={(e) => setRecipientName(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-500 bg-slate-50/50"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">Số điện thoại</label>
                    <input
                      type="tel"
                      required
                      value={recipientPhone}
                      onChange={(e) => setRecipientPhone(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-500 bg-slate-50/50"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1.5">Địa chỉ giao hàng chi tiết</label>
                  <input
                    type="text"
                    required
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-500 bg-slate-50/50"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1.5">Ghi chú cho tài xế & quán</label>
              <input
                type="text"
                placeholder="Ví dụ: Gọi điện trước khi giao 5 phút, để ở sảnh tầng 1..."
                value={orderNote}
                onChange={(e) => setOrderNote(e.target.value)}
                className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-brand-500 bg-slate-50/50"
              />
            </div>
          </div>

          {/* Section 2: Payment Method */}
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-orange-100 text-brand-600 flex items-center justify-center">
                <CreditCard className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-black text-slate-900 text-base">
                  2. Phương Thức Thanh Toán (HoaDonThanhToan)
                </h3>
                <p className="text-[11px] text-slate-400">Chọn phương thức linh hoạt</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div
                onClick={() => setPaymentMethod('TienMat')}
                className={`p-4 rounded-3xl border-2 cursor-pointer transition-all flex items-center gap-3.5 ${
                  paymentMethod === 'TienMat'
                    ? 'border-brand-500 bg-brand-50/40 ring-2 ring-brand-500/20 shadow-xs'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="w-10 h-10 rounded-2xl bg-brand-100 text-brand-600 flex items-center justify-center shrink-0">
                  <Banknote className="w-5 h-5 stroke-[2.2]" />
                </div>
                <div>
                  <span className="font-extrabold text-xs sm:text-sm block text-slate-900">Tiền Mặt (COD)</span>
                  <span className="text-[11px] text-slate-500">Thanh toán khi shipper giao tới</span>
                </div>
              </div>

              <div
                onClick={() => setPaymentMethod('ChuyenKhoan')}
                className={`p-4 rounded-3xl border-2 cursor-pointer transition-all flex items-center gap-3.5 ${
                  paymentMethod === 'ChuyenKhoan'
                    ? 'border-brand-500 bg-brand-50/40 ring-2 ring-brand-500/20 shadow-xs'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="w-10 h-10 rounded-2xl bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">
                  <QrCode className="w-5 h-5 stroke-[2.2]" />
                </div>
                <div>
                  <span className="font-extrabold text-xs sm:text-sm block text-slate-900">Quét Mã QR Chuyển Khoản</span>
                  <span className="text-[11px] text-slate-500">VNPay, Momo hoặc Mobile Banking</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Order Summary Column */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs space-y-5 sticky top-28">
            <h3 className="font-black text-slate-900 text-base">
              Tóm Tắt Đơn Đặt ({cartItems.length} món)
            </h3>

            {/* Items scroll */}
            <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
              {cartItems.map((item) => (
                <div key={item.MaChiTietGioHang} className="flex justify-between items-center text-xs">
                  <div>
                    <span className="font-black text-brand-600">{item.SoLuong}x</span>{' '}
                    <span className="font-bold text-slate-800">{item.TenSanPham}</span>
                    <span className="text-slate-400 block text-[10.5px]">
                      {item.TenKichThuoc}
                      {Array.isArray(item.TuyChon) && item.TuyChon.length > 0 && ` • +${item.TuyChon.map(t => t.TenTuyChon).join(', ')}`}
                    </span>
                  </div>
                  <span className="font-black text-slate-800">
                    {formatVND(item.DonGia * item.SoLuong)}
                  </span>
                </div>
              ))}
            </div>

            {/* Voucher Code */}
            <div className="pt-3 border-t border-slate-100">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <input
                    type="text"
                    value={voucherCode}
                    onChange={(e) => setVoucherCode(e.target.value)}
                    placeholder="Mã giảm giá (FREESHIP / GIAM10K)"
                    className="w-full pl-8 pr-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-brand-500 uppercase font-mono font-bold"
                  />
                  <Ticket className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                </div>
                <button
                  type="button"
                  onClick={handleApplyVoucher}
                  className="px-3 py-2 rounded-xl bg-slate-800 text-white font-bold text-xs hover:bg-slate-900 transition-colors cursor-pointer"
                >
                  Áp Dụng
                </button>
              </div>
              {discount > 0 && (
                <p className="text-[11px] text-emerald-600 font-bold mt-1">
                  ✓ Đã áp dụng giảm giá -{formatVND(discount)}
                </p>
              )}
            </div>

            {/* Breakdown */}
            <div className="pt-3 border-t border-slate-100 space-y-2 text-xs text-slate-600">
              <div className="flex justify-between">
                <span>Tạm tính tiền món</span>
                <span className="font-bold text-slate-900">{formatVND(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>Phí giao hàng</span>
                <span className="font-bold text-slate-900">{formatVND(shippingFee)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-600 font-bold">
                  <span>Ưu đãi áp dụng</span>
                  <span>-{formatVND(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-base font-black text-slate-900 pt-3 border-t border-slate-200">
                <span>Tổng thanh toán</span>
                <span className="text-brand-600 text-xl font-black">{formatVND(total)}</span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-4 px-4 rounded-2xl bg-gradient-to-r from-brand-600 to-orange-500 hover:from-brand-500 hover:to-orange-400 text-white font-black text-sm shadow-xl shadow-brand-500/25 active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              {paymentMethod === 'ChuyenKhoan' ? 'Mở Mã QR Thanh Toán' : 'Xác Nhận Đặt Món Ngay'}
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400 text-center">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              Cam kết giao đúng hẹn & bảo đảm vệ sinh an toàn thực phẩm
            </div>
          </div>
        </div>

      </form>

      {/* QR Code Simulation Modal for Bank Transfer */}
      {showQrModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-fade-in">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 text-center shadow-2xl space-y-4 animate-scale-up border border-slate-100">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto">
              <QrCode className="w-6 h-6" />
            </div>

            <div>
              <h3 className="font-black text-slate-900 text-lg">Quét Mã QR Chuyển Khoản</h3>
              <p className="text-xs text-slate-400 mt-0.5">Số tiền: <strong className="text-brand-600 text-sm">{formatVND(total)}</strong></p>
            </div>

            {/* Simulated QR Code Box */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col items-center justify-center space-y-2">
              <div className="w-48 h-48 bg-white p-2 rounded-xl shadow-xs border border-slate-200 flex items-center justify-center">
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=FNB_ORDER_${total}_VND`}
                  alt="QR Code"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="text-[11px] text-slate-500">
                Ngân Hàng: <strong>MB BANK</strong> - STK: <strong>0378052448</strong>
                <br />
                Nội Dung: <strong>FNB THANH TOAN</strong>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={finalizeOrder}
                className="flex-1 py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-black text-xs shadow-md shadow-indigo-600/25 transition-all cursor-pointer"
              >
                Tôi Đã Chuyển Khoản Xong
              </button>
              <button
                type="button"
                onClick={() => setShowQrModal(false)}
                className="py-3 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer"
              >
                Hủy
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
