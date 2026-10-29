import React, { useState } from 'react';
import {
  DollarSign,
  ShoppingBag,
  CheckCircle,
  Clock,
  Plus,
  Trash2,
  Edit,
  Utensils,
  FolderTree,
  Users,
  Award,
  TrendingUp,
  Percent,
  Search,
  CheckCircle2,
  CalendarCheck,
  Image as ImageIcon,
  Sparkles,
  ChevronDown,
  AlertCircle
} from 'lucide-react';
import { formatVND, formatDate } from '../../utils/currency';

export default function AdminDashboard({
  categories,
  products,
  orders,
  staffs,
  payrolls,
  onAddCategory,
  onDeleteCategory,
  onAddProduct,
  onDeleteProduct,
  onUpdateOrderStatus,
  activeAdminTab = 'overview'
}) {
  // New Category State
  const [newCatName, setNewCatName] = useState('');
  const [newCatDesc, setNewCatDesc] = useState('');

  // New Product State
  const [newProdName, setNewProdName] = useState('');
  const [newProdCatId, setNewProdCatId] = useState(categories[0]?.MaDanhMuc || 1);
  const [newProdPrice, setNewProdPrice] = useState(35000);
  const [newProdDesc, setNewProdDesc] = useState('');
  const [newProdImage, setNewProdImage] = useState('https://images.unsplash.com/photo-1756132540944-ad87ca91f358?w=500');

  // Search in tables
  const [productSearch, setProductSearch] = useState('');
  const [orderSearch, setOrderSearch] = useState('');

  // Calculations
  const totalRevenue = orders.reduce((sum, o) => sum + (o.TongThanhToan || 0), 0);
  const totalOrders = orders.length;
  const completedOrders = orders.filter(o => o.TrangThaiDonHang === 'HoanThanh').length;
  const pendingOrders = orders.filter(o => o.TrangThaiDonHang === 'ChoXuLy').length;

  // Preset Authentic Photos for 1-click addition
  const photoPresets = [
    { label: 'Trà Sữa', url: 'https://images.unsplash.com/photo-1756132540944-ad87ca91f358?w=500' },
    { label: 'Cà Phê', url: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500' },
    { label: 'Ăn Vặt', url: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=500' },
    { label: 'Bánh Ngọt', url: 'https://images.unsplash.com/photo-1778008402773-f27c96136020?w=500' },
  ];

  const handleCreateCategory = (e) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    onAddCategory({
      MaDanhMuc: Date.now(),
      TenDanhMuc: newCatName.trim(),
      MoTa: newCatDesc.trim() || 'Danh mục món ăn thức uống tươi ngon phục vụ hàng ngày',
      HinhAnh: 'https://images.unsplash.com/photo-1756132540944-ad87ca91f358?w=500'
    });
    setNewCatName('');
    setNewCatDesc('');
  };

  const handleCreateProduct = (e) => {
    e.preventDefault();
    if (!newProdName.trim()) return;
    onAddProduct({
      MaSanPham: Date.now(),
      MaDanhMuc: Number(newProdCatId),
      TenSanPham: newProdName.trim(),
      GiaGoc: Number(newProdPrice) || 30000,
      MoTa: newProdDesc.trim() || 'Món ngon đậm vị chế biến từ nguyên liệu hảo hạng tuyển chọn.',
      HinhAnh: newProdImage.trim() || 'https://images.unsplash.com/photo-1756132540944-ad87ca91f358?w=500',
      Rating: 5.0,
      LuotDat: 0,
      Sizes: [
        { MaKichThuoc: Date.now(), TenKichThuoc: 'Size Tiêu chuẩn', GiaTangThem: 0 }
      ],
      OptionGroups: []
    });
    setNewProdName('');
    setNewProdDesc('');
    setNewProdPrice(35000);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* ===================================================================== */}
      {/* TAB 1: OVERVIEW (KPI STATS, TOP SELLERS, CATEGORY BREAKDOWN)          */}
      {/* ===================================================================== */}
      {activeAdminTab === 'overview' && (
        <div className="space-y-8">
          
          {/* KPI Stat Cards with Warm Orange & Amber Accents */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs hover:border-orange-200 hover:shadow-md transition-all flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  Tổng Doanh Thu
                </span>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">
                  {formatVND(totalRevenue)}
                </h3>
                <span className="text-[11px] font-bold text-emerald-600 mt-1 flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5" /> +18.4% so với tuần trước
                </span>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-orange-50 text-brand-600 border border-orange-200/60 flex items-center justify-center shrink-0 shadow-xs">
                <DollarSign className="w-6 h-6 stroke-[2.4]" />
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs hover:border-orange-200 hover:shadow-md transition-all flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  Tổng Đơn Đặt Hàng
                </span>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">
                  {totalOrders} đơn
                </h3>
                <span className="text-[11px] font-bold text-brand-600 mt-1 flex items-center gap-1">
                  <ShoppingBag className="w-3.5 h-3.5" /> Tỷ lệ hoàn thành cao
                </span>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 border border-amber-200/60 flex items-center justify-center shrink-0 shadow-xs">
                <ShoppingBag className="w-6 h-6 stroke-[2.4]" />
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs hover:border-orange-200 hover:shadow-md transition-all flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  Đơn Giao Thành Công
                </span>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">
                  {completedOrders} đơn
                </h3>
                <span className="text-[11px] font-bold text-emerald-600 mt-1 flex items-center gap-1">
                  <CheckCircle className="w-3.5 h-3.5" /> Đã thu tiền & giao tận tay
                </span>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200/60 flex items-center justify-center shrink-0 shadow-xs">
                <CheckCircle className="w-6 h-6 stroke-[2.4]" />
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs hover:border-orange-200 hover:shadow-md transition-all flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  Đơn Chờ Tiếp Nhận
                </span>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">
                  {pendingOrders} đơn
                </h3>
                <span className="text-[11px] font-bold text-rose-600 mt-1 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> Cần nhân viên pha chế
                </span>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 border border-rose-200/60 flex items-center justify-center shrink-0 shadow-xs">
                <Clock className="w-6 h-6 stroke-[2.4]" />
              </div>
            </div>

          </div>

          {/* Revenue Share & Top Selling Dishes Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Top 5 Best Sellers */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-2xl bg-orange-50 text-brand-600 border border-orange-200/70 flex items-center justify-center">
                    <Award className="w-5 h-5 stroke-[2.2]" />
                  </div>
                  <div>
                    <h3 className="font-black text-slate-900 text-base">
                      Top Món Bán Chạy Nhất Hệ Thống
                    </h3>
                    <p className="text-[11px] text-slate-400 font-medium">
                      Huấn luyện tự động thuật toán <strong className="text-brand-600 font-bold">GoiYMonYeuThich</strong>
                    </p>
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-600">
                  <thead className="bg-orange-50/60 text-slate-700 font-black uppercase tracking-wider">
                    <tr>
                      <th className="py-3 px-3 rounded-l-xl">Món ăn</th>
                      <th className="py-3 px-3">Giá bán</th>
                      <th className="py-3 px-3">Lượt gọi</th>
                      <th className="py-3 px-3 rounded-r-xl">Đánh giá</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {products.slice(0, 5).map((p) => (
                      <tr key={p.MaSanPham} className="hover:bg-orange-50/30 transition-colors">
                        <td className="py-3 px-3 font-bold text-slate-900 flex items-center gap-2.5">
                          <img
                            src={p.HinhAnh}
                            alt={p.TenSanPham}
                            className="w-9 h-9 rounded-xl object-cover shadow-xs shrink-0"
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.src = 'https://images.unsplash.com/photo-1756132540944-ad87ca91f358?w=500';
                            }}
                          />
                          <span className="truncate max-w-[170px]">{p.TenSanPham}</span>
                        </td>
                        <td className="py-3 px-3 font-black text-brand-600">{formatVND(p.GiaGoc)}</td>
                        <td className="py-3 px-3 font-extrabold text-slate-700">{p.LuotDat || 95} lượt</td>
                        <td className="py-3 px-3 font-black text-amber-500">⭐ {p.Rating || 4.9}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Category Performance Breakdown */}
            <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs space-y-4">
              <h3 className="font-black text-slate-900 text-base flex items-center gap-2">
                <FolderTree className="w-4 h-4 text-brand-600" />
                Cơ Cấu Thực Đơn Theo Danh Mục
              </h3>

              <div className="space-y-4 pt-2">
                {categories.map((c) => {
                  const itemCount = products.filter(p => p.MaDanhMuc === c.MaDanhMuc).length;
                  const percentage = Math.round((itemCount / Math.max(1, products.length)) * 100);
                  return (
                    <div key={c.MaDanhMuc} className="space-y-1.5">
                      <div className="flex justify-between text-xs font-bold text-slate-700">
                        <span>{c.TenDanhMuc}</span>
                        <span className="text-slate-400 font-extrabold">{itemCount} món ({percentage}%)</span>
                      </div>
                      <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-brand-500 to-amber-500 rounded-full transition-all duration-500"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 2: PRODUCTS MANAGEMENT (CRUD MÓN ĂN)                              */}
      {/* ===================================================================== */}
      {activeAdminTab === 'products' && (
        <div className="space-y-6">
          
          {/* Creator Form */}
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs space-y-4">
            <h3 className="font-black text-slate-900 text-base flex items-center gap-2">
              <Plus className="w-5 h-5 text-brand-600" />
              Thêm Món Mới Vào Cơ Sở Dữ Liệu (Bảng SanPham)
            </h3>

            <form onSubmit={handleCreateProduct} className="space-y-4 text-xs font-bold text-slate-700">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block mb-1.5">Tên món ăn / thức uống</label>
                  <input
                    type="text"
                    required
                    value={newProdName}
                    onChange={(e) => setNewProdName(e.target.value)}
                    placeholder="Ví dụ: Trà sữa nướng trân châu hoàng gia..."
                    className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 font-medium focus:outline-none focus:ring-2 focus:ring-brand-500 text-xs"
                  />
                </div>

                <div>
                  <label className="block mb-1.5">Danh mục món</label>
                  <select
                    value={newProdCatId}
                    onChange={(e) => setNewProdCatId(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 font-bold focus:outline-none focus:ring-2 focus:ring-brand-500 text-xs bg-white cursor-pointer"
                  >
                    {categories.map((c) => (
                      <option key={c.MaDanhMuc} value={c.MaDanhMuc}>{c.TenDanhMuc}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block mb-1.5">Giá niêm yết (VNĐ)</label>
                  <input
                    type="number"
                    required
                    min={1000}
                    step={1000}
                    value={newProdPrice}
                    onChange={(e) => setNewProdPrice(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 font-medium focus:outline-none focus:ring-2 focus:ring-brand-500 text-xs"
                  />
                </div>
              </div>

              {/* Photo URL & Quick Presets */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                <div className="sm:col-span-8">
                  <label className="block mb-1.5 flex items-center justify-between">
                    <span>Đường dẫn ảnh sản phẩm (URL Unsplash)</span>
                    <span className="text-[10px] text-slate-400 font-normal">Hỗ trợ ảnh đồ ăn sắc nét</span>
                  </label>
                  <input
                    type="url"
                    required
                    value={newProdImage}
                    onChange={(e) => setNewProdImage(e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 font-medium focus:outline-none focus:ring-2 focus:ring-brand-500 text-xs"
                  />
                </div>

                <div className="sm:col-span-4">
                  <label className="block mb-1.5">Chọn mẫu ảnh nhanh:</label>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {photoPresets.map((preset) => (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => setNewProdImage(preset.url)}
                        className={`px-2.5 py-1.5 rounded-xl text-[11px] font-bold border transition-all cursor-pointer ${
                          newProdImage === preset.url
                            ? 'bg-brand-500 text-white border-brand-500 shadow-2xs'
                            : 'bg-slate-50 hover:bg-orange-50 text-slate-700 border-slate-200'
                        }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Description & Action */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
                <div className="sm:col-span-9">
                  <label className="block mb-1.5">Mô tả hương vị & đặc điểm</label>
                  <input
                    type="text"
                    value={newProdDesc}
                    onChange={(e) => setNewProdDesc(e.target.value)}
                    placeholder="Mô tả nguyên liệu tươi sạch, độ ngọt béo thanh mát..."
                    className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 font-medium focus:outline-none focus:ring-2 focus:ring-brand-500 text-xs"
                  />
                </div>

                <div className="sm:col-span-3">
                  <button
                    type="submit"
                    className="w-full py-2.5 px-4 bg-gradient-to-r from-brand-500 to-orange-500 hover:from-brand-600 hover:to-orange-600 text-white font-black rounded-2xl text-xs transition-all shadow-md shadow-brand-500/20 active:scale-95 cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Plus className="w-4 h-4 stroke-[2.8]" />
                    <span>Lưu Món Mới</span>
                  </button>
                </div>
              </div>
            </form>
          </div>

          {/* Table */}
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h3 className="font-black text-slate-900 text-base">
                Danh Sách Món Ăn ({products.length} sản phẩm)
              </h3>
              <div className="relative">
                <input
                  type="text"
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                  placeholder="Tìm tên món ăn..."
                  className="pl-8 pr-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-brand-500 w-full sm:w-56 font-medium"
                />
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-600">
                <thead className="bg-orange-50/60 text-slate-700 font-black uppercase tracking-wider">
                  <tr>
                    <th className="py-3 px-4 rounded-l-2xl">Mã</th>
                    <th className="py-3 px-4">Tên sản phẩm</th>
                    <th className="py-3 px-4">Danh mục</th>
                    <th className="py-3 px-4">Giá niêm yết</th>
                    <th className="py-3 px-4 rounded-r-2xl text-right">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {products
                    .filter(p => p.TenSanPham.toLowerCase().includes(productSearch.toLowerCase()))
                    .map((p) => {
                      const cat = categories.find(c => c.MaDanhMuc === p.MaDanhMuc);
                      return (
                        <tr key={p.MaSanPham} className="hover:bg-orange-50/30 transition-colors">
                          <td className="py-3.5 px-4 font-black text-slate-900">#{p.MaSanPham}</td>
                          <td className="py-3.5 px-4 font-bold text-slate-800 flex items-center gap-3">
                            <img
                              src={p.HinhAnh}
                              alt={p.TenSanPham}
                              className="w-10 h-10 rounded-xl object-cover shadow-xs shrink-0"
                              onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = 'https://images.unsplash.com/photo-1756132540944-ad87ca91f358?w=500';
                              }}
                            />
                            <div>
                              <span className="block font-black text-slate-900">{p.TenSanPham}</span>
                              <span className="text-[11px] text-slate-400 font-normal line-clamp-1">{p.MoTa}</span>
                            </div>
                          </td>
                          <td className="py-3.5 px-4 font-semibold text-slate-600">
                            <span className="px-2 py-0.5 rounded-lg bg-orange-50 text-brand-700 font-bold border border-orange-200/60">
                              {cat ? cat.TenDanhMuc : 'Đồ Uống'}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 font-black text-brand-600">{formatVND(p.GiaGoc)}</td>
                          <td className="py-3.5 px-4 text-right">
                            <button
                              onClick={() => onDeleteProduct(p.MaSanPham)}
                              className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all cursor-pointer"
                              title="Xóa món ăn"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 3: CATEGORIES MANAGEMENT (CRUD DANH MỤC)                          */}
      {/* ===================================================================== */}
      {activeAdminTab === 'categories' && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs space-y-4">
            <h3 className="font-black text-slate-900 text-base flex items-center gap-2">
              <Plus className="w-5 h-5 text-brand-600" />
              Tạo Danh Mục Món Mới (Bảng DanhMucSanPham)
            </h3>

            <form onSubmit={handleCreateCategory} className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-bold text-slate-700">
              <div>
                <label className="block mb-1.5">Tên danh mục</label>
                <input
                  type="text"
                  required
                  value={newCatName}
                  onChange={(e) => setNewCatName(e.target.value)}
                  placeholder="Ví dụ: Sinh tố & Nước ép hoa quả..."
                  className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 font-medium focus:outline-none focus:ring-2 focus:ring-brand-500 text-xs"
                />
              </div>

              <div>
                <label className="block mb-1.5">Mô tả danh mục</label>
                <input
                  type="text"
                  value={newCatDesc}
                  onChange={(e) => setNewCatDesc(e.target.value)}
                  placeholder="Mô tả nhóm hương vị thơm ngon..."
                  className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 font-medium focus:outline-none focus:ring-2 focus:ring-brand-500 text-xs"
                />
              </div>

              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full py-2.5 px-4 bg-gradient-to-r from-brand-500 to-orange-500 hover:from-brand-600 hover:to-orange-600 text-white font-black rounded-2xl text-xs transition-all shadow-md shadow-brand-500/20 active:scale-95 cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Plus className="w-4 h-4 stroke-[2.8]" />
                  <span>Tạo Danh Mục</span>
                </button>
              </div>
            </form>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.map((c) => {
              const count = products.filter(p => p.MaDanhMuc === c.MaDanhMuc).length;
              return (
                <div key={c.MaDanhMuc} className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs hover:border-orange-200 hover:shadow-md transition-all flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-black text-slate-900 text-sm">#{c.MaDanhMuc} - {c.TenDanhMuc}</span>
                      <button
                        onClick={() => onDeleteCategory(c.MaDanhMuc)}
                        className="text-slate-300 hover:text-rose-600 p-1 rounded-lg hover:bg-rose-50 transition-colors cursor-pointer"
                        title="Xóa danh mục"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-slate-400 line-clamp-2">{c.MoTa}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="font-black text-brand-600 bg-orange-50 px-2.5 py-0.8 rounded-lg border border-orange-200/60">
                      {count} món
                    </span>
                    <span className="text-[11px] text-emerald-600 font-bold flex items-center gap-1">
                      ✓ Đang mở bán
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 4: SYSTEM ORDERS (QUẢN LÝ ĐƠN HÀNG HỆ THỐNG)                      */}
      {/* ===================================================================== */}
      {activeAdminTab === 'orders' && (
        <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h3 className="font-black text-slate-900 text-base">
              Toàn Bộ Đơn Hàng Hệ Thống ({orders.length} đơn)
            </h3>
            <div className="relative">
              <input
                type="text"
                value={orderSearch}
                onChange={(e) => setOrderSearch(e.target.value)}
                placeholder="Tìm mã đơn, tên khách..."
                className="pl-8 pr-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-brand-500 w-full sm:w-56 font-medium"
              />
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600">
              <thead className="bg-orange-50/60 text-slate-700 font-black uppercase tracking-wider">
                <tr>
                  <th className="py-3 px-4 rounded-l-2xl">Mã đơn</th>
                  <th className="py-3 px-4">Khách hàng</th>
                  <th className="py-3 px-4">Tổng tiền</th>
                  <th className="py-3 px-4">Thanh toán</th>
                  <th className="py-3 px-4">Trạng thái</th>
                  <th className="py-3 px-4 rounded-r-2xl">Cập nhật trạng thái</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {orders
                  .filter(o => o.MaDonHang.toString().includes(orderSearch) || o.HoVaTen.toLowerCase().includes(orderSearch.toLowerCase()))
                  .map((o) => {
                    const statusColors = {
                      ChoXuLy: 'bg-amber-50 text-amber-700 border-amber-200',
                      DangCheBien: 'bg-orange-50 text-brand-700 border-orange-200',
                      DangGiao: 'bg-blue-50 text-blue-700 border-blue-200',
                      HoanThanh: 'bg-emerald-50 text-emerald-700 border-emerald-200',
                      DaHuy: 'bg-rose-50 text-rose-700 border-rose-200'
                    };
                    return (
                      <tr key={o.MaDonHang} className="hover:bg-orange-50/30 transition-colors">
                        <td className="py-3.5 px-4 font-black text-slate-900">#{o.MaDonHang}</td>
                        <td className="py-3.5 px-4 font-bold text-slate-800">
                          <div>{o.HoVaTen}</div>
                          <div className="text-[11px] text-slate-400 font-normal">{o.SoDienThoai}</div>
                        </td>
                        <td className="py-3.5 px-4 font-black text-brand-600">{formatVND(o.TongThanhToan)}</td>
                        <td className="py-3.5 px-4 font-medium">
                          <span className="font-bold text-slate-700">{o.PhuongThucThanhToan === 'ChuyenKhoan' ? 'Chuyển khoản' : 'Tiền mặt COD'}</span>
                          <span className="block text-[10px] text-slate-400">({o.TrangThaiThanhToan === 'DaThanhToan' ? 'Đã thanh toán' : 'Chưa thu'})</span>
                        </td>
                        <td className="py-3.5 px-4">
                          <span className={`px-2.5 py-0.8 rounded-full font-black text-[11px] border ${statusColors[o.TrangThaiDonHang] || 'bg-slate-100 text-slate-700 border-slate-200'}`}>
                            {o.TrangThaiDonHang}
                          </span>
                        </td>
                        <td className="py-3.5 px-4">
                          <select
                            value={o.TrangThaiDonHang}
                            onChange={(e) => onUpdateOrderStatus(o.MaDonHang, e.target.value)}
                            className="bg-white border border-slate-200 text-xs rounded-xl px-2.5 py-1.5 font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-500 cursor-pointer shadow-2xs"
                          >
                            <option value="ChoXuLy">ChoXuLy (Chờ xử lý)</option>
                            <option value="DangCheBien">DangCheBien (Pha chế)</option>
                            <option value="DangGiao">DangGiao (Đang giao)</option>
                            <option value="HoanThanh">HoanThanh (Hoàn thành)</option>
                            <option value="DaHuy">DaHuy (Hủy đơn)</option>
                          </select>
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TAB 5: PAYROLL & PERSONNEL (NHÂN SỰ & BẢNG LƯƠNG)                    */}
      {/* ===================================================================== */}
      {activeAdminTab === 'payroll' && (
        <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs space-y-6">
          <div>
            <h3 className="font-black text-slate-900 text-base">
              Quản Lý Nhân Sự & Bảng Lương (Bảng NhanVien & BangLuong)
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Hệ thống kết hợp dữ liệu bảng chấm công để tính tiền lương hàng tháng cho nhân viên
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600">
              <thead className="bg-orange-50/60 text-slate-700 font-black uppercase tracking-wider">
                <tr>
                  <th className="py-3 px-4 rounded-l-2xl">Mã NV</th>
                  <th className="py-3 px-4">Họ và tên</th>
                  <th className="py-3 px-4">Chức vụ công tác</th>
                  <th className="py-3 px-4">Lương cơ bản</th>
                  <th className="py-3 px-4">Tổng công tích lũy</th>
                  <th className="py-3 px-4">Thực nhận</th>
                  <th className="py-3 px-4 rounded-r-2xl">Trạng thái chi trả</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {staffs.map((s) => (
                  <tr key={s.MaNhanVien} className="hover:bg-orange-50/30 transition-colors">
                    <td className="py-3.5 px-4 font-black text-slate-900">NV-{s.MaNhanVien}</td>
                    <td className="py-3.5 px-4 font-black text-slate-800">{s.HoVaTen}</td>
                    <td className="py-3.5 px-4 font-medium text-slate-600">{s.ChucVu}</td>
                    <td className="py-3.5 px-4 font-bold text-slate-800">{formatVND(s.LuongCoBan)}</td>
                    <td className="py-3.5 px-4 font-black text-brand-600">26.0 công</td>
                    <td className="py-3.5 px-4 font-black text-brand-600 text-sm">{formatVND(s.LuongCoBan)}</td>
                    <td className="py-3.5 px-4">
                      <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 font-black border border-emerald-200 text-[11px] inline-flex items-center gap-1">
                        ✓ Đã chi trả tháng 10/2026
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
}
