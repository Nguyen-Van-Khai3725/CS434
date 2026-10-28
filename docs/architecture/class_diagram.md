# SƠ ĐỒ LỚP ĐIỀU KHIỂN (CLASS DIAGRAM - 11 CONTROLLERS)
## BÁO CÁO MỤC 2.5: ĐẶC TẢ CHI TIẾT CÁC LỚP ĐIỀU KHIỂN

```mermaid
classDiagram
    class DieuKhienTruyCap {
        +DangKy(req, res)
        +DangNhap(req, res)
        +XacThucTaiKhoan(req, res)
        +LamMoiMaXacThuc(req, res)
        +DangXuat(req, res)
    }

    class DieuKhienDiaChi {
        +TaoMoiDiaChi(req, res)
        +LayDanhSachDiaChi(req, res)
        +XoaTheoMa(req, res)
        +LayChiTietDiaChi(req, res)
        +CapNhatDiaChi(req, res)
    }

    class DieuKhienGioHang {
        +ThemVaoGioHang(req, res)
        +CapNhatSoLuong(req, res)
        +XoaMonKhoiGio(req, res)
        +LayChiTietGioHang(req, res)
    }

    class DieuKhienDanhMuc {
        +TaoDanhMuc(req, res)
        +CapNhatDanhMuc(req, res)
        +LayDanhSachDanhMuc(req, res)
        +XoaDanhMucTheoMa(req, res)
        +LayChiTietDanhMuc(req, res)
    }

    class DieuKhienBangDieuKhien {
        +DieuKhienChung(req, res)
    }

    class DieuKhienNhomTuyChon {
        +TaoNhomTuyChon(req, res)
        +LayDanhSachNhom(req, res)
        +CapNhatNhom(req, res)
        +XoaNhom(req, res)
    }

    class DieuKhienTuyChon {
        +TaoTuyChon(req, res)
        +LayDanhSachTuyChon(req, res)
        +CapNhatTuyChon(req, res)
        +XoaTuyChon(req, res)
    }

    class DieuKhienDonHang {
        +XemDonHang(req, res)
        +TaoDonHang(req, res)
        +ThayDoiTrangThai(req, res)
        +HuyDonHang(req, res)
        +LayChiTietDonHang(req, res)
        +LayChiTietTheoNguoiDung(req, res)
        +LayTatCaDonHang(req, res)
        +LayDonHangCuaToi(req, res)
    }

    class DieuKhienSanPham {
        +TaoSanPham(req, res)
        +CapNhatSanPham(req, res)
        +LayTatCaSanPham(req, res)
        +LayChiTietSanPham(req, res)
        +XoaSanPham(req, res)
        +GoiYMonYeuThich(req, res)
        +LaySanPhamChoKhach(req, res)
        +LayChiTietMonChoKhach(req, res)
    }

    class DieuKhienKichThuoc {
        +TaoKichThuoc(req, res)
        +LayDanhSachKichThuoc(req, res)
        +CapNhatKichThuoc(req, res)
        +XoaKichThuoc(req, res)
    }

    class DieuKhienTaiTep {
        +TaiHinhAnhLen(req, res)
    }

    DieuKhienTruyCap ..> DieuKhienDiaChi : "quan he nguoi dung"
    DieuKhienGioHang ..> DieuKhienSanPham : "chua"
    DieuKhienSanPham ..> DieuKhienDanhMuc : "thuoc"
    DieuKhienSanPham ..> DieuKhienKichThuoc : "co"
    DieuKhienSanPham ..> DieuKhienNhomTuyChon : "co"
    DieuKhienNhomTuyChon ..> DieuKhienTuyChon : "chua"
    DieuKhienDonHang ..> DieuKhienGioHang : "chuyen tu"
    DieuKhienBangDieuKhien ..> DieuKhienDonHang : "thong ke"
    DieuKhienBangDieuKhien ..> DieuKhienSanPham : "thong ke"
```

