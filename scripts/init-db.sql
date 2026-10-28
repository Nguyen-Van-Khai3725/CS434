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

-- 8. Thêm Sản Phẩm
INSERT INTO `SanPham` (`MaSanPham`, `MaDanhMuc`, `TenSanPham`, `MoTa`, `GiaGoc`, `HinhAnh`, `ConHang`) VALUES
(1, 1, 'Trà Sữa Trân Châu Hoàng Gia', 'Trà đen Ceylon đậm vị hòa quyện sữa tươi thanh trùng và trân châu đường đen dẻo dai', 35000.00, 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?w=500', 1),
(2, 1, 'Trà Đào Cam Sả Tươi Mát', 'Trà đen ủ lạnh kết hợp đào miếng vàng giòn, cam tươi mọng nước và hương sả nồng ấm', 39000.00, 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500', 1),
(3, 2, 'Cà Phê Muối Xứ Huế', 'Cà phê phin truyền thống thơm lừng phủ lớp kem muối béo ngậy độc đáo', 29000.00, 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500', 1),
(4, 2, 'Bạc Xỉu Sữa Tươi 3 Tầng', 'Sự pha trộn tinh tế giữa sữa đặc ngọt ngào, sữa tươi thanh béo và cà phê thơm dịu', 28000.00, 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500', 1),
(5, 3, 'Gà Rán Giòn Sốt Cay Hàn Quốc', '2 miếng đùi gà tẩm bột giòn tan phủ sốt tương cay ngọt đậm đà chuẩn vị Seoul', 49000.00, 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=500', 1),
(6, 3, 'Khoai Tây Chiên Lắc Phô Mai', 'Khoai tây cọng Bỉ chiên vàng giòn rụm phủ lớp bột phô mai béo thơm nức mũi', 25000.00, 'https://images.unsplash.com/photo-1576107232684-1279f3908594?w=500', 1),
(7, 4, 'Bánh Tiramisu Truyền Thống', 'Từng lớp bánh Ladyfingers đẫm cà phê rượu rum xen lẫn kem phô mai Mascarpone', 42000.00, 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500', 1);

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
