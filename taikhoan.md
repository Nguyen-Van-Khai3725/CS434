# DANH SÁCH TÀI KHOẢN HỆ THỐNG & PHÂN QUYỀN TRUY CẬP (RBAC)
**Dự án:** Xây Dựng Website Kinh Doanh Đồ Ăn - Thức Uống Tích Hợp Gợi Ý Món Yêu Thích  
**Học phần:** CS 403 C - Công nghệ phần mềm | Trường Đại học Duy Tân  
**Tài liệu chuẩn hóa:** Khớp Mục 2.3 & 2.5 trong Báo cáo `cnpm.md`  

---

## 1. Danh Sách Tài Khoản Khởi Tạo Sẵn (Preset Accounts)

Hệ thống được thiết lập sẵn 3 tài khoản tương ứng với 3 vai trò người dùng trong hệ thống (Quản trị viên, Nhân viên và Khách hàng):

| STT | Vai Trò (Role) | Mã Vai Trò | Email Đăng Nhập | Mật Khẩu (Password) | Họ Và Tên Mặc Định | Không Gian Làm Việc |
| :---: | :--- | :---: | :--- | :--- | :--- | :--- |
| **1** | **Quản Trị Viên (Admin)** | `QuanTriVien` (1) | `admin@fnb.vn` | `Admin@123` | Huỳnh Tấn Lộc (Admin) | `/admin` (Admin Dashboard) |
| **2** | **Nhân Viên (Staff)** | `NhanVien` (2) | `staff@fnb.vn` | `Staff@123` | Trần Tiến Đạt (Pha Chế) | `/staff` (Staff Portal) |
| **3** | **Khách Hàng (Customer)** | `KhachHang` (3) | `khachhang@fnb.vn` | `Customer@123` | Nguyễn Văn Khách | `/` (Trang Mua Hàng Khách) |

> [!NOTE]
> - **Mã xác thực OTP thử nghiệm (Dùng cho chức năng Quên mật khẩu):** `123456`
> - Đăng nhập tài khoản nào thì hệ thống sẽ tự động chuyển hướng vào đúng phân hệ và giao diện quyền hạn của tài khoản đó.

---

## 2. Ma Trận Phân Quyền Chi Tiết (Role-Based Access Control)

| Chức Năng / Nghiệp Vụ Hệ Thống | Đường Dẫn (Route) | Khách Hàng | Nhân Viên | Quản Trị Viên |
| :--- | :---: | :---: | :---: | :---: |
| **Khám phá thực đơn 100 món, chọn Size & Topping** | `/` | ✅ | ✅ | ✅ |
| **Xem gợi ý món ăn yêu thích (`GoiYMonAn`)** | `/recommendations` | ✅ | ✅ | ✅ |
| **Trang giỏ hàng & áp dụng mã Voucher (`/cart`)** | `/cart` | ✅ | ✅ | ✅ |
| **Xác nhận đặt hàng & thanh toán COD/Online** | `/checkout` | ✅ | ❌ | ❌ |
| **Theo dõi lịch sử đơn hàng của tôi** | `/my-orders` | ✅ | ❌ | ❌ |
| **Tiếp nhận, duyệt đơn & cập nhật pha chế** | `/staff` (orders) | ❌ | ✅ | ✅ |
| **Điều phối vận chuyển Lalamove & Grab** | `/staff` (delivery) | ❌ | ✅ | ✅ |
| **Điểm danh vào ca & kết ca chấm công (`ChamCong`)** | `/staff` (attendance) | ❌ | ✅ | ❌ |
| **Thống kê KPI doanh thu, đơn hàng, biểu đồ** | `/admin` (overview) | ❌ | ❌ | ✅ |
| **Thêm, sửa, xóa 100 món ăn (`SanPham`)** | `/admin` (products) | ❌ | ❌ | ✅ |
| **Thêm, sửa, xóa danh mục món (`DanhMucSanPham`)** | `/admin` (categories) | ❌ | ❌ | ✅ |
| **Quản trị toàn bộ đơn hàng hệ thống (`DonDatHang`)** | `/admin` (orders) | ❌ | ❌ | ✅ |
| **Quản lý nhân sự, ngày công & bảng lương (`BangLuong`)**| `/admin` (payroll) | ❌ | ❌ | ✅ |

