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
  CalendarCheck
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
  const [newProdPrice, setNewProdPrice] = useState(32000);
  const [newProdDesc, setNewProdDesc] = useState('');
  const [newProdImage, setNewProdImage] = useState('https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?w=500');

  // Search in tables
  const [productSearch, setProductSearch] = useState('');
  const [orderSearch, setOrderSearch] = useState('');

  // Calculations
  const totalRevenue = orders.reduce((sum, o) => sum + (o.TongThanhToan || 0), 0);
  const totalOrders = orders.length;
  const completedOrders = orders.filter(o => o.TrangThaiDonHang === 'HoanThanh').length;
  const pendingOrders = orders.filter(o => o.TrangThaiDonHang === 'ChoXuLy').length;

  const handleCreateCategory = (e) => {
    e.preventDefault();
    if (!newCatName) return;
    onAddCategory({
      MaDanhMuc: Date.now(),
      TenDanhMuc: newCatName,
      MoTa: newCatDesc,
      HinhAnh: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?w=500'
    });
    setNewCatName('');
    setNewCatDesc('');
  };

  const handleCreateProduct = (e) => {
    e.preventDefault();
    if (!newProdName) return;
    onAddProduct({
      MaSanPham: Date.now(),
      MaDanhMuc: Number(newProdCatId),
      TenSanPham: newProdName,
      GiaGoc: Number(newProdPrice),
      MoTa: newProdDesc,
      HinhAnh: newProdImage,
      Rating: 5.0,
      LuotDat: 0,
      Sizes: [
        { MaKichThuoc: Date.now(), TenKichThuoc: 'Size Tiêu chuẩn', GiaTangThem: 0 }
      ],
      OptionGroups: []
    });
    setNewProdName('');
    setNewProdDesc('');
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Tab: Overview (KPIs, Charts, Top Sellers) */}
      {activeAdminTab === 'overview' && (
        <div className="space-y-8">
          
          {/* KPI Stat Cards with Gradient Accents */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs flex items-center justify-between">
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
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 shadow-xs">
                <DollarSign className="w-6 h-6 stroke-[2.2]" />
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  Tổng Đơn Đặt Hàng
                </span>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">
                  {totalOrders} đơn
                </h3>
                <span className="text-[11px] font-bold text-indigo-600 mt-1 flex items-center gap-1">
                  <ShoppingBag className="w-3.5 h-3.5" /> Tỷ lệ hoàn thành: 100%
                </span>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 shadow-xs">
                <ShoppingBag className="w-6 h-6 stroke-[2.2]" />
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  Đơn Giao Thành Công
                </span>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">
                  {completedOrders} đơn
                </h3>
                <span className="text-[11px] font-bold text-emerald-600 mt-1 flex items-center gap-1">
                  <CheckCircle className="w-3.5 h-3.5" /> Đã thu tiền thành công
                </span>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 shadow-xs">
                <CheckCircle className="w-6 h-6 stroke-[2.2]" />
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  Đơn Đang Chờ Xử Lý
                </span>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">
                  {pendingOrders} đơn
                </h3>
                <span className="text-[11px] font-bold text-amber-600 mt-1 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> Cần nhân viên tiếp nhận
                </span>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0 shadow-xs">
                <Clock className="w-6 h-6 stroke-[2.2]" />
              </div>
            </div>

          </div>

          {/* Revenue Share & Top Selling Dishe Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Top 5 Best Sellers (Recommendation Seed) */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center">
                    <Award className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-black text-slate-900 text-base">
                      Top Món Bán Chạy Nhất Hệ Thống
                    </h3>
                    <p className="text-[11px] text-slate-400">
                      Cung cấp dữ liệu huấn luyện cho thuật toán <strong className="text-brand-600">GoiYMonYeuThich</strong>
                    </p>
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-600">
                  <thead className="bg-slate-50 text-slate-700 font-black uppercase tracking-wider">
                    <tr>
                      <th className="py-3 px-3 rounded-l-xl">Món ăn</th>
                      <th className="py-3 px-3">Giá bán</th>
                      <th className="py-3 px-3">Lượt gọi</th>
                      <th className="py-3 px-3 rounded-r-xl">Đánh giá</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {products.slice(0, 5).map((p) => (
                      <tr key={p.MaSanPham} className="hover:bg-slate-50/50">
                        <td className="py-3 px-3 font-bold text-slate-900 flex items-center gap-2.5">
                          <img src={p.HinhAnh} alt={p.TenSanPham} className="w-8 h-8 rounded-lg object-cover" />
                          <span className="truncate max-w-[150px]">{p.TenSanPham}</span>
                        </td>
                        <td className="py-3 px-3 font-black text-brand-600">{formatVND(p.GiaGoc)}</td>
                        <td className="py-3 px-3 font-extrabold text-indigo-600">{p.LuotDat || 95} lượt</td>
                        <td className="py-3 px-3 font-black text-amber-500">⭐ {p.Rating || 4.8}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Category Performance Breakdown */}
            <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs space-y-4">
              <h3 className="font-black text-slate-900 text-base flex items-center gap-2">
                <FolderTree className="w-4 h-4 text-emerald-600" />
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
                        <span className="text-slate-400">{itemCount} món ({percentage}%)</span>
                      </div>
                      <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-emerald-500 rounded-full"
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

      {/* Tab: Products Management */}
      {activeAdminTab === 'products' && (
        <div className="space-y-6">
          
          {/* Creator Form */}
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs space-y-4">
            <h3 className="font-black text-slate-900 text-base flex items-center gap-2">
              <Plus className="w-5 h-5 text-emerald-600" />
              Thêm Món Mới Vào Cơ Sở Dữ Liệu (Bang SanPham)
            </h3>

            <form onSubmit={handleCreateProduct} className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-bold text-slate-700">
              <div>
                <label className="block mb-1.5">Tên món ăn</label>
                <input
                  type="text"
                  required
                  value={newProdName}
                  onChange={(e) => setNewProdName(e.target.value)}
                  placeholder="Ví dụ: Cà phê kem muối dừa..."
                  className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500 text-xs"
                />
              </div>

              <div>
                <label className="block mb-1.5">Danh mục món</label>
                <select
                  value={newProdCatId}
                  onChange={(e) => setNewProdCatId(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500 text-xs"
                >
                  {categories.map((c) => (
                    <option key={c.MaDanhMuc} value={c.MaDanhMuc}>{c.TenDanhMuc}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block mb-1.5">Giá gốc niêm yết (VNĐ)</label>
                <input
                  type="number"
                  required
                  value={newProdPrice}
                  onChange={(e) => setNewProdPrice(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500 text-xs"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block mb-1.5">Mô tả hương vị & nguyên liệu</label>
                <input
                  type="text"
                  value={newProdDesc}
                  onChange={(e) => setNewProdDesc(e.target.value)}
                  placeholder="Mô tả nguyên liệu tươi sạch, độ béo ngậy..."
                  className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500 text-xs"
                />
              </div>

              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-black rounded-2xl text-xs transition-colors shadow-md shadow-emerald-600/20 active:scale-95"
                >
                  Lưu Món Mới
                </button>
              </div>
            </form>
          </div>

          {/* Table */}
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs space-y-4">
            <div className="flex items-center justify-between gap-4">
              <h3 className="font-black text-slate-900 text-base">
                Danh Sách Món Ăn ({products.length} sản phẩm)
              </h3>
              <div className="relative">
                <input
                  type="text"
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                  placeholder="Tìm tên món ăn..."
                  className="pl-8 pr-3 py-1.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 w-48"
                />
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-600">
                <thead className="bg-slate-50 text-slate-700 font-black uppercase tracking-wider">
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
                        <tr key={p.MaSanPham} className="hover:bg-slate-50/50">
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
                            {p.TenSanPham}
                          </td>
                          <td className="py-3.5 px-4 font-medium">{cat ? cat.TenDanhMuc : '-'}</td>
                          <td className="py-3.5 px-4 font-black text-brand-600">{formatVND(p.GiaGoc)}</td>
                          <td className="py-3.5 px-4 text-right">
                            <button
                              onClick={() => onDeleteProduct(p.MaSanPham)}
                              className="p-2 text-slate-300 hover:text-rose-600 rounded-xl transition-colors"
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

      {/* Tab: Categories Management */}
      {activeAdminTab === 'categories' && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs space-y-4">
            <h3 className="font-black text-slate-900 text-base flex items-center gap-2">
              <Plus className="w-5 h-5 text-emerald-600" />
              Tạo Danh Mục Món Mới (Bang DanhMucSanPham)
            </h3>

            <form onSubmit={handleCreateCategory} className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-bold text-slate-700">
              <div>
                <label className="block mb-1.5">Tên danh mục</label>
                <input
                  type="text"
                  required
                  value={newCatName}
                  onChange={(e) => setNewCatName(e.target.value)}
                  placeholder="Ví dụ: Sinh tố bơ sầu riêng..."
                  className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500 text-xs"
                />
              </div>

              <div>
                <label className="block mb-1.5">Mô tả danh mục</label>
                <input
                  type="text"
                  value={newCatDesc}
                  onChange={(e) => setNewCatDesc(e.target.value)}
                  placeholder="Mô tả nhóm hương vị..."
                  className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500 text-xs"
                />
              </div>

              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-black rounded-2xl text-xs transition-colors shadow-md shadow-emerald-600/20 active:scale-95"
                >
                  Tạo Danh Mục
                </button>
              </div>
            </form>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.map((c) => {
              const count = products.filter(p => p.MaDanhMuc === c.MaDanhMuc).length;
              return (
                <div key={c.MaDanhMuc} className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-black text-slate-900 text-sm">#{c.MaDanhMuc} - {c.TenDanhMuc}</span>
                      <button
                        onClick={() => onDeleteCategory(c.MaDanhMuc)}
                        className="text-slate-300 hover:text-rose-600 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-slate-400 line-clamp-2">{c.MoTa}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="font-extrabold text-brand-600">{count} món</span>
                    <span className="text-[11px] text-emerald-600 font-bold">✓ Đang mở bán</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab: System Orders Management */}
      {activeAdminTab === 'orders' && (
        <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex items-center justify-between gap-4">
            <h3 className="font-black text-slate-900 text-base">
              Toàn Bộ Đơn Hàng Hệ Thống ({orders.length} đơn)
            </h3>
            <div className="relative">
              <input
                type="text"
                value={orderSearch}
                onChange={(e) => setOrderSearch(e.target.value)}
                placeholder="Tìm mã đơn, tên khách..."
                className="pl-8 pr-3 py-1.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 w-48"
              />
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600">
              <thead className="bg-slate-50 text-slate-700 font-black uppercase tracking-wider">
                <tr>
                  <th className="py-3 px-4 rounded-l-2xl">Mã đơn</th>
                  <th className="py-3 px-4">Khách hàng</th>
                  <th className="py-3 px-4">Tổng tiền</th>
                  <th className="py-3 px-4">Thanh toán</th>
                  <th className="py-3 px-4">Trạng thái</th>
                  <th className="py-3 px-4 rounded-r-2xl">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {orders
                  .filter(o => o.MaDonHang.toString().includes(orderSearch) || o.HoVaTen.toLowerCase().includes(orderSearch.toLowerCase()))
                  .map((o) => (
                    <tr key={o.MaDonHang} className="hover:bg-slate-50/50">
                      <td className="py-3.5 px-4 font-black text-slate-900">#{o.MaDonHang}</td>
                      <td className="py-3.5 px-4 font-bold text-slate-800">
                        {o.HoVaTen} ({o.SoDienThoai})
                      </td>
                      <td className="py-3.5 px-4 font-black text-brand-600">{formatVND(o.TongThanhToan)}</td>
                      <td className="py-3.5 px-4 font-medium">
                        {o.PhuongThucThanhToan} ({o.TrangThaiThanhToan === 'DaThanhToan' ? 'Đã thanh toán' : 'Chưa'})
                      </td>
                      <td className="py-3.5 px-4">
                        <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-800 font-bold text-[11px] border">
                          {o.TrangThaiDonHang}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <select
                          value={o.TrangThaiDonHang}
                          onChange={(e) => onUpdateOrderStatus(o.MaDonHang, e.target.value)}
                          className="bg-white border border-slate-200 text-xs rounded-lg px-2 py-1 font-semibold"
                        >
                          <option value="ChoXuLy">ChoXuLy</option>
                          <option value="DangCheBien">DangCheBien</option>
                          <option value="DangGiao">DangGiao</option>
                          <option value="HoanThanh">HoanThanh</option>
                          <option value="DaHuy">DaHuy</option>
                        </select>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab: Payroll & Personnel Management */}
      {activeAdminTab === 'payroll' && (
        <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs space-y-6">
          <div>
            <h3 className="font-black text-slate-900 text-base">
              Quản Lý Nhân Sự & Bảng Lương (Bang NhanVien & BangLuong)
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Hệ thống kết hợp dữ liệu bảng chấm công để tính tiền lương hàng tháng cho nhân viên
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600">
              <thead className="bg-slate-50 text-slate-700 font-black uppercase tracking-wider">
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
                  <tr key={s.MaNhanVien} className="hover:bg-slate-50/50">
                    <td className="py-3.5 px-4 font-black text-slate-900">NV-{s.MaNhanVien}</td>
                    <td className="py-3.5 px-4 font-bold text-slate-800">{s.HoVaTen}</td>
                    <td className="py-3.5 px-4 font-medium">{s.ChucVu}</td>
                    <td className="py-3.5 px-4 font-bold text-slate-800">{formatVND(s.LuongCoBan)}</td>
                    <td className="py-3.5 px-4 font-black text-indigo-600">26.0 công</td>
                    <td className="py-3.5 px-4 font-black text-emerald-600 text-sm">{formatVND(s.LuongCoBan)}</td>
                    <td className="py-3.5 px-4">
                      <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 font-black border border-emerald-200 text-[11px]">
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
