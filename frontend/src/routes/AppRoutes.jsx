import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { initialMockState } from '../services/api';

// Layouts
import CustomerLayout from '../layouts/CustomerLayout';
import AdminLayout from '../layouts/AdminLayout';
import StaffLayout from '../layouts/StaffLayout';

// Features
import MenuPage from '../features/catalog/MenuPage';
import RecommendationSection from '../features/recommendation/RecommendationSection';
import CheckoutPage from '../features/checkout/CheckoutPage';
import CustomerOrdersPage from '../features/orders/CustomerOrdersPage';
import StaffDashboard from '../features/staff/StaffDashboard';
import AdminDashboard from '../features/admin/AdminDashboard';
import LoginPage from '../features/auth/LoginPage';
import RegisterPage from '../features/auth/RegisterPage';

// Components
import ProductModal from '../components/ProductModal';

export default function AppRoutes() {
  // Global State
  const [categories, setCategories] = useState(initialMockState.categories);
  const [products, setProducts] = useState(initialMockState.products);
  const [currentRole, setCurrentRole] = useState('KhachHang'); // KhachHang, NhanVien, QuanTriVien
  const [user, setUser] = useState({
    name: 'Nguyễn Văn Khách',
    email: 'khachhang@fnb.vn',
    role: 'KhachHang'
  });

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
      HinhAnh: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?w=500',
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
  const handleAddToCart = (newItem) => {
    setCartItems(prev => {
      // Check if identical item (same id, size, and options) exists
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
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (id, newQty) => {
    if (newQty <= 0) {
      setCartItems(prev => prev.filter(i => i.MaChiTietGioHang !== id));
    } else {
      setCartItems(prev => prev.map(i => i.MaChiTietGioHang === id ? { ...i, SoLuong: newQty } : i));
    }
  };

  const handleRemoveItem = (id) => {
    setCartItems(prev => prev.filter(i => i.MaChiTietGioHang !== id));
  };

  const handleAddOrder = (newOrder) => {
    setOrders(prev => [newOrder, ...prev]);
  };

  const handleCancelOrder = (orderId) => {
    setOrders(prev => prev.map(o => o.MaDonHang === orderId ? { ...o, TrangThaiDonHang: 'DaHuy' } : o));
  };

  const handleUpdateOrderStatus = (orderId, newStatus) => {
    setOrders(prev => prev.map(o => o.MaDonHang === orderId ? { ...o, TrangThaiDonHang: newStatus } : o));
  };

  const handleClockIn = () => {
    const today = new Date().toISOString().split('T')[0];
    const newRecord = {
      MaChamCong: timesheets.length + 1,
      MaNhanVien: 1,
      NgayLamViec: today,
      GioVao: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
      GioRa: 'Đang làm việc',
      SoCong: 1.0,
      TinhTrang: 'DungGio',
      GhiChu: 'Điểm danh trực tuyến hôm nay'
    };
    setTimesheets(prev => [newRecord, ...prev]);
  };

  // Admin handlers
  const handleAddCategory = (newCat) => setCategories(prev => [...prev, newCat]);
  const handleDeleteCategory = (catId) => setCategories(prev => prev.filter(c => c.MaDanhMuc !== catId));
  const handleAddProduct = (newProd) => setProducts(prev => [newProd, ...prev]);
  const handleDeleteProduct = (prodId) => setProducts(prev => prev.filter(p => p.MaSanPham !== prodId));

  // Recommendation items calculation
  const recommendationItems = products.slice(0, 4).map((p, idx) => ({
    ...p,
    LyDoGoiY: idx === 0
      ? 'Dựa trên sở thích trà sữa bạn đã đặt gần đây'
      : idx === 1
      ? 'Món cùng danh mục thanh mát được yêu thích'
      : 'Best-seller bán chạy nhất trong tuần'
  }));

  return (
    <>
      <Routes>
        {/* Customer Routes */}
        <Route
          path="/"
          element={
            <CustomerLayout
              cartItems={cartItems}
              onUpdateQuantity={handleUpdateQuantity}
              onRemoveItem={handleRemoveItem}
              isCartOpen={isCartOpen}
              setIsCartOpen={setIsCartOpen}
              currentRole={currentRole}
              onSwitchRole={setCurrentRole}
            >
              <MenuPage
                categories={categories}
                products={products}
                onSelectProduct={setSelectedProduct}
              />
            </CustomerLayout>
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
              currentRole={currentRole}
              onSwitchRole={setCurrentRole}
            >
              <RecommendationSection
                recommendations={recommendationItems}
                onSelectProduct={setSelectedProduct}
              />
            </CustomerLayout>
          }
        />

        <Route
          path="/checkout"
          element={
            <CustomerLayout
              cartItems={cartItems}
              onUpdateQuantity={handleUpdateQuantity}
              onRemoveItem={handleRemoveItem}
              isCartOpen={isCartOpen}
              setIsCartOpen={setIsCartOpen}
              currentRole={currentRole}
              onSwitchRole={setCurrentRole}
            >
              <CheckoutPage
                cartItems={cartItems}
                onClearCart={() => setCartItems([])}
                onAddOrder={handleAddOrder}
              />
            </CustomerLayout>
          }
        />

        <Route
          path="/my-orders"
          element={
            <CustomerLayout
              cartItems={cartItems}
              onUpdateQuantity={handleUpdateQuantity}
              onRemoveItem={handleRemoveItem}
              isCartOpen={isCartOpen}
              setIsCartOpen={setIsCartOpen}
              currentRole={currentRole}
              onSwitchRole={setCurrentRole}
            >
              <CustomerOrdersPage
                orders={orders}
                onCancelOrder={handleCancelOrder}
              />
            </CustomerLayout>
          }
        />

        {/* Staff Routes */}
        <Route
          path="/staff"
          element={
            <StaffLayout onSwitchRole={setCurrentRole}>
              <StaffDashboard
                orders={orders}
                onUpdateOrderStatus={handleUpdateOrderStatus}
                timesheets={timesheets}
                onClockIn={handleClockIn}
              />
            </StaffLayout>
          }
        />
        <Route path="/staff/*" element={<Navigate to="/staff" replace />} />

        {/* Admin Routes */}
        <Route
          path="/admin"
          element={
            <AdminLayout onSwitchRole={setCurrentRole}>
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
              />
            </AdminLayout>
          }
        />
        <Route path="/admin/*" element={<Navigate to="/admin" replace />} />

        {/* Auth Routes */}
        <Route
          path="/login"
          element={
            <LoginPage
              onLoginSuccess={({ email, role, name }) => {
                setUser({ email, role, name });
                setCurrentRole(role);
              }}
            />
          }
        />
        <Route
          path="/register"
          element={
            <RegisterPage
              onLoginSuccess={({ email, role, name }) => {
                setUser({ email, role, name });
                setCurrentRole(role);
              }}
            />
          }
        />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {/* Modal for Selecting Product Size & Toppings */}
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
