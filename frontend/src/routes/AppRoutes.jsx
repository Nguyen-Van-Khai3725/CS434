import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { initialMockState } from '../services/api';

// Layouts
import CustomerLayout from '../layouts/CustomerLayout';
import AdminLayout from '../layouts/AdminLayout';
import StaffLayout from '../layouts/StaffLayout';

// Features
import MenuPage from '../features/catalog/MenuPage';
import RecommendationSection from '../features/recommendation/RecommendationSection';
import CartPage from '../features/cart/CartPage';
import CheckoutPage from '../features/checkout/CheckoutPage';
import CustomerOrdersPage from '../features/orders/CustomerOrdersPage';
import StaffDashboard from '../features/staff/StaffDashboard';
import AdminDashboard from '../features/admin/AdminDashboard';
import LoginPage from '../features/auth/LoginPage';
import RegisterPage from '../features/auth/RegisterPage';
import ForgotPasswordPage from '../features/auth/ForgotPasswordPage';

// Components
import ProductModal from '../components/ProductModal';
import Toast from '../components/Toast';

export default function AppRoutes() {
  const navigate = useNavigate();

  // Toast Notification state
  const [toast, setToast] = useState({ message: '', type: 'success' });
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast({ message: '', type: 'success' }), 3500);
  };

  // Current Logged-in User State (Always starts as null on app launch to enforce Login page first)
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      localStorage.removeItem('fnb_user');
      sessionStorage.removeItem('fnb_user');
    } catch (e) {}
    return null;
  });

  // Clear legacy tokens on unauthenticated state
  useEffect(() => {
    if (!currentUser) {
      try {
        localStorage.removeItem('fnb_user');
        sessionStorage.removeItem('fnb_user');
      } catch (e) {}
    }
  }, [currentUser]);

  // Tab states for Admin & Staff layouts
  const [activeAdminTab, setActiveAdminTab] = useState('overview');
  const [activeStaffTab, setActiveStaffTab] = useState('orders');

  // Master Data State
  const [categories, setCategories] = useState(initialMockState.categories);
  const [products, setProducts] = useState(initialMockState.products);

  // Cart State
  const [cartItems, setCartItems] = useState([
    {
      MaChiTietGioHang: 1,
      MaSanPham: 1,
      TenSanPham: 'Trà Sữa Trân Châu Hoàng Gia',
      MaKichThuoc: 2,
      TenKichThuoc: 'Size Lớn (L)',
      GiaKichThuoc: 8000,
      DonGia: 43000,
      SoLuong: 2,
      GhiChu: 'Ít đường 50%',
      HinhAnh: 'https://images.unsplash.com/photo-1756132540944-ad87ca91f358?w=500',
      TuyChon: [{ MaTuyChon: 7, TenTuyChon: 'Trân châu hoàng kim', GiaTangThem: 7000 }]
    }
  ]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Orders State
  const [orders, setOrders] = useState([
    {
      MaDonHang: 1001,
      HoVaTen: 'Nguyễn Văn Khách',
      SoDienThoai: '0912345678',
      DiaChiGiao: 'Số 254 Nguyễn Văn Linh, Phường Thạc Gián, Thanh Khê, Đà Nẵng',
      TrangThaiDonHang: 'HoanThanh',
      TongTienMon: 86000,
      PhiGiaoHang: 15000,
      TongThanhToan: 101000,
      PhuongThucThanhToan: 'ChuyenKhoan',
      TrangThaiThanhToan: 'DaThanhToan',
      MaVanDon: 'FNB_SHIP_20261026_01',
      TenTaiXe: 'Nguyễn Văn Tài',
      NgayDat: '2026-10-26T14:30:00.000Z',
      ChiTiet: [
        { MaSanPham: 1, TenSanPham: 'Trà Sữa Trân Châu Hoàng Gia', TenKichThuoc: 'Size Lớn (L)', DonGia: 43000, SoLuong: 2, ThanhTien: 86000 }
      ]
    },
    {
      MaDonHang: 1002,
      HoVaTen: 'Nguyễn Văn Khách',
      SoDienThoai: '0912345678',
      DiaChiGiao: 'Số 254 Nguyễn Văn Linh, Phường Thạc Gián, Thanh Khê, Đà Nẵng',
      TrangThaiDonHang: 'DangGiao',
      TongTienMon: 64000,
      PhiGiaoHang: 15000,
      TongThanhToan: 79000,
      PhuongThucThanhToan: 'TienMat',
      TrangThaiThanhToan: 'ChuaThanhToan',
      MaVanDon: 'FNB_SHIP_20261028_02',
      TenTaiXe: 'Lê Hữu Phúc',
      NgayDat: '2026-10-28T09:15:00.000Z',
      ChiTiet: [
        { MaSanPham: 3, TenSanPham: 'Cà Phê Muối Xứ Huế', TenKichThuoc: 'Size Tiêu chuẩn', DonGia: 29000, SoLuong: 1, ThanhTien: 29000 },
        { MaSanPham: 1, TenSanPham: 'Trà Sữa Trân Châu Hoàng Gia', TenKichThuoc: 'Size Vừa (M)', DonGia: 35000, SoLuong: 1, ThanhTien: 35000 }
      ]
    }
  ]);

  // Staff & Payroll State
  const [staffs] = useState([
    { MaNhanVien: 1, HoVaTen: 'Trần Tiến Đạt', Email: 'staff@fnb.vn', ChucVu: 'Pha chế & Quản lý ca', LuongCoBan: 6500000 }
  ]);
  const [timesheets, setTimesheets] = useState([
    { MaChamCong: 1, MaNhanVien: 1, NgayLamViec: '2026-10-25', GioVao: '07:55', GioRa: '17:05', SoCong: 1.0, TinhTrang: 'DungGio', GhiChu: 'Hoàn thành ca tốt' },
    { MaChamCong: 2, MaNhanVien: 1, NgayLamViec: '2026-10-26', GioVao: '08:00', GioRa: '17:00', SoCong: 1.0, TinhTrang: 'DungGio', GhiChu: 'Trực quầy chính' }
  ]);
  const [payrolls] = useState([
    { MaBangLuong: 1, MaNhanVien: 1, Thang: 10, Nam: 2026, TongSoCong: 26.0, TongLuong: 6500000, TrangThaiChiTra: 'DaChiTra' }
  ]);

  // Handlers
  const handleLoginSuccess = (userData) => {
    setCurrentUser(userData);
    showToast(`Đăng nhập thành công với vai trò ${userData.role === 'QuanTriVien' ? 'Admin' : userData.role === 'NhanVien' ? 'Nhân Viên' : 'Khách Hàng'}!`);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('fnb_user');
    showToast('Đã đăng xuất tài khoản an toàn.', 'info');
    navigate('/login');
  };

  const handleAddToCart = (newItem) => {
    setCartItems(prev => {
      const existing = prev.find(
        i => i.MaSanPham === newItem.MaSanPham &&
             i.MaKichThuoc === newItem.MaKichThuoc &&
             JSON.stringify(i.TuyChon) === JSON.stringify(newItem.TuyChon)
      );
      if (existing) {
        return prev.map(i => i === existing ? { ...i, SoLuong: i.SoLuong + newItem.SoLuong } : i);
      }
      return [{ ...newItem, MaChiTietGioHang: Date.now() }, ...prev];
    });
    showToast(`Đã thêm "${newItem.TenSanPham}" vào giỏ hàng!`);
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (id, newQty) => {
    if (newQty <= 0) {
      setCartItems(prev => prev.filter(i => i.MaChiTietGioHang !== id));
      showToast('Đã xóa món khỏi giỏ hàng', 'info');
    } else {
      setCartItems(prev => prev.map(i => i.MaChiTietGioHang === id ? { ...i, SoLuong: newQty } : i));
    }
  };

  const handleRemoveItem = (id) => {
    setCartItems(prev => prev.filter(i => i.MaChiTietGioHang !== id));
    showToast('Đã xóa món khỏi giỏ hàng', 'info');
  };

  const handleClearCart = () => {
    setCartItems([]);
    showToast('Đã dọn sạch toàn bộ giỏ hàng!', 'info');
  };

  const handleResetPasswordSuccess = (email, newPass) => {
    showToast(`Đã khôi phục mật khẩu mới cho ${email}! Hãy đăng nhập lại.`);
  };

  const handleAddOrder = (newOrder) => {
    setOrders(prev => [newOrder, ...prev]);
    showToast(`Đặt đơn hàng #${newOrder.MaDonHang} thành công!`);
  };

  const handleCancelOrder = (orderId) => {
    setOrders(prev => prev.map(o => o.MaDonHang === orderId ? { ...o, TrangThaiDonHang: 'DaHuy' } : o));
    showToast(`Đã hủy đơn hàng #${orderId}`, 'info');
  };

  const handleUpdateOrderStatus = (orderId, newStatus) => {
    setOrders(prev => prev.map(o => o.MaDonHang === orderId ? { ...o, TrangThaiDonHang: newStatus } : o));
    showToast(`Đã cập nhật trạng thái đơn #${orderId} -> ${newStatus}!`);
  };

  const handleClockIn = () => {
    const today = new Date().toISOString().split('T')[0];
    const nowTime = new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
    const existing = timesheets.find(t => t.NgayLamViec === today);

    if (existing && existing.GioRa === 'Đang trực quầy') {
      setTimesheets(prev =>
        prev.map(t =>
          t.NgayLamViec === today
            ? { ...t, GioRa: nowTime, GhiChu: 'Hoàn thành ca làm việc trọn vẹn' }
            : t
        )
      );
      showToast(`Điểm danh kết thúc ca lúc ${nowTime} thành công!`);
    } else {
      const newRecord = {
        MaChamCong: timesheets.length + 1,
        MaNhanVien: 1,
        NgayLamViec: today,
        GioVao: nowTime,
        GioRa: 'Đang trực quầy',
        SoCong: 1.0,
        TinhTrang: 'DungGio',
        GhiChu: 'Điểm danh vào ca làm việc trực tuyến'
      };
      setTimesheets(prev => [newRecord, ...prev]);
      showToast(`Điểm danh vào ca lúc ${nowTime} thành công!`);
    }
  };

  // Admin handlers
  const handleAddCategory = (newCat) => {
    setCategories(prev => [...prev, newCat]);
    showToast(`Đã tạo danh mục "${newCat.TenDanhMuc}"!`);
  };
  const handleDeleteCategory = (catId) => {
    setCategories(prev => prev.filter(c => c.MaDanhMuc !== catId));
    showToast('Đã xóa danh mục!', 'info');
  };
  const handleAddProduct = (newProd) => {
    setProducts(prev => [newProd, ...prev]);
    showToast(`Đã thêm món "${newProd.TenSanPham}" vào thực đơn!`);
  };
  const handleDeleteProduct = (prodId) => {
    setProducts(prev => prev.filter(p => p.MaSanPham !== prodId));
    showToast('Đã xóa món ăn!', 'info');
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

      <Routes>
        {/* Customer Storefront Routes (Requires login) */}
        <Route
          path="/"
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
                <MenuPage
                  categories={categories}
                  products={products}
                  onSelectProduct={setSelectedProduct}
                  onAddToCart={handleAddToCart}
                />
              </CustomerLayout>
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route
          path="/recommendations"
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
                <RecommendationSection
                  recommendations={recommendationItems}
                  onSelectProduct={setSelectedProduct}
                />
              </CustomerLayout>
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />

        <Route
          path="/cart"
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
                <CartPage
                  cartItems={cartItems}
                  onUpdateQuantity={handleUpdateQuantity}
                  onRemoveItem={handleRemoveItem}
                  onClearCart={handleClearCart}
                />
              </CustomerLayout>
            ) : (
              <Navigate to="/login" replace />
            )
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
                  onClearCart={() => setCartItems([])}
                  onAddOrder={handleAddOrder}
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

      {/* Product Customization Modal (Sizes & Toppings) */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
        />
      )}
    </>
  );
}
