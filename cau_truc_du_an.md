# CẤU TRÚC THƯ MỤC DỰ ÁN NÂNG CẤP (NODE.JS + REACT VITE + MYSQL)

## 1. Bảng đối chiếu các thành phần giữ nguyên và điều chỉnh

| Thư mục / Tệp | Từ bản `--nâng cấp--` (`cau_truc.txt`) | Điều chỉnh cho Đồ án F&B (`bia.docx`) |
| :--- | :--- | :--- |
| **`docs/`** | Gom `Plan/` và `UI/` vào `docs/` (`architecture/`, `ui-prototypes/`, `api/`). | **Giữ nguyên 100%**. Đưa file báo cáo `.md`/`.docx`, các sơ đồ Use Case, Activity, Sequence, ERD vào `docs/architecture/`. |
| **`scripts/`** | Chứa `init-db.sql`. | **Giữ nguyên 100%**. Dùng để chứa script tạo 21 bảng MySQL (`VaiTro`, `NguoiDung`, `SanPham`...) và dữ liệu mẫu (seed data). |
| **`deploy/`** | `docker-compose.yml` và `nginx/`. | **Giữ nguyên**. Chạy 1 lệnh khởi tạo đồng thời MySQL + Backend Node.js + Frontend React. |
| **`backend/`** | Đang là `src/main/java/...`, `build.gradle.kts` (Spring Boot). | **Đổi sang Node.js + Express + Prisma/MySQL**. Chia các module theo đúng 11 lớp điều khiển trong mục 2.5 (`access`, `product`, `order`, `cart`, `recommendation`...). |
| **`frontend/`** | Đang là `src/app/` (Next.js App Router). | **Đổi sang React + Vite + Tailwind CSS**. Giữ nguyên cách chia `features/` và `components/` hiện đại của bản nâng cấp. |
| **`.vscode/` & `AGENTS.md`** | Cấu hình IDE cho cả nhóm (5 thành viên) và quy chuẩn cho AI code. | **Giữ nguyên**, chỉ đổi gợi ý extension từ Java sang ESLint, Prettier, Prisma, Tailwind CSS. |

---

## 2. Sơ đồ cây thư mục chi tiết cho đề tài Website Kinh Doanh Đồ Ăn Thức Uống

