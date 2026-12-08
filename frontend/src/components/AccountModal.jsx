import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  X,
  User,
  MapPin,
  Phone,
  Mail,
  ShieldCheck,
  Plus,
  Trash2,
  CheckCircle2,
  Clock,
  Save,
  Building,
  Star,
  Check
} from 'lucide-react';
import api from '../services/api';

export default function AccountModal({ isOpen, onClose, currentUser, onUserUpdated, showToast }) {
  if (!isOpen) return null;

  const [activeTab, setActiveTab] = useState('profile'); // 'profile' | 'addresses' | 'orders'
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  // Profile Edit Form State
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [isSavingProfile, setIsSavingProfile] = useState(false);

  // Address List State
  const [addresses, setAddresses] = useState([]);
  const [showAddAddressForm, setShowAddAddressForm] = useState(false);
  const [newRecipientName, setNewRecipientName] = useState('');
  const [newRecipientPhone, setNewRecipientPhone] = useState('');
  const [newDetailAddress, setNewDetailAddress] = useState('');
  const [newWard, setNewWard] = useState('Phường Thạc Gián');
  const [newDistrict, setNewDistrict] = useState('Quận Thanh Khê');
  const [newCity, setNewCity] = useState('TP Đà Nẵng');
  const [newIsDefault, setNewIsDefault] = useState(false);
  const [isSavingAddress, setIsSavingAddress] = useState(false);

  // Load Profile & Addresses from MySQL
  const loadAccountData = async () => {
    try {
      setLoading(true);
      const [profRes, addrRes] = await Promise.all([
        api.get('/access/profile').catch(() => null),
        api.get('/address').catch(() => null)
      ]);

      if (profRes?.data?.success && profRes.data.data) {
        const u = profRes.data.data;
        setProfile(u);
        setFullName(u.HoVaTen || '');
        setPhone(u.SoDienThoai || '');
      } else if (currentUser) {
        setFullName(currentUser.name || '');
        setPhone(currentUser.phone || '');
      }

      if (addrRes?.data?.success && Array.isArray(addrRes.data.data)) {
        setAddresses(addrRes.data.data);
      }
    } catch (e) {
      console.warn('Load account data note:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAccountData();
  }, [currentUser]);

  // Handle Save Profile
  const handleSaveProfile = async (e) => {
    e.preventDefault();
    if (!fullName.trim()) {
      showToast?.('Họ và tên không được để trống!', 'error');
      return;
    }
    try {
      setIsSavingProfile(true);
      const res = await api.put('/access/profile', {
        HoVaTen: fullName.trim(),
        SoDienThoai: phone.trim()
      });
      if (res.data?.success) {
        showToast?.('Đã lưu thông tin tài khoản thành công!');
        // Cập nhật lại localStorage và state cha
        const updatedUser = {
          ...currentUser,
          name: fullName.trim(),
          phone: phone.trim()
        };
        localStorage.setItem('fnb_user', JSON.stringify(updatedUser));
        if (onUserUpdated) onUserUpdated(updatedUser);
      }
    } catch (err) {
      showToast?.(err.response?.data?.message || 'Lỗi khi cập nhật hồ sơ!', 'error');
    } finally {
      setIsSavingProfile(false);
    }
  };

  // Handle Add New Address
  const handleAddAddress = async (e) => {
    e.preventDefault();
    if (!newRecipientName.trim() || !newRecipientPhone.trim() || !newDetailAddress.trim()) {
      showToast?.('Vui lòng điền đầy đủ tên, số điện thoại và địa chỉ cụ thể!', 'error');
      return;
    }
    try {
      setIsSavingAddress(true);
      const res = await api.post('/address', {
        TenNguoiNhan: newRecipientName.trim(),
        SoDienThoaiNhan: newRecipientPhone.trim(),
        DiaChiChiTiet: newDetailAddress.trim(),
        PhuongXa: newWard.trim(),
        QuanHuyen: newDistrict.trim(),
        TinhThanhPho: newCity.trim(),
        LaDiaChiMacDinh: newIsDefault ? 1 : 0
      });

      if (res.data?.success) {
        showToast?.('Đã thêm địa chỉ giao hàng mới vào CSDL MySQL!');
        setShowAddAddressForm(false);
        setNewDetailAddress('');
        // Reload addresses
        const updatedAddrs = await api.get('/address');
        if (updatedAddrs.data?.success) {
          setAddresses(updatedAddrs.data.data);
        }
      }
    } catch (err) {
      showToast?.(err.response?.data?.message || 'Lỗi khi lưu địa chỉ!', 'error');
    } finally {
      setIsSavingAddress(false);
    }
  };

  // Handle Set Default Address
  const handleSetDefaultAddress = async (addr) => {
    try {
      await api.put(`/address/${addr.MaDiaChi}`, {
        ...addr,
        LaDiaChiMacDinh: 1
      });
      showToast?.(`Đã đặt "${addr.DiaChiChiTiet}" làm địa chỉ mặc định.`);
      const updatedAddrs = await api.get('/address');
      if (updatedAddrs.data?.success) {
        setAddresses(updatedAddrs.data.data);
      }
    } catch (err) {
      showToast?.('Lỗi khi đổi địa chỉ mặc định!', 'error');
    }
  };

  // Handle Delete Address
  const handleDeleteAddress = async (id) => {
    if (!window.confirm('Bạn có chắc muốn xóa địa chỉ này?')) return;
    try {
      await api.delete(`/address/${id}`);
      showToast?.('Đã xóa địa chỉ thành công khỏi CSDL.');
      setAddresses(prev => prev.filter(a => a.MaDiaChi !== id));
    } catch (err) {
      showToast?.('Lỗi khi xóa địa chỉ!', 'error');
    }
  };

  const roleLabel =
    currentUser?.role === 'QuanTriVien'
      ? 'Quản Trị Viên (Admin)'
      : currentUser?.role === 'NhanVien'
      ? 'Nhân Viên (Staff)'
      : 'Khách Hàng (Customer)';

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 bg-slate-900/60 backdrop-blur-sm overflow-y-auto animate-fade-in">
      {/* Click outside to close */}
      <div
        className="fixed inset-0 bg-black/30 transition-opacity"
        onClick={onClose}
      />

      <div className="relative bg-white rounded-3xl max-w-2xl w-full my-auto max-h-[90vh] flex flex-col shadow-2xl overflow-hidden border border-slate-100 z-10 animate-scale-up">
        
        {/* Header */}
        <div className="p-5 sm:p-6 bg-gradient-to-r from-brand-600 via-orange-600 to-amber-500 text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-xl font-black shadow-inner">
              {currentUser?.name ? currentUser.name.charAt(0).toUpperCase() : 'U'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-black tracking-tight">{currentUser?.name || 'Tài khoản'}</h3>
                <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-white/25 text-white border border-white/30">
                  {roleLabel}
                </span>
              </div>
              <p className="text-xs text-orange-100 mt-0.5 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-amber-200" />
                {currentUser?.email}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors cursor-pointer"
            title="Đóng cửa sổ"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-slate-100 bg-slate-50/70 px-6 pt-3 gap-2 shrink-0">
          <button
            onClick={() => setActiveTab('profile')}
            className={`pb-3 px-3 text-xs font-black transition-all border-b-2 flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'profile'
                ? 'border-brand-500 text-brand-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <User className="w-4 h-4" />
            Hồ Sơ Cá Nhân
          </button>

          <button
            onClick={() => setActiveTab('addresses')}
            className={`pb-3 px-3 text-xs font-black transition-all border-b-2 flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'addresses'
                ? 'border-brand-500 text-brand-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <MapPin className="w-4 h-4" />
            Sổ Địa Chỉ Giao Hàng ({addresses.length})
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* TAB 1: PROFILE */}
          {activeTab === 'profile' && (
            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div className="bg-orange-50/60 rounded-2xl p-4 border border-orange-100 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
                <div className="text-xs text-slate-600 leading-relaxed">
                  <span className="font-bold text-slate-800">Tài khoản kết nối CSDL MySQL:</span> Dữ liệu cá nhân, địa chỉ nhận hàng và đơn đặt món được bảo mật và đồng bộ trực tiếp với cơ sở dữ liệu.
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Họ và tên của bạn</label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                    placeholder="Nhập họ và tên đầy đủ"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Số điện thoại liên hệ</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0905xxxxxx"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Địa chỉ Email (Đăng nhập)</label>
                  <input
                    type="email"
                    value={currentUser?.email || ''}
                    disabled
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-100 text-xs font-bold text-slate-500 cursor-not-allowed"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Vai trò phân quyền</label>
                  <input
                    type="text"
                    value={roleLabel}
                    disabled
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-100 text-xs font-bold text-slate-500 cursor-not-allowed"
                  />
                </div>
              </div>

              {profile?.TongDonHang !== undefined && (
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-between text-xs">
                  <span className="text-slate-600 font-medium">Tổng số đơn hàng đã đặt trên hệ thống:</span>
                  <span className="font-black text-brand-600 bg-brand-50 px-2.5 py-1 rounded-lg border border-brand-200">
                    {profile.TongDonHang} đơn
                  </span>
                </div>
              )}

              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  disabled={isSavingProfile}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-orange-500 hover:from-brand-700 hover:to-orange-600 text-white font-black text-xs shadow-md shadow-brand-500/20 flex items-center gap-2 cursor-pointer transition-all active:scale-95 disabled:opacity-50"
                >
                  <Save className="w-4 h-4" />
                  {isSavingProfile ? 'Đang lưu CSDL...' : 'Lưu Thay Đổi Hồ Sơ'}
                </button>
              </div>
            </form>
          )}

          {/* TAB 2: ADDRESSES */}
          {activeTab === 'addresses' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider">
                    Địa Chỉ Giao Hàng Của Bạn
                  </h4>
                  <p className="text-[11px] text-slate-400">
                    Lưu danh sách để thanh toán nhanh hơn khi đặt món
                  </p>
                </div>

                {!showAddAddressForm && (
                  <button
                    onClick={() => {
                      setNewRecipientName(fullName || currentUser?.name || '');
                      setNewRecipientPhone(phone || '');
                      setShowAddAddressForm(true);
                    }}
                    className="px-3.5 py-2 rounded-xl bg-brand-50 hover:bg-brand-100 text-brand-600 border border-brand-200 text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Thêm Địa Chỉ Mới
                  </button>
                )}
              </div>

              {/* Add New Address Form Modal/Section */}
              {showAddAddressForm && (
                <form
                  onSubmit={handleAddAddress}
                  className="p-4 rounded-2xl bg-orange-50/50 border border-orange-200 space-y-3 animate-fade-in"
                >
                  <div className="flex items-center justify-between pb-2 border-b border-orange-200/60">
                    <span className="text-xs font-black text-brand-900 flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-brand-600" />
                      Nhập Thông Tin Địa Chỉ Mới (MySQL)
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowAddAddressForm(false)}
                      className="text-slate-400 hover:text-slate-600 text-xs font-bold"
                    >
                      Hủy bỏ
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
                        placeholder="Họ tên người nhận món"
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-700 mb-1">Số điện thoại nhận *</label>
                      <input
                        type="tel"
                        value={newRecipientPhone}
                        onChange={(e) => setNewRecipientPhone(e.target.value)}
                        required
                        placeholder="Số điện thoại nhận món"
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">Địa chỉ cụ thể (Số nhà, đường) *</label>
                    <input
                      type="text"
                      value={newDetailAddress}
                      onChange={(e) => setNewDetailAddress(e.target.value)}
                      required
                      placeholder="VD: Số 254 Nguyễn Văn Linh, Tòa A..."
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
                      id="chk-default-addr"
                      checked={newIsDefault}
                      onChange={(e) => setNewIsDefault(e.target.checked)}
                      className="rounded text-brand-600 focus:ring-brand-500 w-4 h-4 cursor-pointer"
                    />
                    <label htmlFor="chk-default-addr" className="text-xs font-bold text-slate-700 cursor-pointer">
                      Đặt làm địa chỉ nhận hàng mặc định
                    </label>
                  </div>

                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setShowAddAddressForm(false)}
                      className="px-3 py-1.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100"
                    >
                      Hủy
                    </button>
                    <button
                      type="submit"
                      disabled={isSavingAddress}
                      className="px-4 py-1.5 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-bold text-xs shadow-xs"
                    >
                      {isSavingAddress ? 'Đang lưu...' : 'Lưu Vào CSDL MySQL'}
                    </button>
                  </div>
                </form>
              )}

              {/* List of Saved Addresses */}
              {addresses.length === 0 ? (
                <div className="p-8 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-200 space-y-2">
                  <MapPin className="w-8 h-8 text-slate-300 mx-auto" />
                  <p className="text-xs font-bold text-slate-600">Bạn chưa có địa chỉ giao hàng nào</p>
                  <p className="text-[11px] text-slate-400">Hãy thêm địa chỉ giao hàng để thuận tiện khi đặt món!</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {addresses.map((a) => {
                    const isDef = a.LaDiaChiMacDinh === 1 || a.LaDiaChiMacDinh === true;
                    return (
                      <div
                        key={a.MaDiaChi}
                        className={`p-4 rounded-2xl border transition-all ${
                          isDef
                            ? 'border-brand-500 bg-brand-50/30 ring-1 ring-brand-500/20'
                            : 'border-slate-200 hover:border-slate-300 bg-white'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <span className="font-extrabold text-xs text-slate-900">{a.TenNguoiNhan}</span>
                              <span className="text-[11px] text-slate-500 font-bold">({a.SoDienThoaiNhan})</span>
                              {isDef && (
                                <span className="text-[9.5px] font-black uppercase px-2 py-0.5 rounded-md bg-brand-500 text-white">
                                  Mặc định
                                </span>
                              )}
                            </div>

                            <p className="text-xs text-slate-600 leading-relaxed font-medium">
                              {a.DiaChiChiTiet}
                              {a.PhuongXa && `, ${a.PhuongXa}`}
                              {a.QuanHuyen && `, ${a.QuanHuyen}`}
                              {a.TinhThanhPho && `, ${a.TinhThanhPho}`}
                            </p>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            {!isDef && (
                              <button
                                onClick={() => handleSetDefaultAddress(a)}
                                className="px-2.5 py-1 text-[11px] font-bold text-slate-600 hover:text-brand-600 hover:bg-orange-50 rounded-lg transition-colors cursor-pointer"
                                title="Đặt làm địa chỉ mặc định"
                              >
                                Đặt mặc định
                              </button>
                            )}

                            <button
                              onClick={() => handleDeleteAddress(a.MaDiaChi)}
                              className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                              title="Xóa địa chỉ này"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

        </div>

      </div>
    </div>,
    document.body
  );
}

