import React, { useState, useEffect } from 'react';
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
  Search,
  CalendarCheck,
  ChevronDown,
  Scale,
  Layers,
  CheckSquare,
  Truck,
  FileText,
  Check,
  X,
  ShieldCheck,
  Save,
  UserCheck,
  RefreshCw,
  Phone,
  MapPin,
  CalendarDays,
  Percent
} from 'lucide-react';
import { formatVND, formatDate } from '../../utils/currency';
import api from '../../services/api';

export default function AdminDashboard({
  categories = [],
  products = [],
  orders = [],
  staffs = [],
  payrolls = [],
  onAddCategory,
  onDeleteCategory,
  onAddProduct,
  onDeleteProduct,
  onUpdateOrderStatus,
  activeAdminTab = 'revenue'
}) {
  // =========================================================================
  // STATE: SIZES, OPTION GROUPS, OPTIONS (Nạp trực tiếp từ MySQL)
  // =========================================================================
  const [sizesList, setSizesList] = useState([]);
  const [optionGroupsList, setOptionGroupsList] = useState([]);
  const [optionsList, setOptionsList] = useState([]);
  const [timesheetsList, setTimesheetsList] = useState([]);
  const [staffsList, setStaffsList] = useState(staffs);
  const [payrollsList, setPayrollsList] = useState(payrolls);

  // Load Sizes, OptionGroups, Options, Staff & Attendance from MySQL
  const loadSubEntities = async () => {
    try {
      const [sRes, ogRes, optRes, tsRes, stRes, payRes] = await Promise.all([
        api.get('/sizes').catch(() => null),
        api.get('/option-groups').catch(() => null),
        api.get('/options').catch(() => null),
        api.get('/staff/timesheets').catch(() => null),
        api.get('/staff').catch(() => null),
        api.get('/staff/payrolls').catch(() => null)
      ]);

      if (sRes?.data?.success && Array.isArray(sRes.data.data)) setSizesList(sRes.data.data);
      if (ogRes?.data?.success && Array.isArray(ogRes.data.data)) setOptionGroupsList(ogRes.data.data);
      if (optRes?.data?.success && Array.isArray(optRes.data.data)) setOptionsList(optRes.data.data);
      if (tsRes?.data?.success && Array.isArray(tsRes.data.data)) setTimesheetsList(tsRes.data.data);
      if (stRes?.data?.success && Array.isArray(stRes.data.data)) setStaffsList(stRes.data.data);
      if (payRes?.data?.success && Array.isArray(payRes.data.data)) setPayrollsList(payRes.data.data);
    } catch (e) {
      console.warn('Load sub-entities note:', e);
    }
  };

  useEffect(() => {
    loadSubEntities();
  }, []);

  useEffect(() => {
    if (staffs.length > 0) setStaffsList(staffs);
  }, [staffs]);

  useEffect(() => {
    if (payrolls.length > 0) setPayrollsList(payrolls);
  }, [payrolls]);

  // =========================================================================
  // FORM STATES
  // =========================================================================
  // 1. Quản lý danh mục
  const [newCatName, setNewCatName] = useState('');
  const [newCatDesc, setNewCatDesc] = useState('');
  const [editingCategory, setEditingCategory] = useState(null);

  // 2. Quản lý sản phẩm
  const [newProdName, setNewProdName] = useState('');
  const [newProdCatId, setNewProdCatId] = useState(categories[0]?.MaDanhMuc || 1);
  const [newProdPrice, setNewProdPrice] = useState(35000);
  const [newProdDesc, setNewProdDesc] = useState('');
  const [newProdImage, setNewProdImage] = useState('https://images.unsplash.com/photo-1756132540944-ad87ca91f358?w=500');
  const [productSearch, setProductSearch] = useState('');
  const [editingProduct, setEditingProduct] = useState(null);

  // 3. Quản lý kích thước món ăn
  const [sizeProdId, setSizeProdId] = useState(products[0]?.MaSanPham || 1);
  const [sizeName, setSizeName] = useState('Size Lớn (L)');
  const [sizePriceExtra, setSizePriceExtra] = useState(8000);
  const [sizeFilterProdId, setSizeFilterProdId] = useState('ALL');

  // 4. Quản lý nhóm tuỳ chọn cho sản phẩm
  const [ogProdId, setOgProdId] = useState(products[0]?.MaSanPham || 1);
  const [ogName, setOgName] = useState('Topping Kèm Theo');
  const [ogRequired, setOgRequired] = useState(false);
  const [ogMaxSelect, setOgMaxSelect] = useState(3);
  const [ogFilterProdId, setOgFilterProdId] = useState('ALL');

  // 5. Quản lý tuỳ chọn
  const [optGroupId, setOptGroupId] = useState(optionGroupsList[0]?.MaNhomTuyChon || 1);
  const [optName, setOptName] = useState('Trân Châu Hoàng Gia');
  const [optPriceExtra, setOptPriceExtra] = useState(5000);
  const [optFilterGroupId, setOptFilterGroupId] = useState('ALL');

  // 6. Quản lý nhân viên (Trao quyền, chấm công, thiết lập lương)
  const [selectedStaffId, setSelectedStaffId] = useState(1);
  const [selectedRole, setSelectedRole] = useState(2); // 1: QuanTriVien, 2: NhanVien, 3: KhachHang
  const [newBaseSalary, setNewBaseSalary] = useState(6500000);
  const [clockInStaffId, setClockInStaffId] = useState(1);
  const [clockInStatus, setClockInStatus] = useState('DungGio');
  const [clockInNote, setClockInNote] = useState('Chấm công định kỳ quầy pha chế');

  // 7. Quản lý giao hàng
  const [deliverySearch, setDeliverySearch] = useState('');
  const [editingDelivery, setEditingDelivery] = useState(null); // { orderId, trackingCode, driverName, driverPhone, status }

  // 8. Quản lý đơn đặt hàng
  const [orderSearch, setOrderSearch] = useState('');

  // Calculations for Revenue
  const totalRevenue = orders.reduce((sum, o) => sum + (Number(o.TongThanhToan) || 0), 0);
  const totalOrders = orders.length;
  const completedOrders = orders.filter(o => o.TrangThaiDonHang === 'HoanThanh').length;
  const pendingOrders = orders.filter(o => o.TrangThaiDonHang === 'ChoXuLy').length;

  const photoPresets = [
    { label: 'Trà Sữa', url: 'https://images.unsplash.com/photo-1756132540944-ad87ca91f358?w=500' },
    { label: 'Cà Phê', url: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500' },
    { label: 'Ăn Vặt', url: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=500' },
    { label: 'Bánh Ngọt', url: 'https://images.unsplash.com/photo-1778008402773-f27c96136020?w=500' },
  ];

  // =========================================================================
  // HANDLERS: CATEGORIES (CRUD)
  // =========================================================================
  const handleCreateCategory = (e) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    onAddCategory({
      TenDanhMuc: newCatName.trim(),
      MoTa: newCatDesc.trim() || 'Danh mục món ăn thức uống tươi ngon phục vụ hàng ngày',
      HinhAnh: 'https://images.unsplash.com/photo-1756132540944-ad87ca91f358?w=500'
    });
    setNewCatName('');
    setNewCatDesc('');
  };

  const handleUpdateCategorySubmit = async (e) => {
    e.preventDefault();
    if (!editingCategory) return;
    try {
      await api.put(`/categories/${editingCategory.MaDanhMuc}`, editingCategory);
      setEditingCategory(null);
      window.location.reload();
    } catch (e) {
      alert('Lỗi cập nhật danh mục: ' + e.message);
    }
  };

  // =========================================================================
  // HANDLERS: PRODUCTS (CRUD)
  // =========================================================================
  const handleCreateProduct = (e) => {
    e.preventDefault();
    if (!newProdName.trim()) return;
    onAddProduct({
      MaDanhMuc: Number(newProdCatId),
      TenSanPham: newProdName.trim(),
      GiaGoc: Number(newProdPrice) || 30000,
      MoTa: newProdDesc.trim() || 'Món ngon đậm vị chế biến từ nguyên liệu hảo hạng tuyển chọn.',
      HinhAnh: newProdImage.trim() || 'https://images.unsplash.com/photo-1756132540944-ad87ca91f358?w=500',
    });
    setNewProdName('');
    setNewProdDesc('');
    setNewProdPrice(35000);
  };

  const handleUpdateProductSubmit = async (e) => {
    e.preventDefault();
    if (!editingProduct) return;
    try {
      await api.put(`/products/${editingProduct.MaSanPham}`, editingProduct);
      setEditingProduct(null);
      window.location.reload();
    } catch (e) {
      alert('Lỗi cập nhật sản phẩm: ' + e.message);
    }
  };

  // =========================================================================
  // HANDLERS: SIZES (CRUD)
  // =========================================================================
  const handleCreateSize = async (e) => {
    e.preventDefault();
    if (!sizeName.trim()) return;
    try {
      const res = await api.post('/sizes', {
        MaSanPham: Number(sizeProdId),
        TenKichThuoc: sizeName.trim(),
        GiaTangThem: Number(sizePriceExtra) || 0
      });
      if (res.data?.success) {
        setSizesList(prev => [...prev, res.data.data]);
        setSizeName('Size Lớn (L)');
        setSizePriceExtra(8000);
      }
    } catch (e) {
      alert('Lỗi tạo kích thước: ' + (e.response?.data?.message || e.message));
    }
  };

  const handleDeleteSize = async (id) => {
    if (!window.confirm('Bạn có chắc muốn xóa kích thước món ăn này?')) return;
    try {
      await api.delete(`/sizes/${id}`);
      setSizesList(prev => prev.filter(s => s.MaKichThuoc !== id));
    } catch (e) {
      alert('Lỗi xóa kích thước: ' + (e.response?.data?.message || e.message));
    }
  };

  // =========================================================================
  // HANDLERS: OPTION GROUPS (CRUD)
  // =========================================================================
  const handleCreateOptionGroup = async (e) => {
    e.preventDefault();
    if (!ogName.trim()) return;
    try {
      const res = await api.post('/option-groups', {
        MaSanPham: Number(ogProdId),
        TenNhom: ogName.trim(),
        BatBuocChon: ogRequired ? 1 : 0,
        SoLuongToiDa: Number(ogMaxSelect) || 1
      });
      if (res.data?.success) {
        setOptionGroupsList(prev => [...prev, res.data.data]);
        setOgName('Topping Kèm Theo');
      }
    } catch (e) {
      alert('Lỗi tạo nhóm tùy chọn: ' + (e.response?.data?.message || e.message));
    }
  };

  const handleDeleteOptionGroup = async (id) => {
    if (!window.confirm('Bạn có chắc muốn xóa nhóm tùy chọn này?')) return;
    try {
      await api.delete(`/option-groups/${id}`);
      setOptionGroupsList(prev => prev.filter(g => g.MaNhomTuyChon !== id));
    } catch (e) {
      alert('Lỗi xóa nhóm tùy chọn: ' + (e.response?.data?.message || e.message));
    }
  };

  // =========================================================================
  // HANDLERS: OPTIONS (CRUD)
  // =========================================================================
  const handleCreateOption = async (e) => {
    e.preventDefault();
    if (!optName.trim()) return;
    try {
      const res = await api.post('/options', {
        MaNhomTuyChon: Number(optGroupId),
        TenTuyChon: optName.trim(),
        GiaTangThem: Number(optPriceExtra) || 0
      });
      if (res.data?.success) {
        setOptionsList(prev => [...prev, res.data.data]);
        setOptName('Trân Châu Hoàng Gia');
        setOptPriceExtra(5000);
      }
    } catch (e) {
      alert('Lỗi tạo tùy chọn: ' + (e.response?.data?.message || e.message));
    }
  };

  const handleDeleteOption = async (id) => {
    if (!window.confirm('Bạn có chắc muốn xóa tùy chọn chi tiết này?')) return;
    try {
      await api.delete(`/options/${id}`);
      setOptionsList(prev => prev.filter(o => o.MaTuyChon !== id));
    } catch (e) {
      alert('Lỗi xóa tùy chọn: ' + (e.response?.data?.message || e.message));
    }
  };

  // =========================================================================
  // HANDLERS: STAFF (TRAO QUYỀN, CHẤM CÔNG, THIẾT LẬP LƯƠNG)
  // =========================================================================
  const handleAssignRole = async (e) => {
    e.preventDefault();
    try {
      const res = await api.put('/staff/role', {
        MaNhanVien: Number(selectedStaffId),
        MaVaiTro: Number(selectedRole)
      });
      if (res.data?.success) {
        alert('Đã trao quyền thành công cho nhân sự!');
        loadSubEntities();
      }
    } catch (e) {
      alert('Lỗi trao quyền: ' + (e.response?.data?.message || e.message));
    }
  };

  const handleSetSalary = async (e) => {
    e.preventDefault();
    try {
      const res = await api.put('/staff/salary', {
        MaNhanVien: Number(selectedStaffId),
        LuongCoBan: Number(newBaseSalary)
      });
      if (res.data?.success) {
        alert('Đã thiết lập mức lương thành công!');
        loadSubEntities();
      }
    } catch (e) {
      alert('Lỗi thiết lập lương: ' + (e.response?.data?.message || e.message));
    }
  };

  const handleAdminClockIn = async (e) => {
    e.preventDefault();
    const today = new Date().toISOString().split('T')[0];
    try {
      const res = await api.post('/staff/timesheets', {
        MaNhanVien: Number(clockInStaffId),
        NgayLamViec: today,
        GioVao: '08:00',
        GioRa: '17:00',
        SoCong: 1.0,
        TinhTrang: clockInStatus,
        GhiChu: clockInNote
      });
      if (res.data?.success) {
        alert('Ghi nhận chấm công thành công cho nhân viên!');
        loadSubEntities();
      }
    } catch (e) {
      alert('Lỗi chấm công: ' + (e.response?.data?.message || e.message));
    }
  };

  // =========================================================================
  // HANDLERS: DELIVERY (THEO DÕI & CẬP NHẬT GIAO HÀNG)
  // =========================================================================
  const handleSaveDelivery = async (e) => {
    e.preventDefault();
    if (!editingDelivery) return;
    try {
      const res = await api.patch(`/orders/${editingDelivery.MaDonHang}/delivery`, {
        MaVanDon: editingDelivery.MaVanDon,
        TenTaiXe: editingDelivery.TenTaiXe,
        SoDienThoaiTaiXe: editingDelivery.SoDienThoaiTaiXe,
        TrangThaiGiaoHang: editingDelivery.TrangThaiGiaoHang
      });
      if (res.data?.success) {
        alert('Cập nhật thông tin giao vận thành công!');
        setEditingDelivery(null);
        window.location.reload();
      }
    } catch (e) {
      alert('Lỗi cập nhật giao hàng: ' + (e.response?.data?.message || e.message));
    }
  };

  return (
    <div className="space-y-8 animate-fade-in pb-16">

      {/* ===================================================================== */}
      {/* 1. QUẢN LÝ DOANH THU (Xem báo cáo doanh thu)                          */}
      {/* ===================================================================== */}
      {(activeAdminTab === 'revenue' || activeAdminTab === 'overview') && (
        <div className="space-y-8">
          {/* KPI Stat Cards */}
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
                  <ShoppingBag className="w-3.5 h-3.5" /> Toàn hệ thống
                </span>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 border border-amber-200/60 flex items-center justify-center shrink-0 shadow-xs">
                <ShoppingBag className="w-6 h-6 stroke-[2.4]" />
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs hover:border-orange-200 hover:shadow-md transition-all flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  Đơn Hoàn Thành
                </span>
                <h3 className="text-2xl font-black text-emerald-600 tracking-tight">
                  {completedOrders} đơn
                </h3>
                <span className="text-[11px] font-bold text-emerald-600 mt-1 flex items-center gap-1">
                  <CheckCircle className="w-3.5 h-3.5" /> Giao nhận thành công
                </span>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200/60 flex items-center justify-center shrink-0 shadow-xs">
                <CheckCircle className="w-6 h-6 stroke-[2.4]" />
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs hover:border-orange-200 hover:shadow-md transition-all flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  Đang Chờ Xử Lý
                </span>
                <h3 className="text-2xl font-black text-amber-600 tracking-tight">
                  {pendingOrders} đơn
                </h3>
                <span className="text-[11px] font-bold text-amber-600 mt-1 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> Cần tiếp nhận ca
                </span>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 border border-amber-200/60 flex items-center justify-center shrink-0 shadow-xs">
                <Clock className="w-6 h-6 stroke-[2.4]" />
              </div>
            </div>
          </div>

          {/* Revenue Breakdown & Category Share */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs space-y-4">
              <h3 className="font-black text-slate-900 text-base flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-brand-600" />
                Báo Cáo Doanh Thu Theo Đơn Hàng Gần Nhất
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-600">
                  <thead className="bg-orange-50/60 text-slate-700 font-black uppercase tracking-wider">
                    <tr>
                      <th className="py-2.5 px-3 rounded-l-xl">Mã Đơn</th>
                      <th className="py-2.5 px-3">Khách Hàng</th>
                      <th className="py-2.5 px-3">Phương Thức</th>
                      <th className="py-2.5 px-3 rounded-r-xl text-right">Doanh Thu</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {orders.slice(0, 7).map((o) => (
                      <tr key={o.MaDonHang} className="hover:bg-orange-50/30">
                        <td className="py-2.5 px-3 font-black text-slate-900">#{o.MaDonHang}</td>
                        <td className="py-2.5 px-3 font-bold text-slate-800">{o.HoVaTen}</td>
                        <td className="py-2.5 px-3 font-medium text-slate-500">
                          {o.PhuongThucThanhToan === 'ChuyenKhoan' ? 'Chuyển khoản QR' : 'Tiền mặt COD'}
                        </td>
                        <td className="py-2.5 px-3 font-black text-brand-600 text-right">{formatVND(o.TongThanhToan)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs space-y-4">
              <h3 className="font-black text-slate-900 text-base flex items-center gap-2">
                <FolderTree className="w-5 h-5 text-brand-600" />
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
      {/* 2. QUẢN LÝ DANH MỤC SẢN PHẨM (Tạo, Cập nhật, Xoá, Xem danh sách)      */}
      {/* ===================================================================== */}
      {activeAdminTab === 'categories' && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs space-y-4">
            <h3 className="font-black text-slate-900 text-base flex items-center gap-2">
              <Plus className="w-5 h-5 text-brand-600" />
              Tạo Danh Mục Sản Phẩm Mới (Bảng DanhMucSanPham)
            </h3>

            <form onSubmit={handleCreateCategory} className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-bold text-slate-700">
              <div>
                <label className="block mb-1.5">Tên danh mục món ăn</label>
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
                <label className="block mb-1.5">Mô tả nhóm hương vị</label>
                <input
                  type="text"
                  value={newCatDesc}
                  onChange={(e) => setNewCatDesc(e.target.value)}
                  placeholder="Mô tả nguyên liệu tươi mát..."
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

          {/* Modal chỉnh sửa danh mục */}
          {editingCategory && (
            <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-3xl p-6 sm:p-7 max-w-md w-full shadow-2xl border border-slate-200 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-black text-slate-900 text-base">Cập Nhật Danh Mục #{editingCategory.MaDanhMuc}</h3>
                  <button onClick={() => setEditingCategory(null)} className="p-1 rounded-xl hover:bg-slate-100 text-slate-400">
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <form onSubmit={handleUpdateCategorySubmit} className="space-y-3 text-xs font-bold text-slate-700">
                  <div>
                    <label className="block mb-1">Tên danh mục</label>
                    <input
                      type="text"
                      required
                      value={editingCategory.TenDanhMuc}
                      onChange={(e) => setEditingCategory({ ...editingCategory, TenDanhMuc: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 font-medium text-xs"
                    />
                  </div>
                  <div>
                    <label className="block mb-1">Mô tả</label>
                    <input
                      type="text"
                      value={editingCategory.MoTa || ''}
                      onChange={(e) => setEditingCategory({ ...editingCategory, MoTa: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 font-medium text-xs"
                    />
                  </div>
                  <div className="flex gap-2 pt-2">
                    <button
                      type="submit"
                      className="flex-1 py-2 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-black text-xs"
                    >
                      Lưu Thay Đổi
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingCategory(null)}
                      className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-bold text-xs"
                    >
                      Hủy
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Danh sách danh mục */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.map((c) => {
              const count = products.filter(p => p.MaDanhMuc === c.MaDanhMuc).length;
              return (
                <div key={c.MaDanhMuc} className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs hover:border-orange-200 hover:shadow-md transition-all flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-black text-slate-900 text-sm">#{c.MaDanhMuc} - {c.TenDanhMuc}</span>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => setEditingCategory(c)}
                          className="text-slate-400 hover:text-brand-600 p-1 rounded-lg hover:bg-orange-50"
                          title="Cập nhật danh mục"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onDeleteCategory(c.MaDanhMuc)}
                          className="text-slate-300 hover:text-rose-600 p-1 rounded-lg hover:bg-rose-50"
                          title="Xóa danh mục"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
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
      {/* 3. QUẢN LÝ SẢN PHẨM (Tạo, Cập nhật, Xoá, Xem danh sách)                */}
      {/* ===================================================================== */}
      {activeAdminTab === 'products' && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs space-y-4">
            <h3 className="font-black text-slate-900 text-base flex items-center gap-2">
              <Plus className="w-5 h-5 text-brand-600" />
              Tạo Sản Phẩm Mới (Bảng SanPham)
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
                    className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 font-bold focus:outline-none focus:ring-2 focus:ring-brand-500 text-xs bg-white"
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

              {/* URL & Presets */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                <div className="sm:col-span-8">
                  <label className="block mb-1.5">Đường dẫn ảnh sản phẩm (URL)</label>
                  <input
                    type="url"
                    required
                    value={newProdImage}
                    onChange={(e) => setNewProdImage(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 font-medium focus:outline-none focus:ring-2 focus:ring-brand-500 text-xs"
                  />
                </div>
                <div className="sm:col-span-4">
                  <label className="block mb-1.5">Chọn nhanh mẫu ảnh:</label>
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

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
                <div className="sm:col-span-9">
                  <label className="block mb-1.5">Mô tả hương vị & đặc điểm</label>
                  <input
                    type="text"
                    value={newProdDesc}
                    onChange={(e) => setNewProdDesc(e.target.value)}
                    placeholder="Mô tả nguyên liệu tươi sạch..."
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

          {/* Modal chỉnh sửa sản phẩm */}
          {editingProduct && (
            <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-3xl p-6 sm:p-7 max-w-lg w-full shadow-2xl border border-slate-200 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-black text-slate-900 text-base">Cập Nhật Món Ăn #{editingProduct.MaSanPham}</h3>
                  <button onClick={() => setEditingProduct(null)} className="p-1 rounded-xl hover:bg-slate-100 text-slate-400">
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <form onSubmit={handleUpdateProductSubmit} className="space-y-3 text-xs font-bold text-slate-700">
                  <div>
                    <label className="block mb-1">Tên món ăn</label>
                    <input
                      type="text"
                      required
                      value={editingProduct.TenSanPham}
                      onChange={(e) => setEditingProduct({ ...editingProduct, TenSanPham: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 font-medium text-xs"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block mb-1">Giá bán (VNĐ)</label>
                      <input
                        type="number"
                        required
                        value={editingProduct.GiaGoc}
                        onChange={(e) => setEditingProduct({ ...editingProduct, GiaGoc: Number(e.target.value) })}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 font-medium text-xs"
                      />
                    </div>
                    <div>
                      <label className="block mb-1">Danh mục</label>
                      <select
                        value={editingProduct.MaDanhMuc}
                        onChange={(e) => setEditingProduct({ ...editingProduct, MaDanhMuc: Number(e.target.value) })}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 font-bold text-xs bg-white"
                      >
                        {categories.map((c) => (
                          <option key={c.MaDanhMuc} value={c.MaDanhMuc}>{c.TenDanhMuc}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block mb-1">Mô tả</label>
                    <input
                      type="text"
                      value={editingProduct.MoTa || ''}
                      onChange={(e) => setEditingProduct({ ...editingProduct, MoTa: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 font-medium text-xs"
                    />
                  </div>
                  <div>
                    <label className="block mb-1">Đường dẫn ảnh</label>
                    <input
                      type="url"
                      value={editingProduct.HinhAnh || ''}
                      onChange={(e) => setEditingProduct({ ...editingProduct, HinhAnh: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 font-medium text-xs"
                    />
                  </div>
                  <div className="flex gap-2 pt-2">
                    <button
                      type="submit"
                      className="flex-1 py-2 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-black text-xs"
                    >
                      Lưu Thay Đổi
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingProduct(null)}
                      className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-bold text-xs"
                    >
                      Hủy
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Table */}
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h3 className="font-black text-slate-900 text-base">
                Danh Sách Sản Phẩm ({products.length} món ăn & thức uống)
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
                          <td className="py-3.5 px-4 text-right space-x-1">
                            <button
                              onClick={() => setEditingProduct(p)}
                              className="p-2 text-slate-400 hover:text-brand-600 hover:bg-orange-50 rounded-xl transition-all cursor-pointer"
                              title="Cập nhật món ăn"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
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
      {/* 4. QUẢN LÝ KÍCH THƯỚC MÓN ĂN (Tạo, Cập nhật, Xoá, Xem danh sách)       */}
      {/* ===================================================================== */}
      {activeAdminTab === 'sizes' && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs space-y-4">
            <h3 className="font-black text-slate-900 text-base flex items-center gap-2">
              <Scale className="w-5 h-5 text-brand-600" />
              Tạo Kích Thước Món Ăn Mới (Bảng KichThuocSanPham)
            </h3>

            <form onSubmit={handleCreateSize} className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-xs font-bold text-slate-700">
              <div>
                <label className="block mb-1.5">Món ăn áp dụng</label>
                <select
                  value={sizeProdId}
                  onChange={(e) => setSizeProdId(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-2xl border border-slate-200 font-bold text-xs bg-white"
                >
                  {products.map(p => (
                    <option key={p.MaSanPham} value={p.MaSanPham}>#{p.MaSanPham} - {p.TenSanPham}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block mb-1.5">Tên kích thước</label>
                <input
                  type="text"
                  required
                  value={sizeName}
                  onChange={(e) => setSizeName(e.target.value)}
                  placeholder="Ví dụ: Size Vừa (M), Size Lớn (L)..."
                  className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 font-medium text-xs"
                />
              </div>

              <div>
                <label className="block mb-1.5">Giá phụ thu tăng thêm (VNĐ)</label>
                <input
                  type="number"
                  min={0}
                  step={1000}
                  value={sizePriceExtra}
                  onChange={(e) => setSizePriceExtra(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 font-medium text-xs"
                />
              </div>

              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full py-2.5 px-4 bg-gradient-to-r from-brand-500 to-orange-500 hover:from-brand-600 hover:to-orange-600 text-white font-black rounded-2xl text-xs shadow-md shadow-brand-500/20 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4 stroke-[2.8]" />
                  <span>Tạo Kích Thước</span>
                </button>
              </div>
            </form>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h3 className="font-black text-slate-900 text-base">
                Danh Sách Kích Thước Theo Món Ăn ({sizesList.length} kích thước)
              </h3>
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400 font-bold whitespace-nowrap">Lọc theo món:</span>
                <select
                  value={sizeFilterProdId}
                  onChange={(e) => setSizeFilterProdId(e.target.value)}
                  className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-bold bg-white"
                >
                  <option value="ALL">Tất cả món ăn</option>
                  {products.slice(0, 30).map(p => (
                    <option key={p.MaSanPham} value={p.MaSanPham}>{p.TenSanPham}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-600">
                <thead className="bg-orange-50/60 text-slate-700 font-black uppercase tracking-wider">
                  <tr>
                    <th className="py-3 px-4 rounded-l-2xl">Mã KT</th>
                    <th className="py-3 px-4">Tên Món Ăn</th>
                    <th className="py-3 px-4">Tên Kích Thước</th>
                    <th className="py-3 px-4">Giá Tăng Thêm</th>
                    <th className="py-3 px-4 rounded-r-2xl text-right">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {sizesList
                    .filter(s => sizeFilterProdId === 'ALL' || s.MaSanPham.toString() === sizeFilterProdId)
                    .map((s) => {
                      const prod = products.find(p => p.MaSanPham === s.MaSanPham);
                      return (
                        <tr key={s.MaKichThuoc} className="hover:bg-orange-50/30">
                          <td className="py-3 px-4 font-black text-slate-900">#{s.MaKichThuoc}</td>
                          <td className="py-3 px-4 font-bold text-slate-800">
                            {prod ? prod.TenSanPham : `Món #${s.MaSanPham}`}
                          </td>
                          <td className="py-3 px-4">
                            <span className="px-2.5 py-1 rounded-lg bg-orange-50 text-brand-700 font-black border border-orange-200/60">
                              {s.TenKichThuoc}
                            </span>
                          </td>
                          <td className="py-3 px-4 font-black text-brand-600">
                            {Number(s.GiaTangThem) > 0 ? `+${formatVND(s.GiaTangThem)}` : '0đ (Tiêu chuẩn)'}
                          </td>
                          <td className="py-3 px-4 text-right">
                            <button
                              onClick={() => handleDeleteSize(s.MaKichThuoc)}
                              className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl"
                              title="Xóa kích thước"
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
      {/* 5. QUẢN LÝ NHÓM TUỲ CHỌN CHO SẢN PHẨM                                */}
      {/* ===================================================================== */}
      {activeAdminTab === 'option-groups' && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs space-y-4">
            <h3 className="font-black text-slate-900 text-base flex items-center gap-2">
              <Layers className="w-5 h-5 text-brand-600" />
              Tạo Nhóm Tuỳ Chọn Mới Cho Sản Phẩm (Bảng NhomTuyChon)
            </h3>

            <form onSubmit={handleCreateOptionGroup} className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-xs font-bold text-slate-700">
              <div>
                <label className="block mb-1.5">Món ăn áp dụng</label>
                <select
                  value={ogProdId}
                  onChange={(e) => setOgProdId(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-2xl border border-slate-200 font-bold text-xs bg-white"
                >
                  {products.map(p => (
                    <option key={p.MaSanPham} value={p.MaSanPham}>#{p.MaSanPham} - {p.TenSanPham}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block mb-1.5">Tên nhóm tuỳ chọn</label>
                <input
                  type="text"
                  required
                  value={ogName}
                  onChange={(e) => setOgName(e.target.value)}
                  placeholder="Ví dụ: Mức Đường, Mức Đá, Topping..."
                  className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 font-medium text-xs"
                />
              </div>

              <div className="flex items-center gap-4 pt-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={ogRequired}
                    onChange={(e) => setOgRequired(e.target.checked)}
                    className="w-4 h-4 text-brand-600 rounded"
                  />
                  <span>Bắt buộc chọn</span>
                </label>
              </div>

              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full py-2.5 px-4 bg-gradient-to-r from-brand-500 to-orange-500 hover:from-brand-600 hover:to-orange-600 text-white font-black rounded-2xl text-xs shadow-md shadow-brand-500/20 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4 stroke-[2.8]" />
                  <span>Tạo Nhóm Tuỳ Chọn</span>
                </button>
              </div>
            </form>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h3 className="font-black text-slate-900 text-base">
                Danh Sách Nhóm Tuỳ Chọn Cho Sản Phẩm ({optionGroupsList.length} nhóm)
              </h3>
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400 font-bold whitespace-nowrap">Lọc theo món:</span>
                <select
                  value={ogFilterProdId}
                  onChange={(e) => setOgFilterProdId(e.target.value)}
                  className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-bold bg-white"
                >
                  <option value="ALL">Tất cả món ăn</option>
                  {products.slice(0, 30).map(p => (
                    <option key={p.MaSanPham} value={p.MaSanPham}>{p.TenSanPham}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-600">
                <thead className="bg-orange-50/60 text-slate-700 font-black uppercase tracking-wider">
                  <tr>
                    <th className="py-3 px-4 rounded-l-2xl">Mã Nhóm</th>
                    <th className="py-3 px-4">Món Ăn</th>
                    <th className="py-3 px-4">Tên Nhóm</th>
                    <th className="py-3 px-4">Bắt Buộc</th>
                    <th className="py-3 px-4">Tối Đa Chọn</th>
                    <th className="py-3 px-4 rounded-r-2xl text-right">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {optionGroupsList
                    .filter(g => ogFilterProdId === 'ALL' || g.MaSanPham.toString() === ogFilterProdId)
                    .map((g) => {
                      const prod = products.find(p => p.MaSanPham === g.MaSanPham);
                      return (
                        <tr key={g.MaNhomTuyChon} className="hover:bg-orange-50/30">
                          <td className="py-3 px-4 font-black text-slate-900">#{g.MaNhomTuyChon}</td>
                          <td className="py-3 px-4 font-bold text-slate-800">
                            {prod ? prod.TenSanPham : `Món #${g.MaSanPham}`}
                          </td>
                          <td className="py-3 px-4 font-black text-brand-600">{g.TenNhom}</td>
                          <td className="py-3 px-4">
                            {g.BatBuocChon ? (
                              <span className="px-2 py-0.5 rounded-md bg-rose-50 text-rose-600 font-bold border border-rose-200">
                                Bắt buộc
                              </span>
                            ) : (
                              <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 font-medium">
                                Tùy chọn
                              </span>
                            )}
                          </td>
                          <td className="py-3 px-4 font-bold">{g.SoLuongToiDa || 1} tùy chọn</td>
                          <td className="py-3 px-4 text-right">
                            <button
                              onClick={() => handleDeleteOptionGroup(g.MaNhomTuyChon)}
                              className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl"
                              title="Xóa nhóm tùy chọn"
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
      {/* 6. QUẢN LÝ TUỲ CHỌN (Tạo, Cập nhật, Xoá, Xem danh sách)                */}
      {/* ===================================================================== */}
      {activeAdminTab === 'options' && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs space-y-4">
            <h3 className="font-black text-slate-900 text-base flex items-center gap-2">
              <CheckSquare className="w-5 h-5 text-brand-600" />
              Tạo Tuỳ Chọn Chi Tiết Mới (Bảng TuyChonChiTiet)
            </h3>

            <form onSubmit={handleCreateOption} className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-xs font-bold text-slate-700">
              <div>
                <label className="block mb-1.5">Thuộc nhóm tuỳ chọn</label>
                <select
                  value={optGroupId}
                  onChange={(e) => setOptGroupId(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-2xl border border-slate-200 font-bold text-xs bg-white"
                >
                  {optionGroupsList.map(g => (
                    <option key={g.MaNhomTuyChon} value={g.MaNhomTuyChon}>
                      #{g.MaNhomTuyChon} - {g.TenNhom}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block mb-1.5">Tên tuỳ chọn chi tiết</label>
                <input
                  type="text"
                  required
                  value={optName}
                  onChange={(e) => setOptName(e.target.value)}
                  placeholder="Ví dụ: Trân châu đường đen, Kem cheese..."
                  className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 font-medium text-xs"
                />
              </div>

              <div>
                <label className="block mb-1.5">Giá phụ thu thêm (VNĐ)</label>
                <input
                  type="number"
                  min={0}
                  step={1000}
                  value={optPriceExtra}
                  onChange={(e) => setOptPriceExtra(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 font-medium text-xs"
                />
              </div>

              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full py-2.5 px-4 bg-gradient-to-r from-brand-500 to-orange-500 hover:from-brand-600 hover:to-orange-600 text-white font-black rounded-2xl text-xs shadow-md shadow-brand-500/20 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4 h-4 stroke-[2.8]" />
                  <span>Tạo Tuỳ Chọn</span>
                </button>
              </div>
            </form>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h3 className="font-black text-slate-900 text-base">
                Danh Sách Tuỳ Chọn Chi Tiết ({optionsList.length} tuỳ chọn)
              </h3>
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400 font-bold whitespace-nowrap">Lọc theo nhóm:</span>
                <select
                  value={optFilterGroupId}
                  onChange={(e) => setOptFilterGroupId(e.target.value)}
                  className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-bold bg-white"
                >
                  <option value="ALL">Tất cả nhóm</option>
                  {optionGroupsList.slice(0, 30).map(g => (
                    <option key={g.MaNhomTuyChon} value={g.MaNhomTuyChon}>{g.TenNhom}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-600">
                <thead className="bg-orange-50/60 text-slate-700 font-black uppercase tracking-wider">
                  <tr>
                    <th className="py-3 px-4 rounded-l-2xl">Mã TC</th>
                    <th className="py-3 px-4">Nhóm Tuỳ Chọn</th>
                    <th className="py-3 px-4">Tên Tuỳ Chọn Chi Tiết</th>
                    <th className="py-3 px-4">Giá Tăng Thêm</th>
                    <th className="py-3 px-4 rounded-r-2xl text-right">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {optionsList
                    .filter(o => optFilterGroupId === 'ALL' || o.MaNhomTuyChon.toString() === optFilterGroupId)
                    .map((o) => {
                      const group = optionGroupsList.find(g => g.MaNhomTuyChon === o.MaNhomTuyChon);
                      return (
                        <tr key={o.MaTuyChon} className="hover:bg-orange-50/30">
                          <td className="py-3 px-4 font-black text-slate-900">#{o.MaTuyChon}</td>
                          <td className="py-3 px-4 font-bold text-slate-700">
                            {group ? group.TenNhom : `Nhóm #${o.MaNhomTuyChon}`}
                          </td>
                          <td className="py-3 px-4 font-black text-slate-800">{o.TenTuyChon}</td>
                          <td className="py-3 px-4 font-black text-brand-600">
                            {Number(o.GiaTangThem) > 0 ? `+${formatVND(o.GiaTangThem)}` : '0đ'}
                          </td>
                          <td className="py-3 px-4 text-right">
                            <button
                              onClick={() => handleDeleteOption(o.MaTuyChon)}
                              className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl"
                              title="Xóa tùy chọn"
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
      {/* 7. QUẢN LÝ NHÂN VIÊN (Trao quyền, Chấm công, Thiết lập lương)         */}
      {/* ===================================================================== */}
      {activeAdminTab === 'staff' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Form Trao Quyền (Role Assignment) */}
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs space-y-4">
              <h3 className="font-black text-slate-900 text-base flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-brand-600" />
                Trao Quyền Phân Cấp Người Dùng (Mục 2.2.9)
              </h3>
              <p className="text-xs text-slate-400">
                Phân bổ vai trò hệ thống: Quản trị viên (Admin), Nhân viên (Staff), Khách hàng (Customer)
              </p>

              <form onSubmit={handleAssignRole} className="space-y-4 text-xs font-bold text-slate-700">
                <div>
                  <label className="block mb-1.5">Chọn nhân sự</label>
                  <select
                    value={selectedStaffId}
                    onChange={(e) => setSelectedStaffId(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 font-bold text-xs bg-white"
                  >
                    {staffsList.map(s => (
                      <option key={s.MaNhanVien} value={s.MaNhanVien}>
                        NV-{s.MaNhanVien}: {s.HoVaTen} ({s.ChucVu})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block mb-1.5">Vai trò trao quyền</label>
                  <select
                    value={selectedRole}
                    onChange={(e) => setSelectedRole(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 font-black text-xs bg-white text-brand-700"
                  >
                    <option value={1}>1. Quản Trị Viên (QuanTriVien / Admin)</option>
                    <option value={2}>2. Nhân Viên Cửa Hàng (NhanVien / Staff)</option>
                    <option value={3}>3. Khách Hàng (KhachHang / Customer)</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 px-4 bg-brand-500 hover:bg-brand-600 text-white font-black rounded-2xl text-xs transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-brand-500/20"
                >
                  <UserCheck className="w-4 h-4" />
                  <span>Xác Nhận Trao Quyền</span>
                </button>
              </form>
            </div>

            {/* Form Thiết Lập Lương (Salary Configuration) */}
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs space-y-4">
              <h3 className="font-black text-slate-900 text-base flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-brand-600" />
                Thiết Lập Lương Cơ Bản Nhân Sự (Bảng NhanVien)
              </h3>
              <p className="text-xs text-slate-400">
                Cập nhật định mức lương cơ bản hàng tháng làm căn cứ tính bảng lương
              </p>

              <form onSubmit={handleSetSalary} className="space-y-4 text-xs font-bold text-slate-700">
                <div>
                  <label className="block mb-1.5">Chọn nhân sự</label>
                  <select
                    value={selectedStaffId}
                    onChange={(e) => setSelectedStaffId(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 font-bold text-xs bg-white"
                  >
                    {staffsList.map(s => (
                      <option key={s.MaNhanVien} value={s.MaNhanVien}>
                        NV-{s.MaNhanVien}: {s.HoVaTen} (Hiện tại: {formatVND(s.LuongCoBan)})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block mb-1.5">Mức lương cơ bản mới (VNĐ/tháng)</label>
                  <input
                    type="number"
                    step={100000}
                    min={1000000}
                    value={newBaseSalary}
                    onChange={(e) => setNewBaseSalary(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-2xl border border-slate-200 font-medium text-xs"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-black rounded-2xl text-xs transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-emerald-600/20"
                >
                  <Save className="w-4 h-4" />
                  <span>Lưu Thiết Lập Lương</span>
                </button>
              </form>
            </div>
          </div>

          {/* Chấm Công Admin View & Record */}
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-black text-slate-900 text-base flex items-center gap-2">
                  <CalendarCheck className="w-5 h-5 text-brand-600" />
                  Bảng Chấm Công Nhân Sự (Bảng ChamCong)
                </h3>
                <p className="text-xs text-slate-400">Ghi nhận và kiểm tra ngày công thực tế của nhân viên</p>
              </div>

              <form onSubmit={handleAdminClockIn} className="flex flex-wrap items-center gap-2 text-xs font-bold">
                <select
                  value={clockInStaffId}
                  onChange={(e) => setClockInStaffId(e.target.value)}
                  className="px-3 py-1.5 rounded-xl border border-slate-200 font-bold bg-white text-xs"
                >
                  {staffsList.map(s => (
                    <option key={s.MaNhanVien} value={s.MaNhanVien}>{s.HoVaTen}</option>
                  ))}
                </select>

                <select
                  value={clockInStatus}
                  onChange={(e) => setClockInStatus(e.target.value)}
                  className="px-3 py-1.5 rounded-xl border border-slate-200 font-bold bg-white text-xs"
                >
                  <option value="DungGio">Đúng Giờ (1.0 công)</option>
                  <option value="DiMuon">Đi Muộn (0.8 công)</option>
                  <option value="TangCa">Tăng Ca (1.5 công)</option>
                </select>

                <button
                  type="submit"
                  className="py-1.5 px-3 bg-brand-500 hover:bg-brand-600 text-white font-black rounded-xl text-xs flex items-center gap-1"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Ghi Nhận Chấm Công</span>
                </button>
              </form>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-600">
                <thead className="bg-orange-50/60 text-slate-700 font-black uppercase tracking-wider">
                  <tr>
                    <th className="py-3 px-4 rounded-l-2xl">Mã Chấm Công</th>
                    <th className="py-3 px-4">Nhân Viên</th>
                    <th className="py-3 px-4">Ngày Làm Việc</th>
                    <th className="py-3 px-4">Giờ Vào - Giờ Ra</th>
                    <th className="py-3 px-4">Số Công</th>
                    <th className="py-3 px-4 rounded-r-2xl">Tình Trạng</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {timesheetsList.slice(0, 10).map((t) => {
                    const st = staffsList.find(s => s.MaNhanVien === t.MaNhanVien);
                    return (
                      <tr key={t.MaChamCong} className="hover:bg-orange-50/30">
                        <td className="py-3 px-4 font-black text-slate-900">#{t.MaChamCong}</td>
                        <td className="py-3 px-4 font-bold text-slate-800">
                          {st ? st.HoVaTen : `Nhân viên #${t.MaNhanVien}`}
                        </td>
                        <td className="py-3 px-4 font-medium">{formatDate(t.NgayLamViec)}</td>
                        <td className="py-3 px-4 font-bold">{t.GioVao} - {t.GioRa}</td>
                        <td className="py-3 px-4 font-black text-brand-600">{t.SoCong} công</td>
                        <td className="py-3 px-4">
                          <span className="px-2.5 py-0.8 rounded-full bg-emerald-50 text-emerald-700 font-bold border border-emerald-200">
                            {t.TinhTrang}
                          </span>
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
      {/* 8. QUẢN LÝ GIAO HÀNG (Xem danh sách giao hàng, Theo dõi đơn hàng)      */}
      {/* ===================================================================== */}
      {activeAdminTab === 'delivery' && (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-black text-slate-900 text-base flex items-center gap-2">
                  <Truck className="w-5 h-5 text-brand-600" />
                  Danh Sách Giao Hàng & Điều Phối Vận Đơn (Bảng GiaoHang)
                </h3>
                <p className="text-xs text-slate-400">Theo dõi thời gian thực tiến trình giao nhận và tài xế shipper</p>
              </div>

              <div className="relative">
                <input
                  type="text"
                  value={deliverySearch}
                  onChange={(e) => setDeliverySearch(e.target.value)}
                  placeholder="Tìm mã vận đơn, tài xế, mã đơn..."
                  className="pl-8 pr-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-brand-500 w-full sm:w-64 font-medium"
                />
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            {/* Modal Cập nhật điều phối giao hàng */}
            {editingDelivery && (
              <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center z-50 p-4">
                <div className="bg-white rounded-3xl p-6 sm:p-7 max-w-md w-full shadow-2xl border border-slate-200 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-black text-slate-900 text-base">Điều Phối Giao Hàng Đơn #{editingDelivery.MaDonHang}</h3>
                    <button onClick={() => setEditingDelivery(null)} className="p-1 rounded-xl hover:bg-slate-100 text-slate-400">
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                  <form onSubmit={handleSaveDelivery} className="space-y-3 text-xs font-bold text-slate-700">
                    <div>
                      <label className="block mb-1">Mã vận đơn</label>
                      <input
                        type="text"
                        required
                        value={editingDelivery.MaVanDon || ''}
                        onChange={(e) => setEditingDelivery({ ...editingDelivery, MaVanDon: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 font-mono text-xs"
                      />
                    </div>
                    <div>
                      <label className="block mb-1">Tên tài xế shipper</label>
                      <input
                        type="text"
                        required
                        value={editingDelivery.TenTaiXe || ''}
                        onChange={(e) => setEditingDelivery({ ...editingDelivery, TenTaiXe: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 font-medium text-xs"
                      />
                    </div>
                    <div>
                      <label className="block mb-1">Số điện thoại tài xế</label>
                      <input
                        type="tel"
                        value={editingDelivery.SoDienThoaiTaiXe || ''}
                        onChange={(e) => setEditingDelivery({ ...editingDelivery, SoDienThoaiTaiXe: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 font-medium text-xs"
                      />
                    </div>
                    <div>
                      <label className="block mb-1">Trạng thái giao nhận</label>
                      <select
                        value={editingDelivery.TrangThaiGiaoHang || 'DangChuanBi'}
                        onChange={(e) => setEditingDelivery({ ...editingDelivery, TrangThaiGiaoHang: e.target.value })}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 font-bold text-xs bg-white"
                      >
                        <option value="DangChuanBi">DangChuanBi (Đang chuẩn bị)</option>
                        <option value="DangGiao">DangGiao (Shipper đang giao hàng)</option>
                        <option value="DaGiao">DaGiao (Giao hàng thành công)</option>
                        <option value="ThatBai">ThatBai (Giao thất bại)</option>
                      </select>
                    </div>
                    <div className="flex gap-2 pt-2">
                      <button
                        type="submit"
                        className="flex-1 py-2 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-black text-xs"
                      >
                        Lưu Thông Tin
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingDelivery(null)}
                        className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-bold text-xs"
                      >
                        Hủy
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-600">
                <thead className="bg-orange-50/60 text-slate-700 font-black uppercase tracking-wider">
                  <tr>
                    <th className="py-3 px-4 rounded-l-2xl">Mã Đơn</th>
                    <th className="py-3 px-4">Mã Vận Đơn</th>
                    <th className="py-3 px-4">Khách Hàng & Địa Chỉ Nhận</th>
                    <th className="py-3 px-4">Tài Xế Shipper</th>
                    <th className="py-3 px-4">Trạng Thái Giao Hàng</th>
                    <th className="py-3 px-4 rounded-r-2xl text-right">Điều Phối</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {orders
                    .filter(o =>
                      o.MaDonHang.toString().includes(deliverySearch) ||
                      (o.MaVanDon && o.MaVanDon.toLowerCase().includes(deliverySearch.toLowerCase())) ||
                      (o.TenTaiXe && o.TenTaiXe.toLowerCase().includes(deliverySearch.toLowerCase()))
                    )
                    .map((o) => (
                      <tr key={o.MaDonHang} className="hover:bg-orange-50/30">
                        <td className="py-3.5 px-4 font-black text-slate-900">#{o.MaDonHang}</td>
                        <td className="py-3.5 px-4 font-mono font-bold text-brand-600">
                          {o.MaVanDon || `FNB_SHIP_${o.MaDonHang}`}
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="font-black text-slate-800">{o.HoVaTen} ({o.SoDienThoai})</div>
                          <div className="text-[11px] text-slate-400 line-clamp-1">{o.DiaChiGiao}</div>
                        </td>
                        <td className="py-3.5 px-4 font-bold text-slate-700">
                          {o.TenTaiXe || 'Lalamove / Grab Delivery'}
                        </td>
                        <td className="py-3.5 px-4">
                          <span className={`px-2.5 py-0.8 rounded-full font-black text-[11px] border ${
                            o.TrangThaiDonHang === 'HoanThanh'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : o.TrangThaiDonHang === 'DangGiao'
                              ? 'bg-blue-50 text-blue-700 border-blue-200'
                              : 'bg-amber-50 text-amber-700 border-amber-200'
                          }`}>
                            {o.TrangThaiDonHang === 'HoanThanh' ? 'Đã giao thành công' : o.TrangThaiDonHang === 'DangGiao' ? 'Đang giao' : 'Đang chuẩn bị'}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <button
                            onClick={() => setEditingDelivery({
                              MaDonHang: o.MaDonHang,
                              MaVanDon: o.MaVanDon || `FNB_SHIP_${o.MaDonHang}`,
                              TenTaiXe: o.TenTaiXe || 'Lalamove Express',
                              SoDienThoaiTaiXe: o.SoDienThoaiTaiXe || '0905123456',
                              TrangThaiGiaoHang: o.TrangThaiDonHang === 'HoanThanh' ? 'DaGiao' : 'DangGiao'
                            })}
                            className="px-3 py-1.5 rounded-xl bg-orange-50 hover:bg-orange-100 text-brand-700 font-black border border-orange-200/60 cursor-pointer"
                          >
                            Cập Nhật
                          </button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* 9. QUẢN LÝ ĐƠN ĐẶT HÀNG (Xem danh sách, kiểm tra, phê duyệt)           */}
      {/* ===================================================================== */}
      {activeAdminTab === 'orders' && (
        <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h3 className="font-black text-slate-900 text-base">
              Quản Lý Toàn Bộ Đơn Đặt Hàng ({orders.length} đơn)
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
                  <th className="py-3 px-4 rounded-r-2xl">Phê duyệt trạng thái</th>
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

    </div>
  );
}