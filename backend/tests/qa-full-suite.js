/**
 * BỘ KIỂM THỬ TỰ ĐỘNG CHẤT LƯỢNG HỆ THỐNG (QA AUTOMATED TEST SUITE)
 * Dự án: Website Kinh Doanh Đồ Ăn - Thức Uống Tích Hợp Gợi Ý Món Yêu Thích
 * Môn học: CS 403 C - Công nghệ phần mềm
 * Role Tester: Senior QA Engineer
 */

const BASE_URL = 'http://localhost:5000/api';
const { query, testConnection, pool } = require('../src/config/database');

const REQUIRED_TABLES = [
  'vaitro', 'nguoidung', 'diachigiaohang', 'nhanvien', 'chamcong',
  'bangluong', 'danhmucsanpham', 'sanpham', 'kichthuocsanpham', 'nhomtuychon',
  'tuychonchitiet', 'giohang', 'chitietgiohang', 'chitietgiohangtuychon',
  'dondathang', 'chitietdonhang', 'chitietdonhangtuychon', 'hoadonthanhtoan',
  'giaohang', 'danhgiasanpham', 'goiymonan'
];

let adminToken = '';
let staffToken = '';
let custToken = '';
let createdTestProductId = null;
let createdOrderId = null;

const results = {
  total: 0,
  passed: 0,
  failed: 0,
  details: []
};

function recordTest(suite, testName, isPass, detail = '') {
  results.total++;
  if (isPass) {
    results.passed++;
    results.details.push({ suite, testName, status: 'PASS', detail });
    console.log(`  ✅ [PASS] ${testName} ${detail ? '(' + detail + ')' : ''}`);
  } else {
    results.failed++;
    results.details.push({ suite, testName, status: 'FAIL', detail });
    console.error(`  ❌ [FAIL] ${testName} -> ${detail}`);
  }
}

