# SƠ ĐỒ THỰC THỂ QUAN HỆ (ERD - ENTITY RELATIONSHIP DIAGRAM)
## DỰ ÁN WEBSITE KINH DOANH ĐỒ ĂN THỨC UỐNG (21 BẢNG DỮ LIỆU)

```mermaid
erDiagram
    VaiTro ||--o{ NguoiDung : "co"
    NguoiDung ||--o{ DiaChiGiaoHang : "so huu"
    NguoiDung ||--o| NhanVien : "la"
    NguoiDung ||--o| GioHang : "co"
    NguoiDung ||--o{ DonDatHang : "dat"
    NguoiDung ||--o{ DanhGiaSanPham : "danh gia"
    NguoiDung ||--o{ GoiYMonAn : "nhan goi y"

    NhanVien ||--o{ ChamCong : "co"
    NhanVien ||--o{ BangLuong : "nhan"
    NhanVien ||--o{ DonDatHang : "phe duyet"

    DanhMucSanPham ||--o{ SanPham : "chua"
    SanPham ||--o{ KichThuocSanPham : "co cac size"
    SanPham ||--o{ NhomTuyChon : "co cac nhom"
    NhomTuyChon ||--o{ TuyChonChiTiet : "chua tuy chon"
    SanPham ||--o{ ChiTietGioHang : "duoc them vao"
    SanPham ||--o{ ChiTietDonHang : "duoc dat"
    SanPham ||--o{ DanhGiaSanPham : "nhan danh gia"
    SanPham ||--o{ GoiYMonAn : "duoc de xuat"

    GioHang ||--o{ ChiTietGioHang : "chua"
    KichThuocSanPham ||--o{ ChiTietGioHang : "ap dung cho"
    ChiTietGioHang ||--o{ ChiTietGioHangTuyChon : "chua"
    TuyChonChiTiet ||--o{ ChiTietGioHangTuyChon : "thuoc"

    DiaChiGiaoHang ||--o{ DonDatHang : "giao toi"
    DonDatHang ||--o{ ChiTietDonHang : "chua"
    KichThuocSanPham ||--o{ ChiTietDonHang : "kich thuoc da chon"
    ChiTietDonHang ||--o{ ChiTietDonHangTuyChon : "chua"
    TuyChonChiTiet ||--o{ ChiTietDonHangTuyChon : "tuy chon da chon"

    DonDatHang ||--|| HoaDonThanhToan : "thanh toan bang"
    DonDatHang ||--|| GiaoHang : "van chuyen boi"
    DonDatHang ||--o{ DanhGiaSanPham : "duoc danh gia"

    VaiTro {
        int MaVaiTro PK
        string TenVaiTro
        string MoTa
    }

    NguoiDung {
        int MaNguoiDung PK
        int MaVaiTro FK
        string HoVaTen
        string Email
        string MatKhau
        string SoDienThoai
        string AnhDaiDien
        tinyint TrangThaiHoatDong
        datetime NgayTao
        datetime NgayCapNhat
    }

    DiaChiGiaoHang {
        int MaDiaChi PK
        int MaNguoiDung FK
        string TenNguoiNhan
        string SoDienThoaiNhan
        string DiaChiChiTiet
        string PhuongXa
        string QuanHuyen
        string TinhThanhPho
        tinyint LaDiaChiMacDinh
    }

    NhanVien {
        int MaNhanVien PK
        int MaNguoiDung FK
        string ChucVu
        decimal LuongCoBan
        date NgayVaoLam
    }

    ChamCong {
        int MaChamCong PK
        int MaNhanVien FK
        date NgayLamViec
        time GioVao
        time GioRa
        decimal SoCong
        string TinhTrang
        text GhiChu
    }

    BangLuong {
        int MaBangLuong PK
        int MaNhanVien FK
        int Thang
        int Nam
        decimal TongSoCong
        decimal TongLuong
        string TrangThaiChiTra
        datetime NgayTinhLuong
    }

    DanhMucSanPham {
        int MaDanhMuc PK
        string TenDanhMuc
        text MoTa
        string HinhAnh
        tinyint TrangThaiHienThi
    }

    SanPham {
        int MaSanPham PK
        int MaDanhMuc FK
        string TenSanPham
        text MoTa
        decimal GiaGoc
        string HinhAnh
        tinyint ConHang
        datetime NgayTao
    }

    KichThuocSanPham {
        int MaKichThuoc PK
        int MaSanPham FK
        string TenKichThuoc
        decimal GiaTangThem
    }

    NhomTuyChon {
        int MaNhomTuyChon PK
        int MaSanPham FK
        string TenNhom
        tinyint BatBuocChon
        int SoLuongToiDa
    }

    TuyChonChiTiet {
        int MaTuyChon PK
        int MaNhomTuyChon FK
        string TenTuyChon
        decimal GiaTangThem
    }

    GioHang {
        int MaGioHang PK
        int MaNguoiDung FK
        datetime NgayTao
    }

    ChiTietGioHang {
        int MaChiTietGioHang PK
        int MaGioHang FK
        int MaSanPham FK
        int MaKichThuoc FK
        int SoLuong
        string GhiChu
    }

    ChiTietGioHangTuyChon {
        int MaChiTietGioHang PK,FK
        int MaTuyChon PK,FK
    }

    DonDatHang {
        int MaDonHang PK
        int MaNguoiDung FK
        int MaDiaChi FK
        int MaNhanVienDuyet FK
        string TrangThaiDonHang
        decimal TongTienMon
        decimal PhiGiaoHang
        decimal TongThanhToan
        text GhiChuDonHang
        datetime NgayDat
        datetime NgayCapNhat
    }

    ChiTietDonHang {
        int MaChiTietDonHang PK
        int MaDonHang FK
        int MaSanPham FK
        int MaKichThuoc FK
        decimal DonGia
        int SoLuong
        decimal ThanhTien
        string GhiChu
    }

    ChiTietDonHangTuyChon {
        int MaChiTietDonHang PK,FK
        int MaTuyChon PK,FK
        decimal GiaTaiThoiDiemDat
    }

    HoaDonThanhToan {
        int MaHoaDon PK
        int MaDonHang FK
        string PhuongThucThanhToan
        string TrangThaiThanhToan
        string MaGiaoDich
        decimal SoTienThanhToan
        datetime ThoiGianThanhToan
    }

    GiaoHang {
        int MaGiaoHang PK
        int MaDonHang FK
        string MaVanDon
        string TenTaiXe
        string SoDienThoaiTaiXe
        string TrangThaiGiaoHang
        datetime ThoiGianDuKienGiao
        datetime ThoiGianGiaoThanhCong
    }

    DanhGiaSanPham {
        int MaDanhGia PK
        int MaDonHang FK
        int MaSanPham FK
        int MaNguoiDung FK
        int SoSao
        text NoiDung
        datetime NgayDanhGia
    }

    GoiYMonAn {
        int MaGoiY PK
        int MaNguoiDung FK
        int MaSanPham FK
        decimal DiemPhuHop
        string LyDoGoiY
        datetime NgayCapNhat
    }
```

