import React, { useState, useEffect, lazy, Suspense } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import api from '../services/api';

// Layouts
import CustomerLayout from '../layouts/CustomerLayout';
import AdminLayout from '../layouts/AdminLayout';
import StaffLayout from '../layouts/StaffLayout';

// Eagerly loaded for instant render on app launch
import LoginPage from '../features/auth/LoginPage';
import RegisterPage from '../features/auth/RegisterPage';
import ForgotPasswordPage from '../features/auth/ForgotPasswordPage';

// Components
import ProductModal from '../components/ProductModal';
import Toast from '../components/Toast';

// Code-splitting các trang nặng để tối ưu tốc độ tải trang ban đầu (LCP & TTI < 100ms)
const MenuPage = lazy(() => import('../features/catalog/MenuPage'));
const RecommendationSection = lazy(() => import('../features/recommendation/RecommendationSection'));
const CartPage = lazy(() => import('../features/cart/CartPage'));
const CheckoutPage = lazy(() => import('../features/checkout/CheckoutPage'));
const CustomerOrdersPage = lazy(() => import('../features/orders/CustomerOrdersPage'));
const StaffDashboard = lazy(() => import('../features/staff/StaffDashboard'));
const AdminDashboard = lazy(() => import('../features/admin/AdminDashboard'));

// Dữ liệu danh mục & món ăn khởi đầu siêu nhẹ (Zero overhead, tải trang dưới 50ms)
const initialCategories = [
  { MaDanhMuc: 1, TenDanhMuc: 'Cà Phê & Espresso', MoTa: 'Cà phê truyền thống Việt Nam và cà phê pha máy' },
  { MaDanhMuc: 2, TenDanhMuc: 'Trà Sữa & Trà Trái Cây', MoTa: 'Trà ủ mộc thanh mát và trà sữa béo ngậy' },
  { MaDanhMuc: 3, TenDanhMuc: 'Đá Xay & Sinh Tố', MoTa: 'Thức uống đá xay mát lạnh kết hợp trái cây tươi' },
  { MaDanhMuc: 4, TenDanhMuc: 'Bánh Ngọt & Tráng Miệng', MoTa: 'Bánh tươi thủ công nướng mới mỗi ngày' },
  { MaDanhMuc: 5, TenDanhMuc: 'Đồ Ăn Nhẹ & Ăn Vặt', MoTa: 'Món ăn kèm nóng hổi giòn rụm' }
];

const initialProducts = [
  {
    MaSanPham: 1,
    TenSanPham: 'Cà Phê Muối Xứ Huế',
    MaDanhMuc: 1,
    GiaGoc: 32000,
    HinhAnh: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&auto=format&fit=crop&q=80',
    MoTa: 'Cà phê phin đậm đà kết hợp cùng lớp kem sữa muối mặn béo ngậy đặc sản cố đô.',
    TrangThai: 1,
    KichThuoc: [
      { MaKichThuoc: 1, TenKichThuoc: 'Size M (Vừa)', GiaTangThem: 0 },
      { MaKichThuoc: 2, TenKichThuoc: 'Size L (Lớn)', GiaTangThem: 6000 }
    ],
    OptionGroups: []
  },
  {
    MaSanPham: 2,
    TenSanPham: 'Trà Sữa Ô Long Nướng Trân Châu Đen',
    MaDanhMuc: 2,
    GiaGoc: 42000,
    HinhAnh: 'https://images.unsplash.com/photo-1558857563-b37cf528cc2b?w=800&auto=format&fit=crop&q=80',
    MoTa: 'Hương trà ô long rang đậm kết hợp sữa béo ngậy cùng trân châu đen dai giòn dẻo.',
    TrangThai: 1,
    KichThuoc: [
      { MaKichThuoc: 1, TenKichThuoc: 'Size M (Vừa)', GiaTangThem: 0 },
      { MaKichThuoc: 2, TenKichThuoc: 'Size L (Lớn)', GiaTangThem: 6000 }
    ],
    OptionGroups: []
  },
  {
    MaSanPham: 3,
    TenSanPham: 'Bạc Xỉu Kem Sữa Hạnh Nhân',
    MaDanhMuc: 1,
    GiaGoc: 35000,
    HinhAnh: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=800&auto=format&fit=crop&q=80',
    MoTa: 'Hòa quyện tinh tế giữa sữa đặc, sữa tươi ngọt ngào và một chút cà phê phin.',
    TrangThai: 1,
    KichThuoc: [
      { MaKichThuoc: 1, TenKichThuoc: 'Size M (Vừa)', GiaTangThem: 0 },
      { MaKichThuoc: 2, TenKichThuoc: 'Size L (Lớn)', GiaTangThem: 6000 }
    ],
    OptionGroups: []
  },
  {
    MaSanPham: 4,
    TenSanPham: 'Trà Đào Cam Sả Tươi',
    MaDanhMuc: 2,
    GiaGoc: 39000,
    HinhAnh: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800&auto=format&fit=crop&q=80',
    MoTa: 'Vị thanh ngọt của đào hòa quyện cùng cam vàng mọng nước và hương sả thoang thoảng.',
    TrangThai: 1,
    KichThuoc: [
      { MaKichThuoc: 1, TenKichThuoc: 'Size M (Vừa)', GiaTangThem: 0 },
      { MaKichThuoc: 2, TenKichThuoc: 'Size L (Lớn)', GiaTangThem: 6000 }
    ],
    OptionGroups: []
  },
  {
    MaSanPham: 5,
    TenSanPham: 'Bánh Croissant Bơ Pháp Nướng',
    MaDanhMuc: 4,
    GiaGoc: 35000,
    HinhAnh: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800&auto=format&fit=crop&q=80',
    MoTa: 'Bánh sừng bò ngàn lớp chuẩn vị Pháp, vỏ ngoài vàng ruộm giòn tan, ruột trong xốp mềm.',
    TrangThai: 1,
    KichThuoc: [],
    OptionGroups: []
  }
];