```text
food-drink-fnb/
├── .github/                       # Tự động hóa CI/CD khi các thành viên push code
│   └── workflows/
│       ├── backend-ci.yml         # Tự động chạy test & check cú pháp Node.js/Express
│       └── frontend-ci.yml        # Tự động lint và build React + Vite
│
├── .vscode/                       # Đồng bộ IDE cho cả 5 thành viên trong nhóm
│   ├── extensions.json            # Gợi ý cài Prettier, ESLint, Tailwind CSS, Prisma
│   └── settings.json              # Format on save, tab size = 2 đồng bộ
│
├── backend/                       # Node.js + Express + MySQL (Prisma/SQL Driver)
│   ├── prisma/                    # (Hoặc database/) Quản lý Schema & Migration
│   │   ├── schema.prisma          # Ánh xạ 21 bảng dữ liệu từ mục 2.6.3
│   │   └── seed.js                # Tạo dữ liệu mẫu (Admin, Danh mục, Món ăn, Size, Topping)
│   ├── src/
│   │   ├── common/                # Error handling, response format, constants dùng chung
│   │   ├── config/                # Cấu hình DB MySQL, CORS, JWT, Lalamove API, Upload ảnh
│   │   ├── middlewares/           # Xác thực JWT, phân quyền (KhachHang, NhanVien, QuanTriVien)
│   │   ├── modules/               # Chia theo đúng 11 Lớp điều khiển (Mục 2.5 báo cáo)
│   │   │   ├── access/            # DieuKhienTruyCap (DangKy, DangNhap, XacThucOTP...)
│   │   │   ├── address/           # DieuKhienDiaChi (Sổ địa chỉ giao hàng)
│   │   │   ├── cart/              # DieuKhienGioHang (Giỏ hàng + Size + Topping)
│   │   │   ├── category/          # DieuKhienDanhMuc (Danh mục đồ ăn, thức uống)
│   │   │   ├── dashboard/         # DieuKhienBangDieuKhien (Thống kê doanh thu, đơn hàng)
│   │   │   ├── option-group/      # DieuKhienNhomTuyChon (Nhóm Topping, mức đá, đường)
│   │   │   ├── option/            # DieuKhienTuyChon (Tùy chọn chi tiết + giá phụ thu)
│   │   │   ├── order/             # DieuKhienDonHang (Đặt món, duyệt đơn, thanh toán, giao hàng)
│   │   │   ├── product/           # DieuKhienSanPham (Món ăn + Thuật toán GoiYMonYeuThich)
│   │   │   ├── size/              # DieuKhienKichThuoc (Size S, M, L)
│   │   │   ├── staff/             # Quản lý nhân viên, Chấm công (ChamCong), Bảng lương (BangLuong)
│   │   │   └── upload/            # DieuKhienTaiTep (TaiHinhAnhLen)
│   │   └── app.js                 # Khởi tạo Express app & gắn routes
│   ├── tests/                     # Unit tests & API tests
│   ├── uploads/                   # Thư mục lưu trữ ảnh món ăn, danh mục
│   ├── .env.example               # Mẫu biến môi trường (DB_URL, JWT_SECRET, EMAIL_OTP...)
│   ├── Dockerfile                 # Đóng gói Backend container
│   └── package.json
│
├── frontend/                      # React + Vite + Tailwind CSS
│   ├── public/                    # Ảnh tĩnh, favicon, logo cửa hàng
│   ├── src/
│   │   ├── assets/                # Hình ảnh banner, icon
│   │   ├── components/            # UI dùng chung (Button, Modal, Navbar, ProductCard...)
│   │   ├── layouts/               # CustomerLayout, AdminLayout, StaffLayout
│   │   ├── features/              # Gom logic theo phân hệ & tính năng
│   │   │   ├── auth/              # Đăng nhập, Đăng ký, Quên mật khẩu (OTP)
│   │   │   ├── catalog/           # Xem thực đơn, Chi tiết món, Chọn Size & Topping
│   │   │   ├── recommendation/    # Giao diện Gợi ý món ăn yêu thích (Mục 2.2.18)
│   │   │   ├── cart/              # Giỏ hàng
│   │   │   ├── checkout/          # Địa chỉ giao hàng, Thanh toán hóa đơn
│   │   │   ├── staff/             # Duyệt đơn hàng, Xem lịch chấm công
│   │   │   └── admin/             # Quản lý Món, Danh mục, Size, Tùy chọn, Nhân viên, Doanh thu
│   │   ├── routes/                # Cấu hình React Router & Protected Routes theo Role
│   │   ├── services/              # Cấu hình Axios client gọi API Backend
│   │   ├── utils/                 # Format tiền tệ VNĐ, ngày tháng
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example               # VITE_API_URL=http://localhost:5000/api
│   ├── Dockerfile                 # Đóng gói Frontend container
│   ├── index.html
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── package.json
│
├── deploy/                        # Hạ tầng chạy nhanh toàn bộ dự án
│   ├── docker-compose.yml         # Khởi chạy: MySQL 8.0 + Backend Node + Frontend Vite
│   └── nginx/
│       └── default.conf
│
├── docs/                          # Toàn bộ tài liệu đồ án CS 403 C
│   ├── bao_cao_du_an.md           # File báo cáo Markdown vừa chuyển đổi
│   ├── architecture/              # Sơ đồ Use Case, Activity, Sequence, ERD
│   ├── ui-prototypes/             # Mockup giao diện tĩnh (nếu có)
│   └── api/                       # Postman Collection kiểm thử API
│
├── scripts/                       # Script khởi tạo CSDL nhanh
│   └── init-db.sql                # Script SQL tạo 21 bảng dữ liệu chuẩn 3NF
│
├── .gitignore                     # Bỏ qua node_modules/, dist/, .env, uploads/
├── .env.example                   # Biến môi trường tổng cho Docker Compose
├── README.md                      # Hướng dẫn cài đặt và chạy dự án cho nhóm & GVHD
└── AGENTS.md                      # Quy chuẩn kiến trúc (Waterfall, tên bảng tiếng Việt, chuẩn API) để AI hỗ trợ code
```

---

## 3. Bảng ánh xạ giữa Cấu trúc cũ và Cấu trúc nâng cấp

| Thành phần | Cấu trúc cũ (`ten-du-an/`) | Cấu trúc nâng cấp (`food-drink-fnb/`) | Lợi ích mang lại cho đồ án |
| :--- | :--- | :--- | :--- |
| **Tài liệu & Thiết kế** | Tách rời `Plan/` và `UI/` ở thư mục gốc. | Gom gọn vào `docs/architecture/`, `docs/ui-prototypes/` và `docs/api/`. | Thư mục gốc gọn gàng, chuẩn hóa theo cấu trúc dự án phần mềm thực tế. |
| **Cơ sở dữ liệu** | Để file `schema.sql` nằm lẻ ở thư mục gốc. | Đưa vào `scripts/init-db.sql` kết hợp với `backend/prisma/schema.prisma`. | Hỗ trợ tự động khởi tạo 21 bảng MySQL ngay khi chạy Docker hoặc migrate. |
| **Backend (`backend/`)** | Chưa phân tách rõ cấu trúc bên trong. | Chia theo kiến trúc **Modular/Layered** khớp với 11 lớp `DieuKhien...` trong báo cáo. | Mỗi thành viên trong nhóm (5 người) có thể code một module riêng mà không bị xung đột (conflict) code. |
| **Frontend (`frontend/`)** | Chưa phân tách rõ cấu trúc bên trong. | Chia theo **Feature-based** (`auth`, `catalog`, `recommendation`, `cart`, `admin`, `staff`). | Tách biệt rõ 3 luồng giao diện: Khách hàng, Nhân viên và Admin. |
| **Môi trường & Triển khai** | Chỉ có `README.md` và `.gitignore`. | Bổ sung `.vscode/`, `.github/workflows/` và `deploy/docker-compose.yml`. | Đồng bộ format code cho cả nhóm và giúp chạy thử toàn bộ hệ thống chỉ bằng 1 câu lệnh. |