async function runQATestSuite() {
  console.log('\n========================================================================');
  console.log('🔍 KHỞI CHẠY BỘ KIỂM THỬ TOÀN DIỆN DỰ ÁN F&B (QA TEST SUITE)');
  console.log('   Mục tiêu: CSDL MySQL 8.0 (3NF), Xác thực RBAC, Chức năng 3 Role');
  console.log('========================================================================\n');

  // ---------------------------------------------------------------------------
  // 1. CSDL & HỆ THỐNG KẾT NỐI (MySQL 8.0 3NF)
  // ---------------------------------------------------------------------------
  console.log('📦 [SUITE 1] KIỂM THỬ KẾT NỐI CƠ SỞ DỮ LIỆU MYSQL 8.0 & 21 BẢNG 3NF');
  try {
    const healthRes = await fetch(`${BASE_URL}/health`);
    const healthData = await healthRes.json();
    recordTest('CSDL', 'TC1.1 Healthcheck API Endpoint (/api/health)', healthRes.status === 200 && healthData.status === 'UP', `Status: ${healthData.status}`);
  } catch (e) {
    recordTest('CSDL', 'TC1.1 Healthcheck API Endpoint (/api/health)', false, e.message);
  }

  try {
    const dbOk = await testConnection();
    recordTest('CSDL', 'TC1.2 MySQL Server Connection (food_drink_fnb)', dbOk, 'Ping CSDL thành công');
  } catch (e) {
    recordTest('CSDL', 'TC1.2 MySQL Server Connection (food_drink_fnb)', false, e.message);
  }

  try {
    const tableRows = await query('SHOW TABLES');
    const existingTables = tableRows.map(r => Object.values(r)[0].toLowerCase());
    const missingTables = REQUIRED_TABLES.filter(t => !existingTables.includes(t));
    const all21Exist = missingTables.length === 0;
    recordTest(
      'CSDL',
      'TC1.3 Kiểm tra chuẩn 3NF: Đủ 21 bảng theo Mục 2.6.3 Báo cáo',
      all21Exist,
      all21Exist ? `Đủ 21/21 bảng` : `Thiếu: ${missingTables.join(', ')}`
    );
  } catch (e) {
    recordTest('CSDL', 'TC1.3 Kiểm tra chuẩn 3NF: Đủ 21 bảng', false, e.message);
  }

  try {
    const prodCount = await query('SELECT COUNT(*) AS total FROM SanPham');
    const totalProd = prodCount[0].total;
    recordTest('CSDL', 'TC1.4 Kiểm tra dữ liệu khởi tạo 100 món ăn', totalProd >= 100, `Số món hiện có: ${totalProd}`);
  } catch (e) {
    recordTest('CSDL', 'TC1.4 Kiểm tra dữ liệu khởi tạo 100 món ăn', false, e.message);
  }

  // ---------------------------------------------------------------------------
  // 2. PHÂN HỆ XÁC THỰC & BẢO MẬT (DieuKhienTruyCap)
  // ---------------------------------------------------------------------------
  console.log('\n🔐 [SUITE 2] KIỂM THỬ PHÂN QUYỀN TRUY CẬP & BẢO MẬT (DieuKhienTruyCap)');
  
  // TC2.1: Login Admin
  try {
    const res = await fetch(`${BASE_URL}/access/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ Email: 'admin@fnb.vn', MatKhau: 'Admin@123' })
    });
    const data = await res.json();
    adminToken = data.data ? data.data.token : '';
    const isPass = res.status === 200 && data.success && data.data.user.VaiTro === 'QuanTriVien';
    recordTest('AUTH', 'TC2.1 Đăng nhập Quản trị viên (admin@fnb.vn)', isPass, `Vai trò: ${data.data?.user?.VaiTro}`);
  } catch (e) {
    recordTest('AUTH', 'TC2.1 Đăng nhập Quản trị viên', false, e.message);
  }

  // TC2.2: Login Staff
  try {
    const res = await fetch(`${BASE_URL}/access/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ Email: 'staff@fnb.vn', MatKhau: 'Staff@123' })
    });
    const data = await res.json();
    staffToken = data.data ? data.data.token : '';
    const isPass = res.status === 200 && data.success && data.data.user.VaiTro === 'NhanVien';
    recordTest('AUTH', 'TC2.2 Đăng nhập Nhân viên (staff@fnb.vn)', isPass, `Vai trò: ${data.data?.user?.VaiTro}`);
  } catch (e) {
    recordTest('AUTH', 'TC2.2 Đăng nhập Nhân viên', false, e.message);
  }

  // TC2.3: Login Customer
  try {
    const res = await fetch(`${BASE_URL}/access/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ Email: 'khachhang@fnb.vn', MatKhau: 'Customer@123' })
    });
    const data = await res.json();
    custToken = data.data ? data.data.token : '';
    const isPass = res.status === 200 && data.success && data.data.user.VaiTro === 'KhachHang';
    recordTest('AUTH', 'TC2.3 Đăng nhập Khách hàng (khachhang@fnb.vn)', isPass, `Vai trò: ${data.data?.user?.VaiTro}`);
  } catch (e) {
    recordTest('AUTH', 'TC2.3 Đăng nhập Khách hàng', false, e.message);
  }

  // TC2.4: Negative Auth test
  try {
    const res = await fetch(`${BASE_URL}/access/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ Email: 'admin@fnb.vn', MatKhau: 'SaiMatKhau@999' })
    });
    recordTest('AUTH', 'TC2.4 Negative: Đăng nhập sai mật khẩu bị từ chối 401', res.status === 401 || res.status === 400, `Mã lỗi trả về: ${res.status}`);
  } catch (e) {
    recordTest('AUTH', 'TC2.4 Negative: Đăng nhập sai mật khẩu', false, e.message);
  }

  // TC2.5: Forgot Password Workflow (3 steps)
  try {
    // Step 1: Forgot password request
    const step1 = await fetch(`${BASE_URL}/access/forgot-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ Email: 'khachhang@fnb.vn' })
    });
    const s1Data = await step1.json();

    // Step 2: Verify OTP
    const step2 = await fetch(`${BASE_URL}/access/verify-otp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ Email: 'khachhang@fnb.vn', otp: '123456' })
    });
    const s2Data = await step2.json();

    // Step 3: Reset password
    const step3 = await fetch(`${BASE_URL}/access/reset-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ Email: 'khachhang@fnb.vn', otp: '123456', MatKhauMoi: 'Customer@123' })
    });
    const s3Data = await step3.json();

    const flowOk = step1.status === 200 && step2.status === 200 && step3.status === 200 && s3Data.success;
    recordTest('AUTH', 'TC2.5 Quy trình 3 bước Quên mật khẩu & xác thực OTP 123456', flowOk, 'Hoàn tất cập nhật mật khẩu');
  } catch (e) {
    recordTest('AUTH', 'TC2.5 Quy trình 3 bước Quên mật khẩu', false, e.message);
  }

  // ---------------------------------------------------------------------------
  // 3. ROLE KHÁCH HÀNG (Customer Experience)
  // ---------------------------------------------------------------------------
  console.log('\n🛒 [SUITE 3] KIỂM THỬ CHỨC NĂNG ROLE KHÁCH HÀNG (Customer Experience)');
  
  // TC3.1: Categories
  try {
    const res = await fetch(`${BASE_URL}/categories`);
    const data = await res.json();
    const isPass = res.status === 200 && data.success && Array.isArray(data.data) && data.data.length > 0;
    recordTest('KHACHHANG', 'TC3.1 Lấy danh sách danh mục thực đơn (/api/categories)', isPass, `${data.data?.length} danh mục`);
  } catch (e) {
    recordTest('KHACHHANG', 'TC3.1 Lấy danh sách danh mục', false, e.message);
  }

  // TC3.2: 100 Products
  try {
    const res = await fetch(`${BASE_URL}/products`);
    const data = await res.json();
    const isPass = res.status === 200 && data.success && Array.isArray(data.data) && data.data.length >= 100;
    recordTest('KHACHHANG', 'TC3.2 Khám phá thực đơn 100 món ăn & thức uống', isPass, `Tổng: ${data.data?.length} món`);
  } catch (e) {
    recordTest('KHACHHANG', 'TC3.2 Khám phá thực đơn 100 món', false, e.message);
  }

  // TC3.3: Search & filter
  try {
    const res = await fetch(`${BASE_URL}/products?search=Trà`);
    const data = await res.json();
    const isPass = res.status === 200 && data.success && data.data.length > 0;
    recordTest('KHACHHANG', 'TC3.3 Tìm kiếm món ăn theo từ khóa "Trà"', isPass, `Tìm thấy ${data.data?.length} món`);
  } catch (e) {
    recordTest('KHACHHANG', 'TC3.3 Tìm kiếm món ăn', false, e.message);
  }

  // TC3.4: Recommendation Engine (GoiYMonAn)
  try {
    const res = await fetch(`${BASE_URL}/products/recommendations`, {
      headers: { 'Authorization': `Bearer ${custToken}` }
    });
    const data = await res.json();
    const isPass = res.status === 200 && data.success && Array.isArray(data.data) && data.data.length > 0;
    const hasReasoning = data.data.every(p => p.LyDoGoiY);
    recordTest('KHACHHANG', 'TC3.4 Thuật toán AI gợi ý món yêu thích (Mục 2.2.18 Báo cáo)', isPass && hasReasoning, `${data.data?.length} món gợi ý kèm lý do cá nhân hóa`);
  } catch (e) {
    recordTest('KHACHHANG', 'TC3.4 Thuật toán AI gợi ý món yêu thích', false, e.message);
  }

  // TC3.5: Product Detail with Size and Topping
  try {
    const res = await fetch(`${BASE_URL}/products/1`);
    const data = await res.json();
    const isPass = res.status === 200 && data.success && data.data.MaSanPham === 1 && Array.isArray(data.data.KichThuoc);
    recordTest('KHACHHANG', 'TC3.5 Chi tiết món ăn kèm kích thước Size & Topping', isPass, `Món: "${data.data?.TenSanPham}", ${data.data?.KichThuoc?.length} kích thước`);
  } catch (e) {
    recordTest('KHACHHANG', 'TC3.5 Chi tiết món ăn', false, e.message);
  }

  // TC3.6: Cart operations
  try {
    const addRes = await fetch(`${BASE_URL}/cart/items`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${custToken}`
      },
      body: JSON.stringify({ MaSanPham: 1, SoLuong: 2, MaKichThuoc: 1, DanhSachTuyChon: [1] })
    });
    const addData = await addRes.json();

    const viewRes = await fetch(`${BASE_URL}/cart`, {
      headers: { 'Authorization': `Bearer ${custToken}` }
    });
    const viewData = await viewRes.json();

    const isPass = (addRes.status === 200 || addRes.status === 201) && viewRes.status === 200 && viewData.data.items.length > 0;
    recordTest('KHACHHANG', 'TC3.6 Thêm món vào giỏ hàng & kiểm tra giỏ hàng', isPass, `Số món trong giỏ: ${viewData.data?.items?.length}`);
  } catch (e) {
    recordTest('KHACHHANG', 'TC3.6 Giỏ hàng', false, e.message);
  }

  // TC3.7: Create Order
  try {
    const orderRes = await fetch(`${BASE_URL}/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${custToken}`
      },
      body: JSON.stringify({
        MaDiaChi: 1,
        PhuongThucThanhToan: 'TienMat',
        GhiChuDonHang: 'Giao nhanh giúp mình ít đường ít đá'
      })
    });
    const orderData = await orderRes.json();
    createdOrderId = orderData.data ? orderData.data.MaDonHang : null;
    const isPass = (orderRes.status === 200 || orderRes.status === 201) && orderData.success && createdOrderId;
    recordTest('KHACHHANG', 'TC3.7 Đặt đơn hàng mới (DieuKhienDonHang)', isPass, `Mã đơn hàng: #${createdOrderId}, Tổng thanh toán: ${orderData.data?.TongThanhToan?.toLocaleString('vi-VN')}đ`);
  } catch (e) {
    recordTest('KHACHHANG', 'TC3.7 Đặt đơn hàng mới', false, e.message);
  }

  // TC3.8: My Orders
  try {
    const myOrdersRes = await fetch(`${BASE_URL}/orders/my-orders`, {
      headers: { 'Authorization': `Bearer ${custToken}` }
    });
    const myOrdersData = await myOrdersRes.json();
    const isPass = myOrdersRes.status === 200 && myOrdersData.success && Array.isArray(myOrdersData.data);
    recordTest('KHACHHANG', 'TC3.8 Xem danh sách đơn hàng của tôi (/api/orders/my-orders)', isPass, `${myOrdersData.data?.length} đơn hàng`);
  } catch (e) {
    recordTest('KHACHHANG', 'TC3.8 Xem danh sách đơn hàng của tôi', false, e.message);
  }

  // ---------------------------------------------------------------------------
  // 4. ROLE NHÂN VIÊN (Staff Operations & Security Check)
  // ---------------------------------------------------------------------------
  console.log('\n👨‍🍳 [SUITE 4] KIỂM THỬ CHỨC NĂNG ROLE NHÂN VIÊN (Staff Operations)');

  // TC4.1: View all orders for processing
  try {
    const res = await fetch(`${BASE_URL}/orders`, {
      headers: { 'Authorization': `Bearer ${staffToken}` }
    });
    const data = await res.json();
    const isPass = res.status === 200 && data.success && Array.isArray(data.data);
    recordTest('NHANVIEN', 'TC4.1 Nhân viên tiếp nhận danh sách đơn hàng hệ thống', isPass, `${data.data?.length} đơn hàng cần xử lý`);
  } catch (e) {
    recordTest('NHANVIEN', 'TC4.1 Nhân viên tiếp nhận danh sách đơn hàng', false, e.message);
  }

  // TC4.2: Update Order Status
  if (createdOrderId) {
    try {
      const res = await fetch(`${BASE_URL}/orders/${createdOrderId}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${staffToken}`
        },
        body: JSON.stringify({ TrangThaiDonHang: 'DangCheBien' })
      });
      const data = await res.json();
      const isPass = res.status === 200 && data.success && data.data.TrangThaiDonHang === 'DangCheBien';
      recordTest('NHANVIEN', `TC4.2 Nhân viên cập nhật trạng thái đơn #${createdOrderId} sang 'DangCheBien'`, isPass, `Trạng thái mới: ${data.data?.TrangThaiDonHang}`);
    } catch (e) {
      recordTest('NHANVIEN', 'TC4.2 Cập nhật trạng thái đơn', false, e.message);
    }
  }

  // TC4.3: Staff Attendance (ChamCong)
  try {
    const today = new Date().toISOString().slice(0, 10);
    const res = await fetch(`${BASE_URL}/staff/timesheets`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${staffToken}`
      },
      body: JSON.stringify({
        MaNhanVien: 1,
        NgayLamViec: today,
        GioVao: '08:00',
        GioRa: '17:00',
        SoCong: 1.0,
        TinhTrang: 'DungGio',
        GhiChu: 'Vào ca đúng giờ - Pha chế ca sáng'
      })
    });
    const data = await res.json();
    const isPass = (res.status === 200 || res.status === 201) && data.success;
    recordTest('NHANVIEN', 'TC4.3 Điểm danh vào ca chấm công nhân sự (ChamCong)', isPass, `Ngày: ${today}, Công: 1.0`);
  } catch (e) {
    recordTest('NHANVIEN', 'TC4.3 Điểm danh chấm công', false, e.message);
  }

  // TC4.4: Staff View Timesheets
  try {
    const res = await fetch(`${BASE_URL}/staff/timesheets`, {
      headers: { 'Authorization': `Bearer ${staffToken}` }
    });
    const data = await res.json();
    const isPass = res.status === 200 && data.success && Array.isArray(data.data);
    recordTest('NHANVIEN', 'TC4.4 Nhân viên theo dõi lịch sử chấm công', isPass, `${data.data?.length} bản ghi chấm công`);
  } catch (e) {
    recordTest('NHANVIEN', 'TC4.4 Lịch sử chấm công', false, e.message);
  }

  // TC4.5: Negative RBAC: Staff cannot access Admin Staff Management
  try {
    const res = await fetch(`${BASE_URL}/staff`, {
      headers: { 'Authorization': `Bearer ${staffToken}` }
    });
    const isForbidden = res.status === 403;
    recordTest('NHANVIEN', 'TC4.5 Bảo mật RBAC: Nhân viên bị CHẶN khi cố truy cập quản lý nhân sự Admin (403)', isForbidden, `HTTP Status: ${res.status} Forbidden`);
  } catch (e) {
    recordTest('NHANVIEN', 'TC4.5 Bảo mật RBAC', false, e.message);
  }

  // ---------------------------------------------------------------------------
  // 5. ROLE QUẢN TRỊ VIÊN (Admin Management)
  // ---------------------------------------------------------------------------
  console.log('\n👑 [SUITE 5] KIỂM THỬ CHỨC NĂNG ROLE QUẢN TRỊ VIÊN (Admin Management)');

  // TC5.1: Dashboard KPI Overview
  try {
    const res = await fetch(`${BASE_URL}/dashboard/overview`, {
      headers: { 'Authorization': `Bearer ${adminToken}` }
    });
    const data = await res.json();
    const isPass = res.status === 200 && data.success && data.data.stats && Array.isArray(data.data.topProducts);
    recordTest('ADMIN', 'TC5.1 Thống kê báo cáo KPI doanh thu & đơn hàng (/api/dashboard/overview)', isPass, `Doanh thu: ${Number(data.data?.stats?.TongDoanhThu || 0).toLocaleString('vi-VN')}đ, Tổng đơn: ${data.data?.stats?.TongDonHang}`);
  } catch (e) {
    recordTest('ADMIN', 'TC5.1 Thống kê báo cáo KPI', false, e.message);
  }

  // TC5.2: Admin Create Product
  try {
    const res = await fetch(`${BASE_URL}/products`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${adminToken}`
      },
      body: JSON.stringify({
        MaDanhMuc: 1,
        TenSanPham: 'Trà Sữa Oolong Nướng Kem Trứng (Test QA)',
        MoTa: 'Món mới thử nghiệm kiểm thử tự động',
        GiaGoc: 35000,
        HinhAnh: 'https://images.unsplash.com/photo-1558857563-b37cfbbfb899'
      })
    });
    const data = await res.json();
    createdTestProductId = data.data ? data.data.MaSanPham : null;
    const isPass = (res.status === 200 || res.status === 201) && data.success && createdTestProductId;
    recordTest('ADMIN', 'TC5.2 Quản trị viên thêm món ăn mới vào Menu (DieuKhienSanPham)', isPass, `Tạo món thành công: MaSanPham = ${createdTestProductId}`);
  } catch (e) {
    recordTest('ADMIN', 'TC5.2 Quản trị viên thêm món mới', false, e.message);
  }

  // TC5.3: Admin Update Product
  if (createdTestProductId) {
    try {
      const res = await fetch(`${BASE_URL}/products/${createdTestProductId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${adminToken}`
        },
        body: JSON.stringify({
          MaDanhMuc: 1,
          TenSanPham: 'Trà Sữa Oolong Nướng Kem Trứng (Đã Cập Nhật Giá)',
          MoTa: 'Cập nhật giá ưu đãi ngày khai trương',
          GiaGoc: 39000,
          ConHang: 1
        })
      });
      const data = await res.json();
      const isPass = res.status === 200 && data.success;
      recordTest('ADMIN', `TC5.3 Quản trị viên chỉnh sửa thông tin món #${createdTestProductId}`, isPass, `Cập nhật giá mới: 39.000đ`);
    } catch (e) {
      recordTest('ADMIN', 'TC5.3 Quản trị viên chỉnh sửa thông tin món', false, e.message);
    }
  }

  // TC5.4: Admin Delete Test Product
  if (createdTestProductId) {
    try {
      const res = await fetch(`${BASE_URL}/products/${createdTestProductId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${adminToken}` }
      });
      const data = await res.json();
      const isPass = res.status === 200 && data.success;
      recordTest('ADMIN', `TC5.4 Quản trị viên xóa món thử nghiệm #${createdTestProductId}`, isPass, 'Dọn dẹp món test thành công');
    } catch (e) {
      recordTest('ADMIN', 'TC5.4 Quản trị viên xóa món thử nghiệm', false, e.message);
    }
  }

  // TC5.5: Admin View Staff List
  try {
    const res = await fetch(`${BASE_URL}/staff`, {
      headers: { 'Authorization': `Bearer ${adminToken}` }
    });
    const data = await res.json();
    const isPass = res.status === 200 && data.success && Array.isArray(data.data);
    recordTest('ADMIN', 'TC5.5 Quản lý danh sách nhân sự cửa hàng (/api/staff)', isPass, `${data.data?.length} nhân sự`);
  } catch (e) {
    recordTest('ADMIN', 'TC5.5 Quản lý danh sách nhân sự', false, e.message);
  }

  // TC5.6: Admin View Payrolls
  try {
    const res = await fetch(`${BASE_URL}/staff/payrolls`, {
      headers: { 'Authorization': `Bearer ${adminToken}` }
    });
    const data = await res.json();
    const isPass = res.status === 200 && data.success && Array.isArray(data.data);
    recordTest('ADMIN', 'TC5.6 Quản lý bảng lương nhân sự theo tháng (BangLuong)', isPass, `${data.data?.length} bảng lương`);
  } catch (e) {
    recordTest('ADMIN', 'TC5.6 Quản lý bảng lương', false, e.message);
  }

  // ---------------------------------------------------------------------------
  // TỔNG KẾT BÁO CÁO KIỂM THỬ QA
  // ---------------------------------------------------------------------------
  console.log('\n========================================================================');
  console.log('📊 TỔNG KẾT KẾT QUẢ KIỂM THỬ CHẤT LƯỢNG HỆ THỐNG (QA REPORT)');
  console.log('========================================================================');
  console.log(`- Tổng số test case thực thi: ${results.total}`);
  console.log(`- Số test case thành công (PASS): ${results.passed} (${((results.passed / results.total) * 100).toFixed(1)}%)`);
  console.log(`- Số test case thất bại (FAIL): ${results.failed}`);
  console.log('------------------------------------------------------------------------');
  if (results.failed === 0) {
    console.log('🎉 ĐÁNH GIÁ CHUNG: HỆ THỐNG ĐẠT CHUẨN 100% SẴN SÀNG VẬN HÀNH!');
  } else {
    console.log('⚠️ CẢNH BÁO: Còn một số lỗi cần khắc phục.');
  }
  console.log('========================================================================\n');

  if (pool) await pool.end();
}

runQATestSuite().catch(console.error);