---

## 3. Khôi Phục Mật Khẩu (Forgot Password Workflow)

Khi người dùng quên mật khẩu, truy cập đường dẫn: **`/forgot-password`** (hoặc nhấp *"Quên mật khẩu?"* tại trang đăng nhập):
1. **Bước 1:** Nhập email tài khoản (`admin@fnb.vn`, `staff@fnb.vn`, `khachhang@fnb.vn` hoặc email đăng ký mới).
2. **Bước 2:** Nhập mã OTP gồm 6 chữ số (Mã OTP giả lập hệ thống: `123456`).
3. **Bước 3:** Đặt lại mật khẩu mới (tối thiểu 6 ký tự) và xác nhận mật khẩu.
4. **Hoàn tất:** Mật khẩu mới được cập nhật ngay vào hệ thống và có thể dùng để đăng nhập tức thì.

---

## 4. Ánh Xạ Cơ Sở Dữ Liệu MySQL 8.0 (3NF)

Dữ liệu tài khoản được đồng bộ hóa nhất quán giữa 3 tệp tin chính:
- **Tệp khởi tạo cơ sở dữ liệu MySQL:** [`scripts/init-db.sql`](scripts/init-db.sql)
- **Tệp dữ liệu bộ nhớ đệm Backend (Mock):** [`backend/src/common/mockData.js`](backend/src/common/mockData.js)
- **Tệp xác thực giao diện Frontend:** [`frontend/src/features/auth/LoginPage.jsx`](frontend/src/features/auth/LoginPage.jsx)

### Bảng `VaiTro`
```sql
INSERT INTO `VaiTro` (`MaVaiTro`, `TenVaiTro`, `MoTa`) VALUES
(1, 'QuanTriVien', 'Quản trị viên toàn quyền quản lý hệ thống, menu và nhân sự'),
(2, 'NhanVien', 'Nhân viên trực tiếp nhận đơn, chuẩn bị món và giao hàng'),
(3, 'KhachHang', 'Khách hàng đăng ký tài khoản đặt món ăn trực tuyến');
```

### Bảng `NguoiDung`
```sql
INSERT INTO `NguoiDung` (`MaNguoiDung`, `MaVaiTro`, `HoVaTen`, `Email`, `MatKhau`, `SoDienThoai`, `TrangThaiHoatDong`) VALUES
(1, 1, 'Huỳnh Tấn Lộc (Admin)', 'admin@fnb.vn', '$2a$10$yL.ypgaViTQdRFA.layviupyG7AUoTMdvXfcELidy/Xu5c2S3IjFm', '0378052448', 1),
(2, 2, 'Trần Tiến Đạt (Staff)', 'staff@fnb.vn', '$2a$10$yL.ypgaViTQdRFA.layviupyG7AUoTMdvXfcELidy/Xu5c2S3IjFm', '0905123456', 1),
(3, 3, 'Nguyễn Văn Khách (User)', 'khachhang@fnb.vn', '$2a$10$yL.ypgaViTQdRFA.layviupyG7AUoTMdvXfcELidy/Xu5c2S3IjFm', '0912345678', 1);
```

---

## 5. API Endpoints Xác Thực (DieuKhienTruyCap)

| Phương Thức | Endpoint API | Mô Tả Nghiệp Vụ | Yêu Cầu Header |
| :---: | :--- | :--- | :---: |
| `POST` | `/api/access/login` | Đăng nhập tài khoản và nhận JWT Token | Không |
| `POST` | `/api/access/register` | Đăng ký tài khoản Khách hàng mới | Không |
| `POST` | `/api/access/forgot-password` | Yêu cầu gửi mã OTP khôi phục mật khẩu | Không |
| `POST` | `/api/access/verify-otp` | Xác thực mã OTP 6 số | Không |
| `POST` | `/api/access/reset-password` | Thiết lập lại mật khẩu mới với mã OTP | Không |
| `POST` | `/api/access/logout` | Đăng xuất và hủy phiên làm việc | `Bearer Token` |
| `POST` | `/api/access/refresh-token` | Làm mới mã truy cập Token | `Bearer Token` |