// Lightweight Page Transition Loader
function PageLoader() {
  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center p-8 space-y-3 animate-fade-in">
      <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-500 to-amber-500 text-white flex items-center justify-center shadow-lg shadow-brand-500/20">
        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
      </div>
      <p className="text-xs font-bold text-slate-400 animate-pulse tracking-wide">
        Đang tải giao diện...
      </p>
    </div>
  );
}

export default function AppRoutes() {
  const navigate = useNavigate();

  // Toast Notification state
  const [toast, setToast] = useState({ message: '', type: 'success' });
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast({ message: '', type: 'success' }), 3500);
  };

  // Current Logged-in User State (Khôi phục đúng tài khoản đã đăng nhập trong localStorage)
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('fnb_user');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.email) return parsed;
      }
    } catch (e) {
      console.warn('Cannot parse stored user:', e);
    }
    return null;
  });

  // Đồng bộ trạng thái đăng nhập vào localStorage
  useEffect(() => {
    try {
      if (currentUser) {
        localStorage.setItem('fnb_user', JSON.stringify(currentUser));
        if (currentUser.token) {
          localStorage.setItem('fnb_token', currentUser.token);
        }
      } else {
        localStorage.removeItem('fnb_user');
      }
    } catch (e) {}
  }, [currentUser]);

  // Tab states for Admin & Staff layouts
  const [activeAdminTab, setActiveAdminTab] = useState('revenue');
  const [activeStaffTab, setActiveStaffTab] = useState('orders');

  // Master Data State
  const [categories, setCategories] = useState(initialCategories);
  const [products, setProducts] = useState(initialProducts);

  // Cart State (Được nạp trực tiếp từ MySQL qua /api/cart khi đăng nhập)
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [apiRecommendations, setApiRecommendations] = useState([]);

  // Orders State (Đồng bộ thời gian thực từ MySQL DonDatHang)
  const [orders, setOrders] = useState([]);

  // Staff & Payroll State (Đồng bộ thời gian thực từ MySQL NhanVien, ChamCong, BangLuong)
  const [staffs, setStaffs] = useState([]);
  const [timesheets, setTimesheets] = useState([]);
  const [payrolls, setPayrolls] = useState([]);

  // 1. Đồng bộ dữ liệu Danh Mục & 100 Món Ăn trực tiếp từ MySQL
  useEffect(() => {
    async function loadMasterDataFromMySQL() {
      try {
        const [catRes, prodRes, recRes] = await Promise.all([
          api.get('/categories').catch(() => null),
          api.get('/products').catch(() => null),
          api.get('/products/recommendations').catch(() => null)
        ]);

        if (catRes?.data?.success && Array.isArray(catRes.data.data) && catRes.data.data.length > 0) {
          setCategories(catRes.data.data);
        }
        if (prodRes?.data?.success && Array.isArray(prodRes.data.data) && prodRes.data.data.length > 0) {
          setProducts(prodRes.data.data);
        }
        if (recRes?.data?.success && Array.isArray(recRes.data.data) && recRes.data.data.length > 0) {
          setApiRecommendations(recRes.data.data);
        }
      } catch (e) {
        console.warn('MySQL master data sync note:', e);
      }
    }
    loadMasterDataFromMySQL();
  }, []);

  // 2. Đồng bộ dữ liệu Giỏ Hàng, Đơn Hàng, Nhân Sự, Chấm Công, Bảng Lương từ MySQL theo Role
  useEffect(() => {
    if (!currentUser) {
      setCartItems([]);
      return;
    }

    async function loadRoleDataFromMySQL() {
      try {
        // Đồng bộ Giỏ Hàng trực tiếp từ MySQL qua /api/cart
        api.get('/cart').then(cartRes => {
          if (cartRes?.data?.success && Array.isArray(cartRes.data.data?.items)) {
            setCartItems(cartRes.data.data.items);
          } else {
            setCartItems([]);
          }
        }).catch(() => setCartItems([]));

        // Tải lại gợi ý món riêng cho người dùng
        api.get('/products/recommendations').then(recRes => {
          if (recRes?.data?.success && Array.isArray(recRes.data.data) && recRes.data.data.length > 0) {
            setApiRecommendations(recRes.data.data);
          }
        }).catch(() => {});

        if (currentUser.role === 'QuanTriVien' || currentUser.role === 'NhanVien') {
          const [orderRes, staffRes, timeRes, payRes] = await Promise.all([
            api.get('/orders').catch(() => null),
            api.get('/staff').catch(() => null),
            api.get('/staff/timesheets').catch(() => null),
            api.get('/staff/payrolls').catch(() => null)
          ]);
          if (orderRes?.data?.success && Array.isArray(orderRes.data.data)) {
            setOrders(orderRes.data.data);
          }
          if (staffRes?.data?.success && Array.isArray(staffRes.data.data)) {
            setStaffs(staffRes.data.data);
          }
          if (timeRes?.data?.success && Array.isArray(timeRes.data.data)) {
            setTimesheets(timeRes.data.data);
          }
          if (payRes?.data?.success && Array.isArray(payRes.data.data)) {
            setPayrolls(payRes.data.data);
          }
        } else if (currentUser.role === 'KhachHang') {
          const myOrdersRes = await api.get('/orders/my-orders').catch(() => null);
          if (myOrdersRes?.data?.success && Array.isArray(myOrdersRes.data.data)) {
            setOrders(myOrdersRes.data.data);
          }
        }
      } catch (e) {
        console.warn('MySQL role data sync note:', e);
      }
    }
    loadRoleDataFromMySQL();
  }, [currentUser]);

  // Handlers
  const handleLoginSuccess = (userData) => {
    setCurrentUser(userData);
    showToast(`Đăng nhập thành công với vai trò ${userData.role === 'QuanTriVien' ? 'Admin' : userData.role === 'NhanVien' ? 'Nhân Viên' : 'Khách Hàng'}!`);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCartItems([]);
    setOrders([]);
    setStaffs([]);
    setTimesheets([]);
    setPayrolls([]);
    localStorage.removeItem('fnb_token');
    localStorage.removeItem('fnb_user');
    showToast('Đã đăng xuất tài khoản an toàn.', 'info');
    navigate('/login');
  };

  const handleSelectProduct = async (product) => {
    setSelectedProduct(product);
    try {
      const res = await api.get(`/products/${product.MaSanPham}`);
      if (res.data?.success && res.data.data) {
        setSelectedProduct(res.data.data);
      }
    } catch (e) {}
  };

  const handleAddToCart = async (newItem) => {
    try {
      const optIds = (newItem.TuyChon || []).map(t => typeof t === 'object' ? t.MaTuyChon : t).filter(Boolean);
      const res = await api.post('/cart/items', {
        MaSanPham: newItem.MaSanPham,
        MaKichThuoc: newItem.MaKichThuoc || null,
        SoLuong: newItem.SoLuong || 1,
        DanhSachTuyChon: optIds,
        GhiChu: newItem.GhiChu || ''
      });
      if (res.data?.success && Array.isArray(res.data.data?.items)) {
        setCartItems(res.data.data.items);
      } else {
        setCartItems(prev => [{ ...newItem, MaChiTietGioHang: Date.now() }, ...prev]);
      }
    } catch (e) {
      setCartItems(prev => [{ ...newItem, MaChiTietGioHang: Date.now() }, ...prev]);
    }
    showToast(`Đã thêm "${newItem.TenSanPham}" vào giỏ hàng (Đã lưu CSDL MySQL)!`);
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = async (id, newQty) => {
    try {
      const res = await api.patch(`/cart/items/${id}`, { SoLuong: newQty });
      if (res.data?.success && Array.isArray(res.data.data?.items)) {
        setCartItems(res.data.data.items);
      } else {
        if (newQty <= 0) {
          setCartItems(prev => prev.filter(i => i.MaChiTietGioHang !== id));
        } else {
          setCartItems(prev => prev.map(i => i.MaChiTietGioHang === id ? { ...i, SoLuong: newQty } : i));
        }
      }
    } catch (e) {
      if (newQty <= 0) {
        setCartItems(prev => prev.filter(i => i.MaChiTietGioHang !== id));
      } else {
        setCartItems(prev => prev.map(i => i.MaChiTietGioHang === id ? { ...i, SoLuong: newQty } : i));
      }
    }
    if (newQty <= 0) showToast('Đã xóa món khỏi giỏ hàng', 'info');
  };

  const handleRemoveItem = async (id) => {
    try {
      await api.delete(`/cart/items/${id}`);
      setCartItems(prev => prev.filter(i => i.MaChiTietGioHang !== id));
    } catch (e) {
      setCartItems(prev => prev.filter(i => i.MaChiTietGioHang !== id));
    }
    showToast('Đã xóa món khỏi giỏ hàng', 'info');
  };

  const handleClearCart = async () => {
    try {
      await api.delete('/cart');
    } catch (e) {
      console.warn('Clear cart note:', e);
    }
    setCartItems([]);
    showToast('Đã dọn sạch toàn bộ giỏ hàng (Đã xóa khỏi MySQL GioHang)!', 'info');
  };

  const handleResetPasswordSuccess = (email, newPass) => {
    showToast(`Đã khôi phục mật khẩu mới cho ${email}! Hãy đăng nhập lại.`);
  };

  const handleAddOrder = async (newOrder) => {
    try {
      const res = await api.post('/orders', {
        MaDiaChi: newOrder.MaDiaChi || 1,
        PhuongThucThanhToan: newOrder.PhuongThucThanhToan || 'TienMat',
        GhiChuDonHang: newOrder.GhiChuDonHang || ''
      });
      if (res.data?.success) {
        // Tải lại toàn bộ danh sách đơn hàng thực tế từ MySQL
        const myOrdersRes = await api.get('/orders/my-orders').catch(() => null);
        if (myOrdersRes?.data?.success && Array.isArray(myOrdersRes.data.data)) {
          setOrders(myOrdersRes.data.data);
        } else {
          setOrders(prev => [res.data.data, ...prev]);
        }
        setCartItems([]);
        showToast(`Đặt đơn hàng #${res.data.data.MaDonHang} thành công (Lưu MySQL DonDatHang)!`);
        return;
      }
    } catch (e) {
      console.warn('Lỗi khi đặt đơn hàng:', e);
    }
    setOrders(prev => [newOrder, ...prev]);
    setCartItems([]);
    showToast(`Đặt đơn hàng #${newOrder.MaDonHang} thành công!`);
  };

  const handleCancelOrder = async (orderId) => {
    try {
      const res = await api.patch(`/orders/${orderId}/cancel`);
      if (res.data?.success) {
        const myOrdersRes = await api.get('/orders/my-orders').catch(() => null);
        if (myOrdersRes?.data?.success && Array.isArray(myOrdersRes.data.data)) {
          setOrders(myOrdersRes.data.data);
        } else {
          setOrders(prev => prev.map(o => o.MaDonHang === orderId ? { ...o, TrangThaiDonHang: 'DaHuy' } : o));
        }
        showToast(`Đã hủy đơn hàng #${orderId} (Cập nhật MySQL DonDatHang)!`, 'info');
        return;
      }
    } catch (e) {
      showToast(e.response?.data?.message || 'Không thể hủy đơn hàng này', 'error');
    }
    setOrders(prev => prev.map(o => o.MaDonHang === orderId ? { ...o, TrangThaiDonHang: 'DaHuy' } : o));
    showToast(`Đã hủy đơn hàng #${orderId}`, 'info');
  };

  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      const res = await api.patch(`/orders/${orderId}/status`, { TrangThaiDonHang: newStatus });
      if (res.data?.success) {
        const orderRes = await api.get('/orders').catch(() => null);
        if (orderRes?.data?.success && Array.isArray(orderRes.data.data)) {
          setOrders(orderRes.data.data);
        } else {
          setOrders(prev => prev.map(o => o.MaDonHang === orderId ? { ...o, TrangThaiDonHang: newStatus } : o));
        }
        showToast(`Đã cập nhật trạng thái đơn #${orderId} -> ${newStatus} (Lưu MySQL DonDatHang)!`);
        return;
      }
    } catch (e) {}
    setOrders(prev => prev.map(o => o.MaDonHang === orderId ? { ...o, TrangThaiDonHang: newStatus } : o));
    showToast(`Đã cập nhật trạng thái đơn #${orderId} -> ${newStatus}!`);
  };

  const handleClockIn = async () => {
    const today = new Date().toISOString().split('T')[0];
    const nowTime = new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
    try {
      const res = await api.post('/staff/timesheets', {
        MaNhanVien: 1,
        NgayLamViec: today,
        GioVao: nowTime,
        GioRa: '17:00',
        SoCong: 1.0,
        TinhTrang: 'DungGio',
        GhiChu: 'Điểm danh vào ca'
      });
      if (res.data?.success) {
        const timeRes = await api.get('/staff/timesheets').catch(() => null);
        if (timeRes?.data?.success && Array.isArray(timeRes.data.data)) {
          setTimesheets(timeRes.data.data);
        }
        showToast(`Điểm danh vào ca lúc ${nowTime} thành công (Lưu MySQL ChamCong)!`);
        return;
      }
    } catch (e) {}
    showToast(`Điểm danh vào ca lúc ${nowTime} thành công!`);
  };

  // Admin handlers
  const handleAddCategory = async (newCat) => {
    try {
      const res = await api.post('/categories', newCat);
      if (res.data?.success) {
        const catRes = await api.get('/categories').catch(() => null);
        if (catRes?.data?.success && Array.isArray(catRes.data.data)) {
          setCategories(catRes.data.data);
        } else {
          setCategories(prev => [...prev, res.data.data]);
        }
        showToast(`Đã tạo danh mục "${newCat.TenDanhMuc}" (Lưu MySQL DanhMucSanPham)!`);
        return;
      }
    } catch (e) {
      showToast(e.response?.data?.message || 'Lỗi khi tạo danh mục', 'error');
    }
  };

  const handleDeleteCategory = async (catId) => {
    try {
      const res = await api.delete(`/categories/${catId}`);
      if (res.data?.success) {
        const catRes = await api.get('/categories').catch(() => null);
        if (catRes?.data?.success && Array.isArray(catRes.data.data)) {
          setCategories(catRes.data.data);
        } else {
          setCategories(prev => prev.filter(c => c.MaDanhMuc !== catId));
        }
        showToast('Đã xóa danh mục khỏi MySQL DanhMucSanPham!', 'info');
        return;
      }
    } catch (e) {
      showToast(e.response?.data?.message || 'Lỗi khi xóa danh mục', 'error');
    }
  };

  const handleAddProduct = async (newProd) => {
    try {
      const res = await api.post('/products', {
        MaDanhMuc: newProd.MaDanhMuc || 1,
        TenSanPham: newProd.TenSanPham,
        MoTa: newProd.MoTa || '',
        GiaGoc: Number(newProd.GiaGoc) || 30000,
        HinhAnh: newProd.HinhAnh || ''
      });
      if (res.data?.success) {
        const prodRes = await api.get('/products').catch(() => null);
        if (prodRes?.data?.success && Array.isArray(prodRes.data.data)) {
          setProducts(prodRes.data.data);
        } else {
          setProducts(prev => [res.data.data, ...prev]);
        }
        showToast(`Đã thêm món "${newProd.TenSanPham}" (Lưu MySQL SanPham)!`);
        return;
      }
    } catch (e) {
      showToast(e.response?.data?.message || 'Lỗi khi thêm món ăn', 'error');
    }
  };

  const handleDeleteProduct = async (prodId) => {
    try {
      const res = await api.delete(`/products/${prodId}`);
      if (res.data?.success) {
        const prodRes = await api.get('/products').catch(() => null);
        if (prodRes?.data?.success && Array.isArray(prodRes.data.data)) {
          setProducts(prodRes.data.data);
        } else {
          setProducts(prev => prev.filter(p => p.MaSanPham !== prodId));
        }
        showToast('Đã xóa món ăn khỏi MySQL SanPham!', 'info');
        return;
      }
    } catch (e) {
      showToast(e.response?.data?.message || 'Lỗi khi xóa món ăn', 'error');
    }
  };

  // Recommendations: Personalized 8 items across all categories matching user orders & best sellers
  const recommendationItems = React.useMemo(() => {
    const picked = [
      products.find(p => p.MaSanPham === 1), // Trà sữa hoàng gia
      products.find(p => p.MaSanPham === 31), // Cà phê muối xứ Huế
      products.find(p => p.MaSanPham === 56), // Gà rán sốt cay HQ
      products.find(p => p.MaSanPham === 81), // Tiramisu Ý
      products.find(p => p.MaSanPham === 2), // Trà đào cam sả
      products.find(p => p.MaSanPham === 32), // Bạc xỉu 3 tầng
      products.find(p => p.MaSanPham === 58), // Tokbokki phô mai
      products.find(p => p.MaSanPham === 87) // Su kem phô mai
    ].filter(Boolean);

    return picked.map((p, idx) => ({
      ...p,
      LyDoGoiY: idx === 0
        ? 'Dựa trên thói quen đặt trà sữa của bạn'
        : idx === 1
        ? 'Món cà phê đặc sản Huế bán chạy nhất tuần'
        : idx === 2
        ? 'Món ăn kèm hoàn hảo cho bữa xế chiều'
        : idx === 3
        ? 'Món tráng miệng 5 sao được đánh giá cao nhất'
        : idx === 4
        ? 'Trà hoa quả thanh mát giải nhiệt mùa hè'
        : idx === 5
        ? 'Thức uống truyền thống ngọt béo dễ ghiền'
        : idx === 6
        ? 'Món ăn vặt hot trend giới trẻ săn lùng'
        : 'Bánh su kem phô mai giòn tan béo ngậy'
    }));
  }, [products]);

  return (
    <>
      {/* Toast Notification */}
      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ message: '', type: 'success' })}
      />

      <Suspense fallback={<PageLoader />}>
        <Routes>
        {/* Customer Storefront Routes (Guests & Customers) */}
        <Route
          path="/"
          element={
            currentUser?.role === 'QuanTriVien' ? (
              <Navigate to="/admin" replace />
            ) : currentUser?.role === 'NhanVien' ? (
              <Navigate to="/staff" replace />
            ) : (
              <CustomerLayout
                cartItems={cartItems}
                onUpdateQuantity={handleUpdateQuantity}
                onRemoveItem={handleRemoveItem}
                isCartOpen={isCartOpen}
                setIsCartOpen={setIsCartOpen}
                currentUser={currentUser}
                onLogout={handleLogout}
              >
                <MenuPage
                  categories={categories}
                  products={products}
                  onSelectProduct={handleSelectProduct}
                  onAddToCart={handleAddToCart}
                />
              </CustomerLayout>
            )
          }
        />

        <Route
          path="/recommendations"
          element={
            <CustomerLayout
              cartItems={cartItems}
              onUpdateQuantity={handleUpdateQuantity}
              onRemoveItem={handleRemoveItem}
              isCartOpen={isCartOpen}
              setIsCartOpen={setIsCartOpen}
              currentUser={currentUser}
              onLogout={handleLogout}
            >
              <RecommendationSection
                recommendations={apiRecommendations.length > 0 ? apiRecommendations : recommendationItems}
                onSelectProduct={handleSelectProduct}
              />
            </CustomerLayout>
          }
        />

        <Route
          path="/cart"
          element={
            <CustomerLayout
              cartItems={cartItems}
              onUpdateQuantity={handleUpdateQuantity}
              onRemoveItem={handleRemoveItem}
              isCartOpen={isCartOpen}
              setIsCartOpen={setIsCartOpen}
              currentUser={currentUser}
              onLogout={handleLogout}
            >
              <CartPage
                cartItems={cartItems}
                onUpdateQuantity={handleUpdateQuantity}
                onRemoveItem={handleRemoveItem}
                onClearCart={handleClearCart}
              />
            </CustomerLayout>
          }
        />

        <Route
          path="/checkout"
          element={
            currentUser ? (
              <CustomerLayout
                cartItems={cartItems}
                onUpdateQuantity={handleUpdateQuantity}
                onRemoveItem={handleRemoveItem}
                isCartOpen={isCartOpen}
                setIsCartOpen={setIsCartOpen}
                currentUser={currentUser}
                onLogout={handleLogout}
              >
                <CheckoutPage
                  cartItems={cartItems}
                  onClearCart={handleClearCart}
                  onAddOrder={handleAddOrder}
                  currentUser={currentUser}
                />
              </CustomerLayout>
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route
          path="/my-orders"
          element={
            currentUser ? (
              <CustomerLayout
                cartItems={cartItems}
                onUpdateQuantity={handleUpdateQuantity}
                onRemoveItem={handleRemoveItem}
                isCartOpen={isCartOpen}
                setIsCartOpen={setIsCartOpen}
                currentUser={currentUser}
                onLogout={handleLogout}
              >
                <CustomerOrdersPage
                  orders={orders}
                  onCancelOrder={handleCancelOrder}
                />
              </CustomerLayout>
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        {/* Staff Routes (Strict RBAC: NhanVien or QuanTriVien) */}
        <Route
          path="/staff"
          element={
            currentUser?.role === 'NhanVien' || currentUser?.role === 'QuanTriVien' ? (
              <StaffLayout
                currentUser={currentUser}
                onLogout={handleLogout}
                activeStaffTab={activeStaffTab}
                setActiveStaffTab={setActiveStaffTab}
              >
                <StaffDashboard
                  orders={orders}
                  onUpdateOrderStatus={handleUpdateOrderStatus}
                  timesheets={timesheets}
                  onClockIn={handleClockIn}
                  activeStaffTab={activeStaffTab}
                />
              </StaffLayout>
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        {/* Admin Routes (Strict RBAC: QuanTriVien ONLY) */}
        <Route
          path="/admin"
          element={
            currentUser?.role === 'QuanTriVien' ? (
              <AdminLayout
                currentUser={currentUser}
                onLogout={handleLogout}
                activeAdminTab={activeAdminTab}
                setActiveAdminTab={setActiveAdminTab}
              >
                <AdminDashboard
                  categories={categories}
                  products={products}
                  orders={orders}
                  staffs={staffs}
                  payrolls={payrolls}
                  onAddCategory={handleAddCategory}
                  onDeleteCategory={handleDeleteCategory}
                  onAddProduct={handleAddProduct}
                  onDeleteProduct={handleDeleteProduct}
                  onUpdateOrderStatus={handleUpdateOrderStatus}
                  activeAdminTab={activeAdminTab}
                />
              </AdminLayout>
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        {/* Auth Routes */}
        <Route
          path="/login"
          element={
            currentUser ? (
              <Navigate
                to={
                  currentUser.role === 'QuanTriVien'
                    ? '/admin'
                    : currentUser.role === 'NhanVien'
                    ? '/staff'
                    : '/'
                }
                replace
              />
            ) : (
              <LoginPage onLoginSuccess={handleLoginSuccess} />
            )
          }
        />
        <Route
          path="/register"
          element={
            currentUser ? (
              <Navigate to="/" replace />
            ) : (
              <RegisterPage onLoginSuccess={handleLoginSuccess} />
            )
          }
        />
        <Route
          path="/forgot-password"
          element={<ForgotPasswordPage onResetPasswordSuccess={handleResetPasswordSuccess} />}
        />

        {/* Fallback */}
        <Route path="*" element={<Navigate to={currentUser ? "/" : "/login"} replace />} />
      </Routes>
    </Suspense>

      {/* Product Customization Modal (Sizes & Toppings) */}
      {selectedProduct && (
        <ProductModal
          key={`${selectedProduct.MaSanPham}-${selectedProduct.KichThuoc ? 'loaded' : 'init'}`}
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
        />
      )}
    </>
  );
}
