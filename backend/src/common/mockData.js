/**
 * Initial in-memory data matching init-db.sql
 * Guarantees zero-downtime testing and standalone operation.
 */
const mockStore = {
  roles: [
    { MaVaiTro: 1, TenVaiTro: 'QuanTriVien', MoTa: 'Quản trị viên toàn quyền' },
    { MaVaiTro: 2, TenVaiTro: 'NhanVien', MoTa: 'Nhân viên cửa hàng' },
    { MaVaiTro: 3, TenVaiTro: 'KhachHang', MoTa: 'Khách hàng đặt món' }
  ],
  users: [
    {
      MaNguoiDung: 1,
      MaVaiTro: 1,
      HoVaTen: 'Huỳnh Tấn Lộc (Admin)',
      Email: 'admin@fnb.vn',
      MatKhau: '$2a$10$yL.ypgaViTQdRFA.layviupyG7AUoTMdvXfcELidy/Xu5c2S3IjFm', // Admin@123
      SoDienThoai: '0378052448',
      TrangThaiHoatDong: 1
    },
    {
      MaNguoiDung: 2,
      MaVaiTro: 2,
      HoVaTen: 'Trần Tiến Đạt (Staff)',
      Email: 'staff@fnb.vn',
      MatKhau: '$2a$10$yL.ypgaViTQdRFA.layviupyG7AUoTMdvXfcELidy/Xu5c2S3IjFm', // Staff@123
      SoDienThoai: '0905123456',
      TrangThaiHoatDong: 1
    },
    {
      MaNguoiDung: 3,
      MaVaiTro: 3,
      HoVaTen: 'Nguyễn Văn Khách (User)',
      Email: 'khachhang@fnb.vn',
      MatKhau: '$2a$10$yL.ypgaViTQdRFA.layviupyG7AUoTMdvXfcELidy/Xu5c2S3IjFm', // Customer@123
      SoDienThoai: '0912345678',
      TrangThaiHoatDong: 1
    }
  ],
  addresses: [
    {
      MaDiaChi: 1,
      MaNguoiDung: 3,
      TenNguoiNhan: 'Nguyễn Văn Khách',
      SoDienThoaiNhan: '0912345678',
      DiaChiChiTiet: 'Số 254 Nguyễn Văn Linh',
      PhuongXa: 'Thạc Gián',
      QuanHuyen: 'Thanh Khê',
      TinhThanhPho: 'Đà Nẵng',
      LaDiaChiMacDinh: 1
    }
  ],
  categories: [
    {
      MaDanhMuc: 1,
      TenDanhMuc: 'Trà Sữa & Trà Trái Cây',
      MoTa: 'Trà sữa đậm vị thơm ngon, thạch giòn béo ngậy và trà thanh mát giải nhiệt',
      HinhAnh: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?w=500',
      TrangThaiHienThi: 1
    },
    {
      MaDanhMuc: 2,
      TenDanhMuc: 'Cà Phê Truyền Thống & Hiện Đại',
      MoTa: 'Hạt cà phê Robusta và Arabica rang xay nguyên chất đậm đà gu Việt',
      HinhAnh: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500',
      TrangThaiHienThi: 1
    },
    {
      MaDanhMuc: 3,
      TenDanhMuc: 'Thức Ăn Nhanh & Món Ăn Vặt',
      MoTa: 'Gà rán giòn rụm, khoai tây chiên lắc phô mai, bánh tráng bơ thơm nức',
      HinhAnh: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=500',
      TrangThaiHienThi: 1
    },
    {
      MaDanhMuc: 4,
      TenDanhMuc: 'Bánh Ngọt & Tráng Miệng',
      MoTa: 'Bánh ngọt mềm mịn, pudding béo thơm hảo hạng kết hợp hoàn hảo',
      HinhAnh: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500',
      TrangThaiHienThi: 1
    }
  ],
  products: [
    {
      MaSanPham: 1,
      MaDanhMuc: 1,
      TenSanPham: 'Trà Sữa Trân Châu Hoàng Gia',
      MoTa: 'Trà đen Ceylon đậm vị hòa quyện sữa tươi thanh trùng và trân châu đường đen dẻo dai',
      GiaGoc: 35000,
      HinhAnh: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?w=500',
      ConHang: 1,
      Rating: 4.9,
      LuotDat: 120
    },
    {
      MaSanPham: 2,
      MaDanhMuc: 1,
      TenSanPham: 'Trà Đào Cam Sả Tươi Mát',
      MoTa: 'Trà đen ủ lạnh kết hợp đào miếng vàng giòn, cam tươi mọng nước và hương sả nồng ấm',
      GiaGoc: 39000,
      HinhAnh: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500',
      ConHang: 1,
      Rating: 4.8,
      LuotDat: 98
    },
    {
      MaSanPham: 3,
      MaDanhMuc: 2,
      TenSanPham: 'Cà Phê Muối Xứ Huế',
      MoTa: 'Cà phê phin truyền thống thơm lừng phủ lớp kem muối béo ngậy độc đáo',
      GiaGoc: 29000,
      HinhAnh: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500',
      ConHang: 1,
      Rating: 4.7,
      LuotDat: 150
    },
    {
      MaSanPham: 4,
      MaDanhMuc: 2,
      TenSanPham: 'Bạc Xỉu Sữa Tươi 3 Tầng',
      MoTa: 'Sự pha trộn tinh tế giữa sữa đặc ngọt ngào, sữa tươi thanh béo và cà phê thơm dịu',
      GiaGoc: 28000,
      HinhAnh: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500',
      ConHang: 1,
      Rating: 4.6,
      LuotDat: 85
    },
    {
      MaSanPham: 5,
      MaDanhMuc: 3,
      TenSanPham: 'Gà Rán Giòn Sốt Cay Hàn Quốc',
      MoTa: '2 miếng đùi gà tẩm bột giòn tan phủ sốt tương cay ngọt đậm đà chuẩn vị Seoul',
      GiaGoc: 49000,
      HinhAnh: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=500',
      ConHang: 1,
      Rating: 4.9,
      LuotDat: 210
    },
    {
      MaSanPham: 6,
      MaDanhMuc: 3,
      TenSanPham: 'Khoai Tây Chiên Lắc Phô Mai',
      MoTa: 'Khoai tây cọng Bỉ chiên vàng giòn rụm phủ lớp bột phô mai béo thơm nức mũi',
      GiaGoc: 25000,
      HinhAnh: 'https://images.unsplash.com/photo-1576107232684-1279f3908594?w=500',
      ConHang: 1,
      Rating: 4.5,
      LuotDat: 76
    },
    {
      MaSanPham: 7,
      MaDanhMuc: 4,
      TenSanPham: 'Bánh Tiramisu Truyền Thống',
      MoTa: 'Từng lớp bánh Ladyfingers đẫm cà phê rượu rum xen lẫn kem phô mai Mascarpone',
      GiaGoc: 42000,
      HinhAnh: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500',
      ConHang: 1,
      Rating: 4.9,
      LuotDat: 64
    }
  ],
  sizes: [
    { MaKichThuoc: 1, MaSanPham: 1, TenKichThuoc: 'Size Vừa (M)', GiaTangThem: 0 },
    { MaKichThuoc: 2, MaSanPham: 1, TenKichThuoc: 'Size Lớn (L)', GiaTangThem: 8000 },
    { MaKichThuoc: 3, MaSanPham: 2, TenKichThuoc: 'Size Vừa (M)', GiaTangThem: 0 },
    { MaKichThuoc: 4, MaSanPham: 2, TenKichThuoc: 'Size Lớn (L)', GiaTangThem: 8000 },
    { MaKichThuoc: 5, MaSanPham: 3, TenKichThuoc: 'Size Tiêu chuẩn', GiaTangThem: 0 },
    { MaKichThuoc: 6, MaSanPham: 4, TenKichThuoc: 'Size Tiêu chuẩn', GiaTangThem: 0 },
    { MaKichThuoc: 7, MaSanPham: 5, TenKichThuoc: 'Phần 2 miếng', GiaTangThem: 0 },
    { MaKichThuoc: 8, MaSanPham: 5, TenKichThuoc: 'Phần 4 miếng lớn', GiaTangThem: 45000 }
  ],
  optionGroups: [
    { MaNhomTuyChon: 1, MaSanPham: 1, TenNhom: 'Lượng Đường', BatBuocChon: 1, SoLuongToiDa: 1 },
    { MaNhomTuyChon: 2, MaSanPham: 1, TenNhom: 'Lượng Đá', BatBuocChon: 1, SoLuongToiDa: 1 },
    { MaNhomTuyChon: 3, MaSanPham: 1, TenNhom: 'Topping Thêm', BatBuocChon: 0, SoLuongToiDa: 3 },
    { MaNhomTuyChon: 4, MaSanPham: 2, TenNhom: 'Lượng Đường & Đá', BatBuocChon: 1, SoLuongToiDa: 1 },
    { MaNhomTuyChon: 5, MaSanPham: 2, TenNhom: 'Topping Trái Cây', BatBuocChon: 0, SoLuongToiDa: 2 }
  ],
  options: [
    { MaTuyChon: 1, MaNhomTuyChon: 1, TenTuyChon: '100% Đường chuẩn', GiaTangThem: 0 },
    { MaTuyChon: 2, MaNhomTuyChon: 1, TenTuyChon: '70% Đường vừa', GiaTangThem: 0 },
    { MaTuyChon: 3, MaNhomTuyChon: 1, TenTuyChon: '50% Ít ngọt', GiaTangThem: 0 },
    { MaTuyChon: 4, MaNhomTuyChon: 2, TenTuyChon: '100% Đá mát lạnh', GiaTangThem: 0 },
    { MaTuyChon: 5, MaNhomTuyChon: 2, TenTuyChon: '50% Ít đá', GiaTangThem: 0 },
    { MaTuyChon: 6, MaNhomTuyChon: 2, TenTuyChon: 'Không đá', GiaTangThem: 0 },
    { MaTuyChon: 7, MaNhomTuyChon: 3, TenTuyChon: 'Trân châu hoàng kim', GiaTangThem: 7000 },
    { MaTuyChon: 8, MaNhomTuyChon: 3, TenTuyChon: 'Pudding trứng béo ngậy', GiaTangThem: 9000 },
    { MaTuyChon: 9, MaNhomTuyChon: 3, TenTuyChon: 'Thạch dừa giòn', GiaTangThem: 6000 },
    { MaTuyChon: 10, MaNhomTuyChon: 4, TenTuyChon: 'Bình thường (Đá & Đường chuẩn)', GiaTangThem: 0 },
    { MaTuyChon: 11, MaNhomTuyChon: 4, TenTuyChon: 'Ít ngọt & Ít đá', GiaTangThem: 0 },
    { MaTuyChon: 12, MaNhomTuyChon: 5, TenTuyChon: 'Đào miếng giòn thêm (2 miếng)', GiaTangThem: 10000 },
    { MaTuyChon: 13, MaNhomTuyChon: 5, TenTuyChon: 'Hạt chia thanh nhiệt', GiaTangThem: 5000 }
  ],
  cartItems: [
    {
      MaChiTietGioHang: 1,
      MaNguoiDung: 3,
      MaSanPham: 1,
      TenSanPham: 'Trà Sữa Trân Châu Hoàng Gia',
      MaKichThuoc: 2,
      TenKichThuoc: 'Size Lớn (L)',
      GiaKichThuoc: 8000,
      DonGia: 43000,
      SoLuong: 2,
      GhiChu: 'Giao nhanh giúp em nhé',
      HinhAnh: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?w=500',
      TuyChon: [
        { MaTuyChon: 2, TenTuyChon: '70% Đường vừa', GiaTangThem: 0 },
        { MaTuyChon: 5, TenTuyChon: '50% Ít đá', GiaTangThem: 0 },
        { MaTuyChon: 7, TenTuyChon: 'Trân châu hoàng kim', GiaTangThem: 7000 }
      ]
    }
  ],
  orders: [
    {
      MaDonHang: 1,
      MaNguoiDung: 3,
      HoVaTen: 'Nguyễn Văn Khách',
      SoDienThoai: '0912345678',
      DiaChiGiao: 'Số 254 Nguyễn Văn Linh, Thạc Gián, Thanh Khê, Đà Nẵng',
      TrangThaiDonHang: 'HoanThanh',
      TongTienMon: 86000,
      PhiGiaoHang: 15000,
      TongThanhToan: 101000,
      PhuongThucThanhToan: 'ChuyenKhoan',
      TrangThaiThanhToan: 'DaThanhToan',
      MaVanDon: 'LALA_SHIP_20261026_01',
      TenTaiXe: 'Nguyễn Văn Tài',
      NgayDat: '2026-10-26T14:30:00.000Z',
      ChiTiet: [
        {
          MaSanPham: 1,
          TenSanPham: 'Trà Sữa Trân Châu Hoàng Gia',
          TenKichThuoc: 'Size Lớn (L)',
          DonGia: 43000,
          SoLuong: 2,
          ThanhTien: 86000
        }
      ]
    },
    {
      MaDonHang: 2,
      MaNguoiDung: 3,
      HoVaTen: 'Nguyễn Văn Khách',
      SoDienThoai: '0912345678',
      DiaChiGiao: 'Số 254 Nguyễn Văn Linh, Thạc Gián, Thanh Khê, Đà Nẵng',
      TrangThaiDonHang: 'DangGiao',
      TongTienMon: 64000,
      PhiGiaoHang: 15000,
      TongThanhToan: 79000,
      PhuongThucThanhToan: 'TienMat',
      TrangThaiThanhToan: 'ChuaThanhToan',
      MaVanDon: 'LALA_SHIP_20261028_02',
      TenTaiXe: 'Lê Hữu Phúc',
      NgayDat: '2026-10-28T09:15:00.000Z',
      ChiTiet: [
        {
          MaSanPham: 3,
          TenSanPham: 'Cà Phê Muối Xứ Huế',
          TenKichThuoc: 'Size Tiêu chuẩn',
          DonGia: 29000,
          SoLuong: 1,
          ThanhTien: 29000
        },
        {
          MaSanPham: 1,
          TenSanPham: 'Trà Sữa Trân Châu Hoàng Gia',
          TenKichThuoc: 'Size Vừa (M)',
          DonGia: 35000,
          SoLuong: 1,
          ThanhTien: 35000
        }
      ]
    }
  ],
  staffs: [
    {
      MaNhanVien: 1,
      MaNguoiDung: 2,
      HoVaTen: 'Trần Tiến Đạt',
      Email: 'staff@fnb.vn',
      ChucVu: 'Pha chế & Quản lý ca',
      LuongCoBan: 6500000,
      NgayVaoLam: '2026-09-01'
    }
  ],
  timesheets: [
    {
      MaChamCong: 1,
      MaNhanVien: 1,
      NgayLamViec: '2026-10-25',
      GioVao: '07:55',
      GioRa: '17:05',
      SoCong: 1.0,
      TinhTrang: 'DungGio',
      GhiChu: 'Hoàn thành tốt ca trực sáng'
    },
    {
      MaChamCong: 2,
      MaNhanVien: 1,
      NgayLamViec: '2026-10-26',
      GioVao: '08:00',
      GioRa: '17:00',
      SoCong: 1.0,
      TinhTrang: 'DungGio',
      GhiChu: 'Trực quầy pha chế chính'
    }
  ],
  payrolls: [
    {
      MaBangLuong: 1,
      MaNhanVien: 1,
      Thang: 10,
      Nam: 2026,
      TongSoCong: 26.0,
      TongLuong: 6500000,
      TrangThaiChiTra: 'DaChiTra'
    }
  ]
};

module.exports = mockStore;
