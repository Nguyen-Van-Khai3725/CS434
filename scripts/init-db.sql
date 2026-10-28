-- =============================================================================
-- ĐỀ TÀI: XÂY DỰNG WEBSITE KINH DOANH ĐỒ ĂN THỨC UỐNG TÍCH HỢP GỢI Ý MÓN YÊU THÍCH
-- HỆ QUẢN TRỊ CSDL: MySQL 8.0 (Chuẩn hóa 3NF - 21 Bảng dữ liệu)
-- LỚP: CS 403 C - TRƯỜNG ĐẠI HỌC DUY TÂN
-- =============================================================================

CREATE DATABASE IF NOT EXISTS `food_drink_fnb`
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_unicode_ci;

USE `food_drink_fnb`;

SET FOREIGN_KEY_CHECKS = 0;

-- 1. Bảng VaiTro
DROP TABLE IF EXISTS `VaiTro`;
CREATE TABLE `VaiTro` (
  `MaVaiTro` INT AUTO_INCREMENT PRIMARY KEY,
  `TenVaiTro` VARCHAR(50) NOT NULL UNIQUE,
  `MoTa` VARCHAR(255) NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Bảng NguoiDung
DROP TABLE IF EXISTS `NguoiDung`;
CREATE TABLE `NguoiDung` (
  `MaNguoiDung` INT AUTO_INCREMENT PRIMARY KEY,
  `MaVaiTro` INT NOT NULL,
  `HoVaTen` VARCHAR(100) NOT NULL,
  `Email` VARCHAR(150) NOT NULL UNIQUE,
  `MatKhau` VARCHAR(255) NOT NULL,
  `SoDienThoai` VARCHAR(15) NULL,
  `AnhDaiDien` VARCHAR(255) NULL,
  `TrangThaiHoatDong` TINYINT(1) DEFAULT 1,
  `NgayTao` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `NgayCapNhat` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT `fk_nguoidung_vaitro` FOREIGN KEY (`MaVaiTro`) REFERENCES `VaiTro` (`MaVaiTro`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. Bảng DiaChiGiaoHang
DROP TABLE IF EXISTS `DiaChiGiaoHang`;
CREATE TABLE `DiaChiGiaoHang` (
  `MaDiaChi` INT AUTO_INCREMENT PRIMARY KEY,
  `MaNguoiDung` INT NOT NULL,
  `TenNguoiNhan` VARCHAR(100) NOT NULL,
  `SoDienThoaiNhan` VARCHAR(15) NOT NULL,
  `DiaChiChiTiet` VARCHAR(255) NOT NULL,
  `PhuongXa` VARCHAR(100) NULL,
  `QuanHuyen` VARCHAR(100) NULL,
  `TinhThanhPho` VARCHAR(100) NULL,
  `LaDiaChiMacDinh` TINYINT(1) DEFAULT 0,
  CONSTRAINT `fk_diachi_nguoidung` FOREIGN KEY (`MaNguoiDung`) REFERENCES `NguoiDung` (`MaNguoiDung`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. Bảng NhanVien
DROP TABLE IF EXISTS `NhanVien`;
CREATE TABLE `NhanVien` (
  `MaNhanVien` INT AUTO_INCREMENT PRIMARY KEY,
  `MaNguoiDung` INT NOT NULL UNIQUE,
  `ChucVu` VARCHAR(50) NOT NULL,
  `LuongCoBan` DECIMAL(12,2) DEFAULT 0.00,
  `NgayVaoLam` DATE NULL,
  CONSTRAINT `fk_nhanvien_nguoidung` FOREIGN KEY (`MaNguoiDung`) REFERENCES `NguoiDung` (`MaNguoiDung`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. Bảng ChamCong
DROP TABLE IF EXISTS `ChamCong`;
CREATE TABLE `ChamCong` (
  `MaChamCong` INT AUTO_INCREMENT PRIMARY KEY,
  `MaNhanVien` INT NOT NULL,
  `NgayLamViec` DATE NOT NULL,
  `GioVao` TIME NULL,
  `GioRa` TIME NULL,
  `SoCong` DECIMAL(3,1) DEFAULT 0.0,
  `TinhTrang` VARCHAR(50) NULL,
  `GhiChu` TEXT NULL,
  CONSTRAINT `fk_chamcong_nhanvien` FOREIGN KEY (`MaNhanVien`) REFERENCES `NhanVien` (`MaNhanVien`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. Bảng BangLuong
DROP TABLE IF EXISTS `BangLuong`;
CREATE TABLE `BangLuong` (
  `MaBangLuong` INT AUTO_INCREMENT PRIMARY KEY,
  `MaNhanVien` INT NOT NULL,
  `Thang` INT NOT NULL,
  `Nam` INT NOT NULL,
  `TongSoCong` DECIMAL(5,1) DEFAULT 0.0,
  `TongLuong` DECIMAL(12,2) DEFAULT 0.00,
  `TrangThaiChiTra` VARCHAR(50) DEFAULT 'ChuaChiTra',
  `NgayTinhLuong` DATETIME DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_bangluong_nhanvien` FOREIGN KEY (`MaNhanVien`) REFERENCES `NhanVien` (`MaNhanVien`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 7. Bảng DanhMucSanPham
DROP TABLE IF EXISTS `DanhMucSanPham`;
CREATE TABLE `DanhMucSanPham` (
  `MaDanhMuc` INT AUTO_INCREMENT PRIMARY KEY,
  `TenDanhMuc` VARCHAR(100) NOT NULL,
  `MoTa` TEXT NULL,
  `HinhAnh` VARCHAR(255) NULL,
  `TrangThaiHienThi` TINYINT(1) DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 8. Bảng SanPham
DROP TABLE IF EXISTS `SanPham`;
CREATE TABLE `SanPham` (
  `MaSanPham` INT AUTO_INCREMENT PRIMARY KEY,
  `MaDanhMuc` INT NOT NULL,
  `TenSanPham` VARCHAR(150) NOT NULL,
  `MoTa` TEXT NULL,
  `GiaGoc` DECIMAL(10,2) NOT NULL,
  `HinhAnh` VARCHAR(255) NULL,
  `ConHang` TINYINT(1) DEFAULT 1,
  `NgayTao` DATETIME DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_sanpham_danhmuc` FOREIGN KEY (`MaDanhMuc`) REFERENCES `DanhMucSanPham` (`MaDanhMuc`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 9. Bảng KichThuocSanPham
DROP TABLE IF EXISTS `KichThuocSanPham`;
CREATE TABLE `KichThuocSanPham` (
  `MaKichThuoc` INT AUTO_INCREMENT PRIMARY KEY,
  `MaSanPham` INT NOT NULL,
  `TenKichThuoc` VARCHAR(50) NOT NULL,
  `GiaTangThem` DECIMAL(10,2) DEFAULT 0.00,
  CONSTRAINT `fk_kichthuoc_sanpham` FOREIGN KEY (`MaSanPham`) REFERENCES `SanPham` (`MaSanPham`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 10. Bảng NhomTuyChon
DROP TABLE IF EXISTS `NhomTuyChon`;
CREATE TABLE `NhomTuyChon` (
  `MaNhomTuyChon` INT AUTO_INCREMENT PRIMARY KEY,
  `MaSanPham` INT NOT NULL,
  `TenNhom` VARCHAR(100) NOT NULL,
  `BatBuocChon` TINYINT(1) DEFAULT 0,
  `SoLuongToiDa` INT DEFAULT 1,
  CONSTRAINT `fk_nhomtuychon_sanpham` FOREIGN KEY (`MaSanPham`) REFERENCES `SanPham` (`MaSanPham`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 11. Bảng TuyChonChiTiet
DROP TABLE IF EXISTS `TuyChonChiTiet`;
CREATE TABLE `TuyChonChiTiet` (
  `MaTuyChon` INT AUTO_INCREMENT PRIMARY KEY,
  `MaNhomTuyChon` INT NOT NULL,
  `TenTuyChon` VARCHAR(100) NOT NULL,
  `GiaTangThem` DECIMAL(10,2) DEFAULT 0.00,
  CONSTRAINT `fk_tuychon_nhom` FOREIGN KEY (`MaNhomTuyChon`) REFERENCES `NhomTuyChon` (`MaNhomTuyChon`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 12. Bảng GioHang
DROP TABLE IF EXISTS `GioHang`;
CREATE TABLE `GioHang` (
  `MaGioHang` INT AUTO_INCREMENT PRIMARY KEY,
  `MaNguoiDung` INT NOT NULL UNIQUE,
  `NgayTao` DATETIME DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_giohang_nguoidung` FOREIGN KEY (`MaNguoiDung`) REFERENCES `NguoiDung` (`MaNguoiDung`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 13. Bảng ChiTietGioHang
DROP TABLE IF EXISTS `ChiTietGioHang`;
CREATE TABLE `ChiTietGioHang` (
  `MaChiTietGioHang` INT AUTO_INCREMENT PRIMARY KEY,
  `MaGioHang` INT NOT NULL,
  `MaSanPham` INT NOT NULL,
  `MaKichThuoc` INT NULL,
  `SoLuong` INT NOT NULL DEFAULT 1,
  `GhiChu` VARCHAR(255) NULL,
  CONSTRAINT `fk_chitietgio_giohang` FOREIGN KEY (`MaGioHang`) REFERENCES `GioHang` (`MaGioHang`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_chitietgio_sanpham` FOREIGN KEY (`MaSanPham`) REFERENCES `SanPham` (`MaSanPham`) ON UPDATE CASCADE,
  CONSTRAINT `fk_chitietgio_kichthuoc` FOREIGN KEY (`MaKichThuoc`) REFERENCES `KichThuocSanPham` (`MaKichThuoc`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 14. Bảng ChiTietGioHangTuyChon
DROP TABLE IF EXISTS `ChiTietGioHangTuyChon`;
CREATE TABLE `ChiTietGioHangTuyChon` (
  `MaChiTietGioHang` INT NOT NULL,
  `MaTuyChon` INT NOT NULL,
  PRIMARY KEY (`MaChiTietGioHang`, `MaTuyChon`),
  CONSTRAINT `fk_gio_tuychon_chitiet` FOREIGN KEY (`MaChiTietGioHang`) REFERENCES `ChiTietGioHang` (`MaChiTietGioHang`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_gio_tuychon_tuychon` FOREIGN KEY (`MaTuyChon`) REFERENCES `TuyChonChiTiet` (`MaTuyChon`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 15. Bảng DonDatHang
DROP TABLE IF EXISTS `DonDatHang`;
CREATE TABLE `DonDatHang` (
  `MaDonHang` INT AUTO_INCREMENT PRIMARY KEY,
  `MaNguoiDung` INT NOT NULL,
  `MaDiaChi` INT NOT NULL,
  `MaNhanVienDuyet` INT NULL,
  `TrangThaiDonHang` VARCHAR(50) DEFAULT 'ChoXuLy', -- ChoXuLy, DaXacNhan, DangCheBien, DangGiao, HoanThanh, DaHuy
  `TongTienMon` DECIMAL(12,2) NOT NULL,
  `PhiGiaoHang` DECIMAL(10,2) DEFAULT 0.00,
  `TongThanhToan` DECIMAL(12,2) NOT NULL,
  `GhiChuDonHang` TEXT NULL,
  `NgayDat` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `NgayCapNhat` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT `fk_dondathang_nguoidung` FOREIGN KEY (`MaNguoiDung`) REFERENCES `NguoiDung` (`MaNguoiDung`) ON UPDATE CASCADE,
  CONSTRAINT `fk_dondathang_diachi` FOREIGN KEY (`MaDiaChi`) REFERENCES `DiaChiGiaoHang` (`MaDiaChi`) ON UPDATE CASCADE,
  CONSTRAINT `fk_dondathang_nhanvien` FOREIGN KEY (`MaNhanVienDuyet`) REFERENCES `NhanVien` (`MaNhanVien`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 16. Bảng ChiTietDonHang
DROP TABLE IF EXISTS `ChiTietDonHang`;
CREATE TABLE `ChiTietDonHang` (
  `MaChiTietDonHang` INT AUTO_INCREMENT PRIMARY KEY,
  `MaDonHang` INT NOT NULL,
  `MaSanPham` INT NOT NULL,
  `MaKichThuoc` INT NULL,
  `DonGia` DECIMAL(10,2) NOT NULL,
  `SoLuong` INT NOT NULL DEFAULT 1,
  `ThanhTien` DECIMAL(12,2) NOT NULL,
  `GhiChu` VARCHAR(255) NULL,
  CONSTRAINT `fk_chitietdon_donhang` FOREIGN KEY (`MaDonHang`) REFERENCES `DonDatHang` (`MaDonHang`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_chitietdon_sanpham` FOREIGN KEY (`MaSanPham`) REFERENCES `SanPham` (`MaSanPham`) ON UPDATE CASCADE,
  CONSTRAINT `fk_chitietdon_kichthuoc` FOREIGN KEY (`MaKichThuoc`) REFERENCES `KichThuocSanPham` (`MaKichThuoc`) ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 17. Bảng ChiTietDonHangTuyChon
DROP TABLE IF EXISTS `ChiTietDonHangTuyChon`;
CREATE TABLE `ChiTietDonHangTuyChon` (
  `MaChiTietDonHang` INT NOT NULL,
  `MaTuyChon` INT NOT NULL,
  `GiaTaiThoiDiemDat` DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  PRIMARY KEY (`MaChiTietDonHang`, `MaTuyChon`),
  CONSTRAINT `fk_don_tuychon_chitiet` FOREIGN KEY (`MaChiTietDonHang`) REFERENCES `ChiTietDonHang` (`MaChiTietDonHang`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_don_tuychon_tuychon` FOREIGN KEY (`MaTuyChon`) REFERENCES `TuyChonChiTiet` (`MaTuyChon`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 18. Bảng HoaDonThanhToan
DROP TABLE IF EXISTS `HoaDonThanhToan`;
CREATE TABLE `HoaDonThanhToan` (
  `MaHoaDon` INT AUTO_INCREMENT PRIMARY KEY,
  `MaDonHang` INT NOT NULL UNIQUE,
  `PhuongThucThanhToan` VARCHAR(50) NOT NULL, -- TienMat, ChuyenKhoan, The
  `TrangThaiThanhToan` VARCHAR(50) DEFAULT 'ChuaThanhToan', -- ChuaThanhToan, DaThanhToan, HoanTien
  `MaGiaoDich` VARCHAR(100) NULL,
  `SoTienThanhToan` DECIMAL(12,2) NOT NULL,
  `ThoiGianThanhToan` DATETIME NULL,
  CONSTRAINT `fk_hoadon_donhang` FOREIGN KEY (`MaDonHang`) REFERENCES `DonDatHang` (`MaDonHang`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 19. Bảng GiaoHang
DROP TABLE IF EXISTS `GiaoHang`;
CREATE TABLE `GiaoHang` (
  `MaGiaoHang` INT AUTO_INCREMENT PRIMARY KEY,
  `MaDonHang` INT NOT NULL UNIQUE,
  `MaVanDon` VARCHAR(100) UNIQUE NULL,
  `TenTaiXe` VARCHAR(100) NULL,
  `SoDienThoaiTaiXe` VARCHAR(15) NULL,
  `TrangThaiGiaoHang` VARCHAR(50) DEFAULT 'DangChuanBi', -- DangChuanBi, DangGiao, GiaoThanhCong, ThatBai
  `ThoiGianDuKienGiao` DATETIME NULL,
  `ThoiGianGiaoThanhCong` DATETIME NULL,
  CONSTRAINT `fk_giaohang_donhang` FOREIGN KEY (`MaDonHang`) REFERENCES `DonDatHang` (`MaDonHang`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 20. Bảng DanhGiaSanPham
DROP TABLE IF EXISTS `DanhGiaSanPham`;
CREATE TABLE `DanhGiaSanPham` (
  `MaDanhGia` INT AUTO_INCREMENT PRIMARY KEY,
  `MaDonHang` INT NOT NULL,
  `MaSanPham` INT NOT NULL,
  `MaNguoiDung` INT NOT NULL,
  `SoSao` INT NOT NULL CHECK (`SoSao` BETWEEN 1 AND 5),
  `NoiDung` TEXT NULL,
  `NgayDanhGia` DATETIME DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT `fk_danhgia_donhang` FOREIGN KEY (`MaDonHang`) REFERENCES `DonDatHang` (`MaDonHang`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_danhgia_sanpham` FOREIGN KEY (`MaSanPham`) REFERENCES `SanPham` (`MaSanPham`) ON UPDATE CASCADE,
  CONSTRAINT `fk_danhgia_nguoidung` FOREIGN KEY (`MaNguoiDung`) REFERENCES `NguoiDung` (`MaNguoiDung`) ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 21. Bảng GoiYMonAn
DROP TABLE IF EXISTS `GoiYMonAn`;
CREATE TABLE `GoiYMonAn` (
  `MaGoiY` INT AUTO_INCREMENT PRIMARY KEY,
  `MaNguoiDung` INT NOT NULL,
  `MaSanPham` INT NOT NULL,
  `DiemPhuHop` DECIMAL(4,2) DEFAULT 0.00,
  `LyDoGoiY` VARCHAR(255) NULL,
  `NgayCapNhat` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT `fk_goiy_nguoidung` FOREIGN KEY (`MaNguoiDung`) REFERENCES `NguoiDung` (`MaNguoiDung`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_goiy_sanpham` FOREIGN KEY (`MaSanPham`) REFERENCES `SanPham` (`MaSanPham`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

SET FOREIGN_KEY_CHECKS = 1;

-- =============================================================================
-- DỮ LIỆU KHỞI TẠO MẪU (SEED DATA CHUẨN HOÀN CHỈNH)
-- =============================================================================

-- 1. Thêm Vai Trò
INSERT INTO `VaiTro` (`MaVaiTro`, `TenVaiTro`, `MoTa`) VALUES
(1, 'QuanTriVien', 'Quản trị viên toàn quyền quản lý hệ thống, menu và nhân sự'),
(2, 'NhanVien', 'Nhân viên trực tiếp nhận đơn, chuẩn bị món và giao hàng'),
(3, 'KhachHang', 'Khách hàng đăng ký tài khoản đặt món ăn trực tuyến');

-- 2. Thêm Người Dùng (Mật khẩu hash cho Admin@123, Staff@123, Customer@123)
INSERT INTO `NguoiDung` (`MaNguoiDung`, `MaVaiTro`, `HoVaTen`, `Email`, `MatKhau`, `SoDienThoai`, `TrangThaiHoatDong`) VALUES
(1, 1, 'Huỳnh Tấn Lộc (Admin)', 'admin@fnb.vn', '$2a$10$yL.ypgaViTQdRFA.layviupyG7AUoTMdvXfcELidy/Xu5c2S3IjFm', '0378052448', 1),
(2, 2, 'Trần Tiến Đạt (Staff)', 'staff@fnb.vn', '$2a$10$yL.ypgaViTQdRFA.layviupyG7AUoTMdvXfcELidy/Xu5c2S3IjFm', '0905123456', 1),
(3, 3, 'Nguyễn Văn Khách (User)', 'khachhang@fnb.vn', '$2a$10$yL.ypgaViTQdRFA.layviupyG7AUoTMdvXfcELidy/Xu5c2S3IjFm', '0912345678', 1);

-- 3. Thêm Địa chỉ giao hàng mẫu
INSERT INTO `DiaChiGiaoHang` (`MaDiaChi`, `MaNguoiDung`, `TenNguoiNhan`, `SoDienThoaiNhan`, `DiaChiChiTiet`, `PhuongXa`, `QuanHuyen`, `TinhThanhPho`, `LaDiaChiMacDinh`) VALUES
(1, 3, 'Nguyễn Văn Khách', '0912345678', 'Số 254 Nguyễn Văn Linh', 'Thạc Gián', 'Thanh Khê', 'Đà Nẵng', 1),
(2, 3, 'Nguyễn Văn Khách (Văn phòng)', '0912345678', 'Tầng 5, Tòa nhà FPT, KCN An Đồn', 'An Hải Bắc', 'Sơn Trà', 'Đà Nẵng', 0);

-- 4. Thêm Nhân Viên
INSERT INTO `NhanVien` (`MaNhanVien`, `MaNguoiDung`, `ChucVu`, `LuongCoBan`, `NgayVaoLam`) VALUES
(1, 2, 'Pha chế & Quản lý ca', 6500000.00, '2026-09-01');

-- 5. Thêm Chấm Công
INSERT INTO `ChamCong` (`MaChamCong`, `MaNhanVien`, `NgayLamViec`, `GioVao`, `GioRa`, `SoCong`, `TinhTrang`, `GhiChu`) VALUES
(1, 1, '2026-10-25', '07:55:00', '17:05:00', 1.0, 'DungGio', 'Hoàn thành tốt ca trực sáng'),
(2, 1, '2026-10-26', '08:00:00', '17:00:00', 1.0, 'DungGio', 'Trực quầy pha chế chính');

-- 6. Thêm Bảng Lương
INSERT INTO `BangLuong` (`MaBangLuong`, `MaNhanVien`, `Thang`, `Nam`, `TongSoCong`, `TongLuong`, `TrangThaiChiTra`) VALUES
(1, 1, 10, 2026, 26.0, 6500000.00, 'DaChiTra');

-- 7. Thêm Danh Mục Sản Phẩm
INSERT INTO `DanhMucSanPham` (`MaDanhMuc`, `TenDanhMuc`, `MoTa`, `HinhAnh`, `TrangThaiHienThi`) VALUES
(1, 'Trà Sữa & Trà Trái Cây', 'Trà sữa đậm vị thơm ngon, thạch giòn béo ngậy và trà thanh mát giải nhiệt', '/uploads/categories/tra-sua.jpg', 1),
(2, 'Cà Phê Truyền Thống & Hiện Đại', 'Hạt cà phê Robusta và Arabica rang xay nguyên chất đậm đà gu Việt', '/uploads/categories/ca-phe.jpg', 1),
(3, 'Thức Ăn Nhanh & Món Ăn Vặt', 'Gà rán giòn rụm, khoai tây chiên lắc phô mai, bánh tráng bơ thơm nức', '/uploads/categories/an-vat.jpg', 1),
(4, 'Bánh Ngọt & Tráng Miệng', 'Bánh ngọt mềm mịn, pudding béo thơm hảo hạng kết hợp hoàn hảo', '/uploads/categories/trang-mieng.jpg', 1);

-- 8. Thêm Sản Phẩm (50 Món Ăn - Thức Uống Đầy Đủ)
INSERT INTO `SanPham` (`MaSanPham`, `MaDanhMuc`, `TenSanPham`, `MoTa`, `GiaGoc`, `HinhAnh`, `ConHang`) VALUES
(1, 1, 'Trà Sữa Trân Châu Hoàng Gia', 'Trà đen Ceylon thượng hạng ủ đậm hòa sữa tươi thanh trùng, trân châu đen dẻo quánh nấu đường mía thơm lừng.', 35000.00, 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?w=500', 1),
(2, 1, 'Trà Đào Cam Sả Tươi Mát', 'Trà đen ủ lạnh kết hợp đào miếng vàng giòn, cam tươi mọng nước và hương sả nồng ấm giải nhiệt sảng khoái.', 39000.00, 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500', 1),
(3, 1, 'Matcha Latte Kem Trứng Khò', 'Bột matcha Uji Nhật Bản nguyên chất thơm nồng phủ lớp kem trứng béo ngậy được khò lửa xém mặt thơm nức.', 45000.00, 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=500', 1),
(4, 1, 'Trà Sữa Oolong Nướng Đài Loan', 'Lá trà Oolong được sao nướng nhiệt cao tạo hậu vị khói caramel đặc trưng, thơm đậm đà kéo dài nơi cuống họng.', 38000.00, 'https://images.unsplash.com/photo-1558857563-b37fe878b4d2?w=500', 1),
(5, 1, 'Trà Sữa Khoai Môn Tím Dẻo', 'Khoai môn tươi nghiền nhuyễn bùi bùi hòa cùng cốt trà sữa thơm béo sánh mịn, màu tím pastel bắt mắt.', 40000.00, 'https://images.unsplash.com/photo-1561047029-3000c68339ca?w=500', 1),
(6, 1, 'Trà Vải Hoa Lài Hạt Chia', 'Trà lài thanh tao ướp hương hoa tự nhiên hòa cùng trái vải trắng mọng nước ngọt thanh và hạt chia bổ dưỡng.', 38000.00, 'https://images.unsplash.com/photo-1536935338788-846bb9981813?w=500', 1),
(7, 1, 'Trà Dâu Tây Tươi Macchiato', 'Dâu tây Đà Lạt dầm nhuyễn tươi mát kết hợp lớp foam phô mai Macchiato mặn mặn béo ngậy uống cực cuốn.', 42000.00, 'https://images.unsplash.com/photo-1595981267035-7b04ca84a82d?w=500', 1),
(8, 1, 'Trà Tắc Xí Muội Mật Ong', 'Vị chua ngọt thanh mát của quất tươi kết hợp xí muội đậm đà và mật ong rừng nguyên chất làm ấm cổ họng.', 32000.00, 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=500', 1),
(9, 1, 'Trà Sữa Thái Xanh Thạch Phô Mai', 'Trà sữa Thái xanh truyền thống thơm mùi thảo mộc ăn kèm những viên thạch phô mai béo ngậy giòn tan.', 35000.00, 'https://images.unsplash.com/photo-1527661591475-527312dd65f5?w=500', 1),
(10, 1, 'Hồng Trà Kem Cheese Phô Mai', 'Hồng trà Ceylon ủ chín đậm vị chát nhẹ tinh tế phủ lớp váng sữa phô mai Anchor béo mặn hấp dẫn.', 37000.00, 'https://images.unsplash.com/photo-1546173159-315724a31696?w=500', 1),
(11, 1, 'Trà Hoa Cúc Mật Ong Nha Đam', 'Trà hoa cúc thanh lọc cơ thể kết hợp mật ong ngọt dịu và những viên nha đam tươi mát giòn ngọt tự nhiên.', 34000.00, 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=500', 1),
(12, 1, 'Trà Mãng Cầu Đắk Lắk Tươi', 'Mãng cầu xiêm chua ngọt dầm nhuyễn mọng tép hòa cùng nền trà lài thanh khiết, món giải nhiệt cực sốt.', 39000.00, 'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=500', 1),
(13, 1, 'Trà Sữa Socola Bạc Hà Mát Lạnh', 'Socola Bỉ nguyên chất đậm vị đắng ngọt hòa cùng tinh dầu bạc hà the mát bừng tỉnh mọi giác quan.', 39000.00, 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=500', 1),
(14, 1, 'Trà Bưởi Hồng Ruby Mật Ong', 'Những tép bưởi hồng đỏ ruby mọng nước kết hợp trà xanh hoa nhài thanh dịu và mật ong ngọt ngào quyến rũ.', 42000.00, 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?w=500', 1),
(15, 1, 'Trà Sữa Trân Châu Đường Đen Tiger', 'Cốt sữa tươi thanh trùng Dalat Milk sánh đặc chảy viền đường đen mật mía dẻo quánh chuẩn vị hoàng gia.', 42000.00, 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?w=500', 1),
(16, 2, 'Cà Phê Muối Xứ Huế', 'Cà phê phin truyền thống thơm lừng đậm đà phủ lớp kem muối sánh mịn béo mặn độc đáo trứ danh cố đô.', 29000.00, 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500', 1),
(17, 2, 'Bạc Xỉu Sữa Tươi 3 Tầng', 'Sự pha trộn tinh tế 3 tầng sữa đặc béo ngào ngạt, sữa tươi béo thanh và một chút cà phê phin thơm lừng.', 28000.00, 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500', 1),
(18, 2, 'Cà Phê Cốt Dừa Hải Phòng', 'Cốt dừa béo bùi được xay tuyết mịn như kem bông hòa cùng cà phê đen đậm vị thơm ngát nức lòng.', 35000.00, 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=500', 1),
(19, 2, 'Cà Phê Trứng Hà Nội', 'Lòng đỏ trứng gà tươi đánh bông kem mịn mượt như nhung phủ trên ly cà phê phin nóng hổi thơm nồng nàn.', 39000.00, 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=500', 1),
(20, 2, 'Cà Phê Phin Đen Đá Đậm Gu', 'Hạt cà phê Robusta Buôn Ma Thuột rang mộc nguyên chất, nhỏ từng giọt phin đậm đặc, đắng thanh hậu ngọt sâu.', 22000.00, 'https://images.unsplash.com/photo-1511920170033-f8396924c348?w=500', 1),
(21, 2, 'Cà Phê Sữa Đá Sài Gòn', 'Biểu tượng đường phố Việt Nam: Cà phê phin đậm đà hòa quyện dòng sữa đặc thơm béo và đá viên mát rượi.', 25000.00, 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500', 1),
(22, 2, 'Cold Brew Cam Vàng Mật Ong', 'Cà phê Arabica Cầu Đất ủ lạnh 16 tiếng không chua gắt, kết hợp cam vàng thơm ngát và mật ong nhẹ nhàng.', 42000.00, 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=500', 1),
(23, 2, 'Caramel Macchiato Nóng / Đá', 'Espresso nguyên chất chiết xuất áp suất cao rót trên lớp sữa tươi đánh bọt bông tuyết và sốt caramel thơm lừng.', 45000.00, 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500', 1),
(24, 2, 'Americano Đá Tươi Mát', 'Hai shot Espresso đậm vị pha loãng nước lọc và đá lạnh, ít calo, giúp tỉnh táo tập trung học tập và làm việc.', 28000.00, 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=500', 1),
(25, 2, 'Cappuccino Bọt Sữa Tạo Hình', 'Cân bằng hoàn hảo giữa Espresso, sữa nóng và lớp bọt sữa dày mịn được thợ pha chế vẽ hình nghệ thuật tinh tế.', 40000.00, 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500', 1),
(26, 2, 'Mocha Socola Đậm Đà', 'Sự kết hợp ngọt ngào giữa cà phê Espresso và sốt sô-cô-la đen đậm vị, phủ thêm một lớp kem tươi bông xốp.', 45000.00, 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=500', 1),
(27, 2, 'Affogato Kem Vani Rót Cà Phê', 'Một viên kem Vani Madagascar ngọt béo lạnh buốt được tưới ngập shot cà phê Espresso nóng hổi nguyên chất.', 38000.00, 'https://images.unsplash.com/photo-1497636577773-f1231844b336?w=500', 1),
(28, 3, 'Gà Rán Giòn Sốt Cay Hàn Quốc', 'Đùi gà tẩm bột chiên vàng giòn rụm bên ngoài mọng nước bên trong, ngập sốt tương cay ngọt chuẩn vị Seoul.', 49000.00, 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=500', 1),
(29, 3, 'Khoai Tây Chiên Lắc Phô Mai', 'Khoai tây cọng Bỉ chiên vàng rụm phủ lớp bột phô mai cam béo ngậy thơm nức mũi, giòn ngon khó cưỡng.', 25000.00, 'https://images.unsplash.com/photo-1576107232684-1279f3908594?w=500', 1),
(30, 3, 'Tokbokki Phô Mai Kéo Sợi', 'Bánh gạo dẻo dai nấu trong sốt ớt Gochujang cay nồng cùng chả cá Hàn Quốc và lớp phô mai Mozzarella béo ngập.', 42000.00, 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500', 1),
(31, 3, 'Mực Vòng Chiên Giòn Tẩm Muối Tiêu', 'Khoanh mực tươi dày thịt tẩm bột chiên vàng giòn rụm chấm kèm sốt tương ớt mayonnaise đậm đà.', 45000.00, 'https://images.unsplash.com/photo-1585238342024-78d387f4a707?w=500', 1),
(32, 3, 'Xúc Xích Lốc Xoáy Phô Mai', 'Khoai tây cắt hình lốc xoáy bọc quanh cây xúc xích phô mai Đức giòn dai chiên vàng ruộm thơm lừng.', 28000.00, 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=500', 1),
(33, 3, 'Gà Xiên Nướng Teriyaki Mè Trắng', 'Ức gà phi lê ướp sốt Teriyaki Nhật Bản nướng vàng ươm thơm lừng rắc vừng mè thơm bùi ngào ngạt.', 32000.00, 'https://images.unsplash.com/photo-1562967914-608f82629710?w=500', 1),
(34, 3, 'Khoai Lang Kén Vừng Thơm', 'Khoai lang vàng ngọt bùi hòa nước cốt dừa và mè đen nắn tròn chiên vàng vỏ giòn ruột dẻo thơm ngậy.', 25000.00, 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=500', 1),
(35, 3, 'Cá Viên Chiên Nước Mắm Tỏi Ớt', 'Cá viên cá thác lác dai giòn đảo xém cạnh ngập trong sốt nước mắm tỏi ớt đường keo kẹo thơm nức mũi.', 35000.00, 'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=500', 1),
(36, 3, 'Bánh Tráng Cuộn Bơ Trứng Cút', 'Bánh tráng dẻo Tây Ninh cuộn tép khô, hành phi giòn, trứng cút béo ngậy rưới ngập sốt bơ trứng vàng ươm.', 25000.00, 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=500', 1),
(37, 3, 'Sủi Cảo Chiên Giòn Nhân Thịt Nấm', 'Vỏ sủi cảo chiên vàng rụm giòn tan bọc lớp nhân thịt băm, mộc nhĩ và tôm tươi thơm ngát vị dầu mè.', 35000.00, 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=500', 1),
(38, 3, 'Cánh Gà Sốt Bơ Tỏi Mật Ong', '3 miếng cánh gà chiên giòn áo đều lớp sốt bơ Pháp và tỏi phi vàng thơm quyện vị mật ong đậm đà bắt vị.', 48000.00, 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=500', 1),
(39, 3, 'Mini Burger Bò Phô Mai Nướng', 'Cặp bánh mì kẹp thịt bò Úc xay nướng than hoa, rau xà lách giòn và lát phô mai Cheddar tan chảy.', 45000.00, 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500', 1),
(40, 3, 'Bắp Xào Tép Bơ Hành Phi', 'Bắp ngọt vàng ươm xào thơm nức với bơ béo, tép đỏ mặn ngọt và hành lá thơm nồng ấm lòng ngày se lạnh.', 25000.00, 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=500', 1),
(41, 4, 'Bánh Tiramisu Cà Phê Ý', 'Từng lớp bánh Ladyfingers đẫm cà phê rượu rum xen lẫn kem phô mai Mascarpone béo ngậy rắc bột cacao cao cấp.', 42000.00, 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500', 1),
(42, 4, 'Croissant Phô Mai Trứng Muối', 'Bánh sừng bò ngàn lớp nướng vàng ruộm thơm mùi bơ Pháp bọc nhân sốt kim sa trứng muối tan chảy béo ngậy.', 38000.00, 'https://images.unsplash.com/photo-1587314168485-3236d6710814?w=500', 1),
(43, 4, 'Bánh Mousse Chanh Dây Nhiệt Đới', 'Lớp kem mousse sữa chua chanh dây chua chua ngọt thanh mát lạnh kết hợp lớp bánh bông lan mềm mịn tan ngay trên đầu lưỡi.', 38000.00, 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=500', 1),
(44, 4, 'Bánh Phô Mai Nướng Basque Cháy', 'Chiếc bánh Cheesecake kiểu Tây Ban Nha với lớp vỏ cháy caramel thơm lừng và phần nhân phô mai kem mềm mịn béo ngậy.', 45000.00, 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=500', 1),
(45, 4, 'Donut Socola Hạnh Nhân Giòn', 'Bánh donut chiên phồng xốp phủ lớp socola đen hảo hạng và rắc vụn hạnh nhân rang giòn thơm bùi.', 26000.00, 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500', 1),
(46, 4, 'Panna Cotta Dâu Rừng Quả Mọng', 'Tráng miệng kiểu Ý từ kem tươi sữa ngọt dịu núng nính, phủ lớp mứt dâu tây và quả việt quất tươi chua ngọt thanh tao.', 32000.00, 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500', 1),
(47, 4, 'Bánh Su Kem Phô Mai Vỏ Giòn Craquelin', '3 chiếc bánh su kem tròn xinh với lớp vỏ bánh giòn rụm bọc nhân kem sữa tươi phô mai thơm mát mát lạnh.', 30000.00, 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500', 1),
(48, 4, 'Bánh Cuộn Matcha Trà Xanh Đậu Đỏ', 'Cốt bánh cuộn mềm ẩm từ matcha Nhật Bản cuộn lớp kem tươi béo nhẹ và nhân mứt đậu đỏ ngọt bùi ăn ý.', 38000.00, 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=500', 1),
(49, 4, 'Tart Trái Cây Mùa Hè Rực Rỡ', 'Đế bánh tart bơ giòn tan chứa đầy kem trứng Custard béo ngậy xếp ngập kiwi, dâu tây và nho tươi mọng nước.', 40000.00, 'https://images.unsplash.com/photo-1508737027454-e6454ef45afd?w=500', 1),
(50, 4, 'Bánh Crepe Ngàn Lớp Sầu Riêng Ri6', 'Từng lớp bánh kếp mỏng như lụa xen kẽ lớp kem tươi và cơm sầu riêng Ri6 tươi nguyên chất thơm lừng nức tiếng.', 49000.00, 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=500', 1);

-- 9. Thêm Kích Thước Sản Phẩm (Size)
INSERT INTO `KichThuocSanPham` (`MaKichThuoc`, `MaSanPham`, `TenKichThuoc`, `GiaTangThem`) VALUES
(1, 1, 'Size Vừa (M)', 0.00),
(2, 1, 'Size Lớn (L)', 8000.00),
(3, 2, 'Size Vừa (M)', 0.00),
(4, 2, 'Size Lớn (L)', 8000.00),
(5, 3, 'Size Tiêu chuẩn', 0.00),
(6, 4, 'Size Tiêu chuẩn', 0.00),
(7, 5, 'Phần 2 miếng', 0.00),
(8, 5, 'Phần 4 miếng lớn', 45000.00);

-- 10. Thêm Nhóm Tùy Chọn (Option Groups)
INSERT INTO `NhomTuyChon` (`MaNhomTuyChon`, `MaSanPham`, `TenNhom`, `BatBuocChon`, `SoLuongToiDa`) VALUES
(1, 1, 'Lượng Đường', 1, 1),
(2, 1, 'Lượng Đá', 1, 1),
(3, 1, 'Topping Thêm', 0, 3),
(4, 2, 'Lượng Đường & Đá', 1, 1),
(5, 2, 'Topping Trái Cây', 0, 2);

-- 11. Thêm Tùy Chọn Chi Tiết (Options)
INSERT INTO `TuyChonChiTiet` (`MaTuyChon`, `MaNhomTuyChon`, `TenTuyChon`, `GiaTangThem`) VALUES
(1, 1, '100% Đường chuẩn', 0.00),
(2, 1, '70% Đường vừa', 0.00),
(3, 1, '50% Ít ngọt', 0.00),
(4, 2, '100% Đá mát lạnh', 0.00),
(5, 2, '50% Ít đá', 0.00),
(6, 2, 'Không đá', 0.00),
(7, 3, 'Trân châu hoàng kim', 7000.00),
(8, 3, 'Pudding trứng béo ngậy', 9000.00),
(9, 3, 'Thạch dừa giòn', 6000.00),
(10, 4, 'Bình thường (Đá & Đường chuẩn)', 0.00),
(11, 4, 'Ít ngọt & Ít đá', 0.00),
(12, 5, 'Đào miếng giòn thêm (2 miếng)', 10000.00),
(13, 5, 'Hạt chia thanh nhiệt', 5000.00);

-- 12. Thêm Giỏ Hàng cho Khách hàng
INSERT INTO `GioHang` (`MaGioHang`, `MaNguoiDung`) VALUES
(1, 3);

-- 13. Thêm Chi Tiết Giỏ Hàng
INSERT INTO `ChiTietGioHang` (`MaChiTietGioHang`, `MaGioHang`, `MaSanPham`, `MaKichThuoc`, `SoLuong`, `GhiChu`) VALUES
(1, 1, 1, 2, 2, 'Giao nhanh giúp em nhé');

-- 14. Thêm Tùy Chọn cho Chi Tiết Giỏ Hàng
INSERT INTO `ChiTietGioHangTuyChon` (`MaChiTietGioHang`, `MaTuyChon`) VALUES
(1, 2), -- 70% đường
(1, 5), -- 50% đá
(1, 7); -- Trân châu hoàng kim

-- 15. Thêm Đơn Đặt Hàng Mẫu
INSERT INTO `DonDatHang` (`MaDonHang`, `MaNguoiDung`, `MaDiaChi`, `MaNhanVienDuyet`, `TrangThaiDonHang`, `TongTienMon`, `PhiGiaoHang`, `TongThanhToan`, `GhiChuDonHang`, `NgayDat`) VALUES
(1, 3, 1, 1, 'HoanThanh', 86000.00, 15000.00, 101000.00, 'Để trước cửa phòng giúp mình', '2026-10-26 14:30:00'),
(2, 3, 1, 1, 'DangGiao', 64000.00, 15000.00, 79000.00, 'Không lấy đá nhiều', '2026-10-28 09:15:00');

-- 16. Thêm Chi Tiết Đơn Hàng
INSERT INTO `ChiTietDonHang` (`MaChiTietDonHang`, `MaDonHang`, `MaSanPham`, `MaKichThuoc`, `DonGia`, `SoLuong`, `ThanhTien`, `GhiChu`) VALUES
(1, 1, 1, 2, 43000.00, 2, 86000.00, 'Size L + Trân châu'),
(2, 2, 3, 5, 29000.00, 1, 29000.00, 'Cà phê muối'),
(3, 2, 1, 1, 35000.00, 1, 35000.00, 'Trà sữa size M');

-- 17. Thêm Tùy Chọn Đã Chốt của Đơn Hàng
INSERT INTO `ChiTietDonHangTuyChon` (`MaChiTietDonHang`, `MaTuyChon`, `GiaTaiThoiDiemDat`) VALUES
(1, 7, 7000.00);

-- 18. Thêm Hóa Đơn Thanh Toán
INSERT INTO `HoaDonThanhToan` (`MaHoaDon`, `MaDonHang`, `PhuongThucThanhToan`, `TrangThaiThanhToan`, `MaGiaoDich`, `SoTienThanhToan`, `ThoiGianThanhToan`) VALUES
(1, 1, 'ChuyenKhoan', 'DaThanhToan', 'VNPay_TXN_987654321', 101000.00, '2026-10-26 14:35:00'),
(2, 2, 'TienMat', 'ChuaThanhToan', NULL, 79000.00, NULL);

-- 19. Thêm Vận Chuyển Giao Hàng
INSERT INTO `GiaoHang` (`MaGiaoHang`, `MaDonHang`, `MaVanDon`, `TenTaiXe`, `SoDienThoaiTaiXe`, `TrangThaiGiaoHang`, `ThoiGianDuKienGiao`, `ThoiGianGiaoThanhCong`) VALUES
(1, 1, 'LALA_SHIP_20261026_01', 'Nguyễn Văn Tài', '0935123987', 'GiaoThanhCong', '2026-10-26 15:00:00', '2026-10-26 14:58:00'),
(2, 2, 'LALA_SHIP_20261028_02', 'Lê Hữu Phúc', '0905876321', 'DangGiao', '2026-10-28 10:00:00', NULL);

-- 20. Thêm Đánh Giá Sản Phẩm
INSERT INTO `DanhGiaSanPham` (`MaDanhGia`, `MaDonHang`, `MaSanPham`, `MaNguoiDung`, `SoSao`, `NoiDung`, `NgayDanhGia`) VALUES
(1, 1, 1, 3, 5, 'Trà sữa đậm vị cực kỳ ngon, trân châu mềm dẻo đúng chuẩn quán ruột!', '2026-10-26 16:00:00');

-- 21. Thêm Gợi Ý Món Ăn Yêu Thích (Kết quả thuật toán đề xuất)
INSERT INTO `GoiYMonAn` (`MaGoiY`, `MaNguoiDung`, `MaSanPham`, `DiemPhuHop`, `LyDoGoiY`) VALUES
(1, 3, 2, 4.85, 'Dựa trên thói quen yêu thích đồ uống trà hoa quả thanh mát của bạn'),
(2, 3, 3, 4.60, 'Món cà phê muối bán chạy nhất cửa hàng được nhiều thực khách gọi kèm'),
(3, 3, 6, 4.20, 'Món ăn kèm khoai tây lắc phô mai giòn thơm cực hợp khi dùng chung với trà sữa');
