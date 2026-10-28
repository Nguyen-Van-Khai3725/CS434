# AGENTS.MD - QUY CHUẨN KIẾN TRÚC VÀ LẬP TRÌNH DỰ ÁN F&B

## 1. Giới thiệu dự án
- **Tên dự án:** XÂY DỰNG WEBSITE KINH DOANH ĐỒ ĂN - THỨC UỐNG TÍCH HỢP GỢI Ý MÓN YÊU THÍCH
- **Môn học:** CS 403 C - Công nghệ phần mềm (Trường Đại học Duy Tân)
- **Quy trình phát triển:** Mô hình Thác nước (Waterfall Model)
- **Tech Stack:**
  - Backend: Node.js (v20+), Express.js, Prisma ORM, MySQL 8.0, JWT, Multer
  - Frontend: React 18, Vite, Tailwind CSS, Lucide React, Axios, React Router v6
  - DevOps: Docker Compose, Nginx Reverse Proxy, GitHub Actions CI

---

## 2. Quy chuẩn Cơ sở dữ liệu (Database Conventions)
- **Hệ quản trị CSDL:** MySQL 8.0 (tuân thủ chuẩn 3NF).
- **Quy ước đặt tên bảng và cột:**
  - Tên bảng và tên trường viết theo chuẩn **PascalCase bằng tiếng Việt không dấu hoặc có ý nghĩa rõ ràng** khớp chính xác với Mục 2.6.3 trong tài liệu `cnpm.md`.
  - Khóa chính luôn có dạng `Ma<TênThựcThể>` (ví dụ: `MaSanPham`, `MaNguoiDung`, `MaDonHang`).
  - Khóa ngoại liên kết phải giữ nguyên tên khóa chính tham chiếu (ví dụ: `MaDanhMuc`, `MaVaiTro`).
- **Danh sách 21 bảng bắt buộc:**
  1. `VaiTro`
  2. `NguoiDung`
  3. `DiaChiGiaoHang`
  4. `NhanVien`
  5. `ChamCong`
  6. `BangLuong`
  7. `DanhMucSanPham`
  8. `SanPham`
  9. `KichThuocSanPham`
  10. `NhomTuyChon`
  11. `TuyChonChiTiet`
  12. `GioHang`
  13. `ChiTietGioHang`
  14. `ChiTietGioHangTuyChon`
  15. `DonDatHang`
  16. `ChiTietDonHang`
  17. `ChiTietDonHangTuyChon`
  18. `HoaDonThanhToan`
  19. `GiaoHang`
  20. `DanhGiaSanPham`
  21. `GoiYMonAn`

---

## 3. Quy chuẩn Backend (Express & Prisma)
- **Kiến trúc Modular:** Mỗi phân hệ nghiệp vụ thuộc thư mục `backend/src/modules/<ten-module>/` bao gồm 3 file chính:
  - `<module>.controller.js`: Tiếp nhận request, gọi service, trả về response chuẩn.
  - `<module>.service.js`: Thực hiện logic nghiệp vụ, truy vấn CSDL.
  - `<module>.routes.js`: Định nghĩa các endpoints, gán middleware xác thực/phân quyền.
- **Khớp 11 lớp điều khiển trong Báo cáo (Mục 2.5):**
  1. `access/` -> `DieuKhienTruyCap` (`DangKy`, `DangNhap`, `XacThucTaiKhoan`, `LamMoiMaXacThuc`, `DangXuat`)
  2. `address/` -> `DieuKhienDiaChi` (`TaoMoiDiaChi`, `LayDanhSachDiaChi`, `XoaTheoMa`, `LayChiTietDiaChi`, `CapNhatDiaChi`)
  3. `cart/` -> `DieuKhienGioHang` (`ThemVaoGioHang`, `CapNhatSoLuong`, `XoaMonKhoiGio`, `LayChiTietGioHang`)
  4. `category/` -> `DieuKhienDanhMuc` (`TaoDanhMuc`, `CapNhatDanhMuc`, `LayDanhSachDanhMuc`, `XoaDanhMucTheoMa`, `LayChiTietDanhMuc`)
  5. `dashboard/` -> `DieuKhienBangDieuKhien` (`DieuKhienChung`)
  6. `option-group/` -> `DieuKhienNhomTuyChon` (`TaoNhomTuyChon`, `LayDanhSachNhom`, `CapNhatNhom`, `XoaNhom`)
  7. `option/` -> `DieuKhienTuyChon` (`TaoTuyChon`, `LayDanhSachTuyChon`, `CapNhatTuyChon`, `XoaTuyChon`)
  8. `order/` -> `DieuKhienDonHang` (`XemDonHang`, `TaoDonHang`, `ThayDoiTrangThai`, `HuyDonHang`, `LayChiTietDonHang`, `LayChiTietTheoNguoiDung`, `LayTatCaDonHang`, `LayDonHangCuaToi`)
  9. `product/` -> `DieuKhienSanPham` (`TaoSanPham`, `CapNhatSanPham`, `LayTatCaSanPham`, `LayChiTietSanPham`, `XoaSanPham`, `GoiYMonYeuThich`, `LaySanPhamChoKhach`, `LayChiTietMonChoKhach`)
  10. `size/` -> `DieuKhienKichThuoc` (`TaoKichThuoc`, `LayDanhSachKichThuoc`, `CapNhatKichThuoc`, `XoaKichThuoc`)
  11. `upload/` -> `DieuKhienTaiTep` (`TaiHinhAnhLen`)
  - Bổ sung module `staff/` xử lý Chấm công (`ChamCong`) và Bảng lương (`BangLuong`).
- **Chuẩn phản hồi API (API Response Envelope):**
  ```json
  {
    "success": true,
    "message": "Thông điệp phản hồi rõ ràng bằng tiếng Việt",
    "data": {}
  }
  ```
  Khi lỗi:
  ```json
  {
    "success": false,
    "message": "Nội dung lỗi chi tiết",
    "error": null
  }
  ```

---

## 4. Quy chuẩn Frontend (React + Vite + Tailwind CSS)
- **Cấu trúc thư mục:** Chia theo Feature-based:
  - `src/components/`: Các UI blocks dùng chung tái sử dụng cao.
  - `src/features/`: Chứa các màn hình theo từng phân hệ (auth, catalog, cart, checkout, recommendation, staff, admin).
  - `src/layouts/`: 3 layout chuyên biệt: Khách hàng, Nhân viên, Quản trị viên.
  - `src/routes/`: Router phân quyền chặt chẽ bảo vệ trang quản trị và nhân viên qua JWT token lưu tại LocalStorage/Cookie.
- **Phong cách giao diện:** Hiện đại, màu sắc ấm áp phù hợp đồ ăn thức uống (Cam/Hổ phách `#f97316`, Đỏ ấm `#ef4444`, Trắng sữa, Bo góc tròn, Shadow dịu nhẹ).

---

## 5. Quy chuẩn Git & Phối hợp nhóm
- Branch chính: `main` (code ổn định).
- Branch phát triển: `develop`.
- Branch tính năng: `feature/<ten-tinh-nang>`, `bugfix/<ten-loi>`.
- Format code: Tab size = 2 spaces, dấu chấm phẩy rõ ràng, Prettier auto-format khi lưu.

