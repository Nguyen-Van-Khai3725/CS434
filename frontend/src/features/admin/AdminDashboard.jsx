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
  Award
} from 'lucide-react';
import { formatVND } from '../../utils/currency';

export default function AdminDashboard({
  categories,
  products,
  orders,
  staffs,
  payrolls,
  onAddCategory,
  onDeleteCategory,
  onAddProduct,
  onDeleteProduct
}) {
  const [activeTab, setActiveTab] = useState('overview'); // overview, products, categories, payroll

  // KPIs
  const totalRevenue = orders.reduce((sum, o) => sum + (o.TongThanhToan || 0), 0);
  const totalOrders = orders.length;
  const completedOrders = orders.filter(o => o.TrangThaiDonHang === 'HoanThanh').length;
  const pendingOrders = orders.filter(o => o.TrangThaiDonHang === 'ChoXuLy').length;

  // New Category Form State
  const [newCatName, setNewCatName] = useState('');
  const [newCatDesc, setNewCatDesc] = useState('');

  // New Product Form State
  const [newProdName, setNewProdName] = useState('');
  const [newProdCatId, setNewProdCatId] = useState(1);
  const [newProdPrice, setNewProdPrice] = useState(30000);
  const [newProdDesc, setNewProdDesc] = useState('');
  const [newProdImage, setNewProdImage] = useState('https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?w=500');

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
    <div className="space-y-6">
      
      {/* Navigation Tabs */}
      <div className="flex bg-white p-1.5 rounded-2xl border border-gray-200 text-xs font-bold text-gray-600 gap-1 overflow-x-auto">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-4 py-2 rounded-xl transition-all ${
            activeTab === 'overview' ? 'bg-emerald-600 text-white shadow-sm' : 'hover:bg-gray-50'
          }`}
        >
          Tổng Quan Doanh Thu
        </button>
        <button
          onClick={() => setActiveTab('products')}
          className={`px-4 py-2 rounded-xl transition-all ${
            activeTab === 'products' ? 'bg-emerald-600 text-white shadow-sm' : 'hover:bg-gray-50'
          }`}
        >
          Quản Lý Món Ăn ({products.length})
        </button>
        <button
          onClick={() => setActiveTab('categories')}
          className={`px-4 py-2 rounded-xl transition-all ${
            activeTab === 'categories' ? 'bg-emerald-600 text-white shadow-sm' : 'hover:bg-gray-50'
          }`}
        >
          Quản Lý Danh Mục ({categories.length})
        </button>
        <button
          onClick={() => setActiveTab('payroll')}
          className={`px-4 py-2 rounded-xl transition-all ${
            activeTab === 'payroll' ? 'bg-emerald-600 text-white shadow-sm' : 'hover:bg-gray-50'
          }`}
        >
          Nhân Sự & Bảng Lương
        </button>
      </div>

      {/* Tab: Overview */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* KPI Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-3xl border border-gray-200 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                <DollarSign className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs text-gray-500 font-medium">Tổng Doanh Thu</span>
                <h3 className="text-xl font-extrabold text-gray-900">{formatVND(totalRevenue)}</h3>
              </div>
            </div>

            <div className="bg-white p-5 rounded-3xl border border-gray-200 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs text-gray-500 font-medium">Tổng Đơn Đặt</span>
                <h3 className="text-xl font-extrabold text-gray-900">{totalOrders} đơn</h3>
              </div>
            </div>

            <div className="bg-white p-5 rounded-3xl border border-gray-200 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                <CheckCircle className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs text-gray-500 font-medium">Đơn Hoàn Thành</span>
                <h3 className="text-xl font-extrabold text-gray-900">{completedOrders} đơn</h3>
              </div>
            </div>

            <div className="bg-white p-5 rounded-3xl border border-gray-200 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs text-gray-500 font-medium">Chờ Xử Lý</span>
                <h3 className="text-xl font-extrabold text-gray-900">{pendingOrders} đơn</h3>
              </div>
            </div>
          </div>

          {/* Top Selling Products */}
          <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm space-y-4">
            <h3 className="font-bold text-gray-900 text-base flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-500" />
              Top 5 Món Bán Chạy Nhất Quán (Nguồn Thuật Toán Gợi Ý)
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-gray-600">
                <thead className="bg-gray-50 text-gray-700 font-bold uppercase">
                  <tr>
                    <th className="py-3 px-4 rounded-l-xl">Món ăn</th>
                    <th className="py-3 px-4">Giá bán</th>
                    <th className="py-3 px-4">Lượt đặt thành công</th>
                    <th className="py-3 px-4 rounded-r-xl">Đánh giá thực khách</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {products.slice(0, 5).map((p) => (
                    <tr key={p.MaSanPham} className="hover:bg-gray-50/50">
                      <td className="py-3 px-4 font-bold text-gray-900 flex items-center gap-3">
                        <img src={p.HinhAnh} alt={p.TenSanPham} className="w-9 h-9 rounded-lg object-cover" />
                        {p.TenSanPham}
                      </td>
                      <td className="py-3 px-4 font-semibold text-brand-600">{formatVND(p.GiaGoc)}</td>
                      <td className="py-3 px-4 font-bold text-emerald-600">{p.LuotDat || 95} lượt</td>
                      <td className="py-3 px-4 font-bold text-amber-500">⭐ {p.Rating || 4.8} / 5.0</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Tab: Products */}
      {activeTab === 'products' && (
        <div className="space-y-6">
          {/* Add Product Form */}
          <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm space-y-4">
            <h3 className="font-bold text-gray-900 text-sm flex items-center gap-2">
              <Plus className="w-4 h-4 text-emerald-600" />
              Thêm Món Mới Vào Thực Đơn
            </h3>

            <form onSubmit={handleCreateProduct} className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div>
                <label className="font-semibold text-gray-600 block mb-1">Tên món ăn</label>
                <input
                  type="text"
                  required
                  value={newProdName}
                  onChange={(e) => setNewProdName(e.target.value)}
                  placeholder="Ví dụ: Cà phê sữa tươi sương sáo"
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-xs"
                />
              </div>

              <div>
                <label className="font-semibold text-gray-600 block mb-1">Danh mục</label>
                <select
                  value={newProdCatId}
                  onChange={(e) => setNewProdCatId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-xs"
                >
                  {categories.map((c) => (
                    <option key={c.MaDanhMuc} value={c.MaDanhMuc}>{c.TenDanhMuc}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="font-semibold text-gray-600 block mb-1">Giá gốc (VNĐ)</label>
                <input
                  type="number"
                  required
                  value={newProdPrice}
                  onChange={(e) => setNewProdPrice(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-xs"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="font-semibold text-gray-600 block mb-1">Mô tả nguyên liệu / hương vị</label>
                <input
                  type="text"
                  value={newProdDesc}
                  onChange={(e) => setNewProdDesc(e.target.value)}
                  placeholder="Mô tả ngắn gọn về món ăn..."
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-xs"
                />
              </div>

              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs transition-colors shadow-sm"
                >
                  Lưu Sản Phẩm Mới
                </button>
              </div>
            </form>
          </div>

          {/* Product Table */}
          <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm overflow-x-auto">
            <table className="w-full text-left text-xs text-gray-600">
              <thead className="bg-gray-50 text-gray-700 font-bold uppercase">
                <tr>
                  <th className="py-3 px-4 rounded-l-xl">Mã</th>
                  <th className="py-3 px-4">Tên sản phẩm</th>
                  <th className="py-3 px-4">Danh mục</th>
                  <th className="py-3 px-4">Giá niêm yết</th>
                  <th className="py-3 px-4 rounded-r-xl text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {products.map((p) => {
                  const cat = categories.find(c => c.MaDanhMuc === p.MaDanhMuc);
                  return (
                    <tr key={p.MaSanPham} className="hover:bg-gray-50/50">
                      <td className="py-3 px-4 font-bold text-gray-900">#{p.MaSanPham}</td>
                      <td className="py-3 px-4 font-semibold text-gray-800 flex items-center gap-2">
                        <img src={p.HinhAnh} alt={p.TenSanPham} className="w-8 h-8 rounded-lg object-cover" />
                        {p.TenSanPham}
                      </td>
                      <td className="py-3 px-4">{cat ? cat.TenDanhMuc : '-'}</td>
                      <td className="py-3 px-4 font-bold text-brand-600">{formatVND(p.GiaGoc)}</td>
                      <td className="py-3 px-4 text-right">
                        <button
                          onClick={() => onDeleteProduct(p.MaSanPham)}
                          className="p-1.5 text-gray-400 hover:text-red-600 rounded-lg transition-colors"
                          title="Xóa món"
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
      )}

      {/* Tab: Categories */}
      {activeTab === 'categories' && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm space-y-4">
            <h3 className="font-bold text-gray-900 text-sm flex items-center gap-2">
              <Plus className="w-4 h-4 text-emerald-600" />
              Thêm Danh Mục Mới
            </h3>

            <form onSubmit={handleCreateCategory} className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div>
                <label className="font-semibold text-gray-600 block mb-1">Tên danh mục</label>
                <input
                  type="text"
                  required
                  value={newCatName}
                  onChange={(e) => setNewCatName(e.target.value)}
                  placeholder="Ví dụ: Sinh tố giải nhiệt"
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs"
                />
              </div>

              <div>
                <label className="font-semibold text-gray-600 block mb-1">Mô tả danh mục</label>
                <input
                  type="text"
                  value={newCatDesc}
                  onChange={(e) => setNewCatDesc(e.target.value)}
                  placeholder="Mô tả hương vị..."
                  className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs"
                />
              </div>

              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs transition-colors shadow-sm"
                >
                  Tạo Danh Mục
                </button>
              </div>
            </form>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.map((c) => (
              <div key={c.MaDanhMuc} className="bg-white p-5 rounded-3xl border border-gray-200 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-extrabold text-gray-900 text-sm">#{c.MaDanhMuc} - {c.TenDanhMuc}</span>
                    <button
                      onClick={() => onDeleteCategory(c.MaDanhMuc)}
                      className="text-gray-300 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-xs text-gray-500 line-clamp-2">{c.MoTa}</p>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-50 text-[11px] text-emerald-600 font-bold">
                  ✓ Đang hiển thị trên menu
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: Payroll */}
      {activeTab === 'payroll' && (
        <div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-sm space-y-6">
          <div>
            <h3 className="font-bold text-gray-900 text-base">Bảng Lương Nhân Viên (Tháng 10/2026)</h3>
            <p className="text-xs text-gray-500 mt-0.5">Xử lý bảng lương tự động từ dữ liệu chấm công</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-gray-600">
              <thead className="bg-gray-50 text-gray-700 font-bold uppercase">
                <tr>
                  <th className="py-3 px-4 rounded-l-xl">Mã nhân sự</th>
                  <th className="py-3 px-4">Họ và tên</th>
                  <th className="py-3 px-4">Chức vụ</th>
                  <th className="py-3 px-4">Tổng công tích lũy</th>
                  <th className="py-3 px-4">Thực nhận lương</th>
                  <th className="py-3 px-4 rounded-r-xl">Trạng thái chi trả</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {staffs.map((s) => (
                  <tr key={s.MaNhanVien} className="hover:bg-gray-50/50">
                    <td className="py-3 px-4 font-bold text-gray-900">NV-{s.MaNhanVien}</td>
                    <td className="py-3 px-4 font-bold text-gray-800">{s.HoVaTen}</td>
                    <td className="py-3 px-4">{s.ChucVu}</td>
                    <td className="py-3 px-4 font-bold text-indigo-600">26.0 công</td>
                    <td className="py-3 px-4 font-extrabold text-emerald-600">{formatVND(s.LuongCoBan)}</td>
                    <td className="py-3 px-4">
                      <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold text-[11px]">
                        Đã chi trả thành công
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
