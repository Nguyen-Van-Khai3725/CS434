# WEBSITE KINH DOANH ĐỒ ĂN THỨC UỐNG TÍCH HỢP GỢI Ý MÓN YÊU THÍCH

[![Node.js CI](https://github.com/dtu-cs403c/food-drink-fnb/actions/workflows/backend-ci.yml/badge.svg)](https://github.com/)
[![React Vite CI](https://github.com/dtu-cs403c/food-drink-fnb/actions/workflows/frontend-ci.yml/badge.svg)](https://github.com/)

**Đề tài:** Xây dựng website kinh doanh đồ ăn thức uống tích hợp gợi ý món yêu thích  
**Học phần:** CS 403 C - Công nghệ phần mềm | Trường Đại học Duy Tân  
**Giảng viên hướng dẫn:** ThS. Nguyễn Quang Ánh  
**Nhóm sinh viên thực hiện:**
1. Huỳnh Tấn Lộc (Trưởng nhóm) - K29-TPM11 - tanlocsan2k5@gmail.com
2. Trần Tiến Đạt
3. Lê Minh Huy
4. Nguyễn Văn Quốc Hùng
5. Nguyễn Văn Khải

---

## 🚀 Giới thiệu dự án
Hệ thống bán đồ ăn và thức uống trực tuyến thông minh, được xây dựng theo mô hình **Thác nước (Waterfall Model)** và kiến trúc 3 tầng chuẩn mực (Presentation - Business Logic - Data Layer):
- Khách hàng có thể khám phá thực đơn đa tầng (Món ăn kèm Size S/M/L và các nhóm Topping phong phú như Mức đường, Lượng đá, Topping trân châu/thạch).
- Tích hợp giải thuật **Gợi ý món ăn yêu thích (`GoiYMonAn`)** dựa trên lịch sử đặt món, hành vi tiêu dùng và các món ăn bán chạy nhất.
- Hỗ trợ phân hệ Nhân viên quản lý phê duyệt đơn hàng, theo dõi đơn giao và chấm công hàng ngày (`ChamCong`).
- Phân hệ Quản trị viên (Admin) quản lý toàn diện: Thực đơn, Món ăn, Kích thước, Tùy chọn, Danh mục, Doanh thu và Bảng lương nhân sự (`BangLuong`).

---

## 🛠 Công nghệ sử dụng
- **Backend:** Node.js (v20+), Express.js, Prisma ORM, MySQL 8.0, JWT, Multer, BcryptJS.
- **Frontend:** React 18, Vite, Tailwind CSS, Lucide React, Axios, React Router DOM v6.
- **Cơ sở dữ liệu:** MySQL 8.0 chuẩn hóa 3NF gồm 21 bảng liên kết chặt chẽ.
- **Hạ tầng & Triển khai:** Docker Compose, Nginx Reverse Proxy, GitHub Actions CI/CD.

---

## 📂 Cấu trúc thư mục dự án

```text
.
├── .github/                       # CI/CD Workflows kiểm tra tự động
├── .vscode/                       # Cấu hình IDE cho cả nhóm 5 người
├── backend/                       # Node.js + Express + Prisma + MySQL
│   ├── prisma/                    # Schema 21 bảng và Seed script
│   ├── src/                       # Mã nguồn chia 11 controllers theo Báo cáo 2.5
│   └── tests/                     # Kiểm thử API tự động
├── frontend/                      # React + Vite + Tailwind CSS
│   ├── src/
│   │   ├── components/            # UI components tái sử dụng
│   │   ├── features/              # Giao diện Khách hàng, Nhân viên, Admin
│   │   ├── layouts/               # Customer, Staff, Admin layouts
│   │   └── services/              # API Client & Mock fallback
├── deploy/                        # Docker Compose & Nginx config
├── docs/                          # Toàn bộ tài liệu báo cáo, sơ đồ kiến trúc, Postman API
│   ├── architecture/              # Sơ đồ Use Case, Activity, Sequence, ERD, Class
│   ├── api/                       # Postman Collection JSON
│   └── bao_cao_du_an.md           # Báo cáo đồ án chi tiết
└── scripts/
    └── init-db.sql                # Script khởi tạo 21 bảng MySQL & dữ liệu mẫu
```

---

## ⚡ Hướng dẫn cài đặt và chạy nhanh

### Cách 1: Khởi chạy toàn bộ hệ thống bằng Docker Compose (Khuyên dùng)
Yêu cầu: Máy tính đã cài đặt **Docker Desktop**.

```bash
# 1. Sao chép file môi trường mẫu
cp .env.example .env

# 2. Khởi chạy 3 containers (MySQL, Backend, Frontend)
docker-compose -f deploy/docker-compose.yml up --build -d

# 3. Truy cập ứng dụng:
# - Frontend: http://localhost:3000
# - Backend API: http://localhost:5000/api
# - MySQL Database: localhost:3306
```

---

### Cách 2: Chạy trực tiếp trên máy cục bộ (Local Development)

#### 1. Khởi tạo Cơ sở dữ liệu MySQL:
1. Mở MySQL Workbench hoặc phpMyAdmin hoặc Docker MySQL.
2. Tạo database: `CREATE DATABASE food_drink_fnb CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`
3. Nhập file script khởi tạo: `scripts/init-db.sql`.

#### 2. Khởi chạy Backend (Node.js):
```bash
cd backend
npm install
cp .env.example .env
# Chỉnh sửa file .env với thông tin MySQL của bạn
npx prisma generate
node src/server.js
# Backend chạy tại http://localhost:5000
```

#### 3. Khởi chạy Frontend (React Vite):
```bash
cd frontend
npm install
npm run dev
# Frontend chạy tại http://localhost:3000
```

---

## 🔑 Tài khoản mẫu thử nghiệm hệ thống & Phân quyền (RBAC)

> [!IMPORTANT]
> Chi tiết toàn bộ tài khoản, ma trận phân quyền và hướng dẫn khôi phục mật khẩu xem tại tệp: **[`taikhoan.md`](taikhoan.md)**.

| Vai trò | Email đăng nhập | Mật khẩu | Quyền hạn | Không gian làm việc |
| :--- | :--- | :--- | :--- | :--- |
| **Quản trị viên (Admin)** | `admin@fnb.vn` | `Admin@123` | Quản lý toàn bộ 100 món ăn, danh mục, nhân viên, doanh thu, bảng lương | `/admin` |
| **Nhân viên (Staff)** | `staff@fnb.vn` | `Staff@123` | Duyệt đơn hàng, pha chế, điều phối shipper Lalamove, chấm công | `/staff` |
| **Khách hàng (Customer)** | `khachhang@fnb.vn` | `Customer@123` | Đặt món 100 món, chọn size/topping, giỏ hàng `/cart`, gợi ý yêu thích | `/` |

- **Mã OTP thử nghiệm (Quên mật khẩu):** `123456`
- **Đường dẫn khôi phục mật khẩu:** `/forgot-password`

---

## 👥 Thành viên nhóm & Phân công trách nhiệm
- **Huỳnh Tấn Lộc (Trưởng nhóm):** Thiết kế kiến trúc tổng thể, ERD 21 bảng, Backend Core, tích hợp gợi ý món.
- **Trần Tiến Đạt:** Phân hệ Xác thực tài khoản, Sổ địa chỉ giao hàng, Phân quyền người dùng.
- **Lê Minh Huy:** Phân hệ Thực đơn, Chi tiết món, Quản lý kích thước và Nhóm tùy chọn/Topping.
- **Nguyễn Văn Quốc Hùng:** Phân hệ Giỏ hàng, Đặt món, Theo dõi đơn đặt hàng và Thanh toán hóa đơn.
- **Nguyễn Văn Khải:** Phân hệ Quản trị nhân sự, Chấm công, Bảng lương và Thống kê Dashboard doanh thu.

