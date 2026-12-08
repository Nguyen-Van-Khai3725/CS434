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
      VaiTro: 'QuanTriVien',
      HoVaTen: 'Huỳnh Tấn Lộc (Admin)',
      Email: 'admin@fnb.vn',
      MatKhau: '$2a$10$d0ewJ0Ex5FKtVIowSfjphulu.HhrgqrWYh9y8u2tbnsh9k8BnpzXC', // Admin@123
      SoDienThoai: '0378052448',
      TrangThaiHoatDong: 1
    },
    {
      MaNguoiDung: 2,
      MaVaiTro: 2,
      VaiTro: 'NhanVien',
      HoVaTen: 'Trần Tiến Đạt (Staff)',
      Email: 'staff@fnb.vn',
      MatKhau: '$2a$10$mZ7TtrANtF4ay0i/Cmt9t.YTrlvDbJNqGVoE0RfrEAmMwDDMSu0LG', // Staff@123
      SoDienThoai: '0905123456',
      TrangThaiHoatDong: 1
    },
    {
      MaNguoiDung: 3,
      MaVaiTro: 3,
      VaiTro: 'KhachHang',
      HoVaTen: 'Nguyễn Văn Khách (User)',
      Email: 'khachhang@fnb.vn',
      MatKhau: '$2a$10$9EOMOhgW99.EAUOeevl/V.p/Fqn/7PwHIe3Oc6u/CZHXPRP4cVO.i', // Customer@123
      SoDienThoai: '0912345678',
      TrangThaiHoatDong: 1
    },
    {
      MaNguoiDung: 4,
      MaVaiTro: 3,
      VaiTro: 'KhachHang',
      HoVaTen: 'loc',
      Email: 'jerryhlgame@gmail.com',
      MatKhau: '$2a$10$mWaKeYOUFGh6UQvnZWaTLOpH1qByTK/g6x.ViOgKea2wewGHkfu0a', // Customer@123
      SoDienThoai: '012345678',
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
    },
    {
      MaDiaChi: 2,
      MaNguoiDung: 4,
      TenNguoiNhan: 'loc',
      SoDienThoaiNhan: '012345678',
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
          "MaSanPham": 1,
          "MaDanhMuc": 1,
          "TenSanPham": "Trà Sữa Trân Châu Hoàng Gia",
          "MoTa": "Trà đen Ceylon thượng hạng hòa sữa tươi thanh trùng, trân châu đen dẻo quánh nấu đường mía thơm lừng.",
          "GiaGoc": 35000,
          "HinhAnh": "https://images.unsplash.com/photo-1756132540944-ad87ca91f358?w=500",
          "Rating": 4.9,
          "LuotDat": 420,
          "badge": "Signature",
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 1,
                  "TenKichThuoc": "Size Vừa (M) 500ml",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 2,
                  "TenKichThuoc": "Size Lớn (L) 700ml",
                  "GiaTangThem": 8000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 1,
                  "TenNhom": "Mức Độ Ngọt (Đường)",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 1,
                          "TenTuyChon": "100% Đường chuẩn vị",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 2,
                          "TenTuyChon": "70% Ngọt vừa thanh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 3,
                          "TenTuyChon": "50% Ít ngọt heathy",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 4,
                          "TenTuyChon": "0% Không đường",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 2,
                  "TenNhom": "Lượng Đá Mát Lạnh",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 5,
                          "TenTuyChon": "100% Đá mát lạnh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 6,
                          "TenTuyChon": "50% Ít đá",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 7,
                          "TenTuyChon": "Không đá (Uống lạnh)",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 8,
                          "TenTuyChon": "Uống nóng (Ấm)",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 3,
                  "TenNhom": "Topping Cao Cấp Thêm",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 3,
                  "Options": [
                      {
                          "MaTuyChon": 9,
                          "TenTuyChon": "Trân châu hoàng kim",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 10,
                          "TenTuyChon": "Pudding trứng béo ngậy",
                          "GiaTangThem": 9000
                      },
                      {
                          "MaTuyChon": 11,
                          "TenTuyChon": "Thạch dừa giòn sần sật",
                          "GiaTangThem": 6000
                      },
                      {
                          "MaTuyChon": 12,
                          "TenTuyChon": "Kem Cheese phô mai mặn",
                          "GiaTangThem": 12000
                      },
                      {
                          "MaTuyChon": 13,
                          "TenTuyChon": "Đào miếng giòn thêm (2 miếng)",
                          "GiaTangThem": 10000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 2,
          "MaDanhMuc": 1,
          "TenSanPham": "Trà Đào Cam Sả Tươi Mát",
          "MoTa": "Trà đen ủ lạnh kết hợp đào miếng vàng giòn, cam tươi mọng nước và hương sả nồng ấm giải nhiệt sảng khoái.",
          "GiaGoc": 39000,
          "HinhAnh": "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500",
          "Rating": 4.8,
          "LuotDat": 380,
          "badge": "Best Seller",
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 1,
                  "TenKichThuoc": "Size Vừa (M) 500ml",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 2,
                  "TenKichThuoc": "Size Lớn (L) 700ml",
                  "GiaTangThem": 8000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 1,
                  "TenNhom": "Mức Độ Ngọt (Đường)",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 1,
                          "TenTuyChon": "100% Đường chuẩn vị",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 2,
                          "TenTuyChon": "70% Ngọt vừa thanh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 3,
                          "TenTuyChon": "50% Ít ngọt heathy",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 4,
                          "TenTuyChon": "0% Không đường",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 2,
                  "TenNhom": "Lượng Đá Mát Lạnh",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 5,
                          "TenTuyChon": "100% Đá mát lạnh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 6,
                          "TenTuyChon": "50% Ít đá",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 7,
                          "TenTuyChon": "Không đá (Uống lạnh)",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 8,
                          "TenTuyChon": "Uống nóng (Ấm)",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 3,
                  "TenNhom": "Topping Cao Cấp Thêm",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 3,
                  "Options": [
                      {
                          "MaTuyChon": 9,
                          "TenTuyChon": "Trân châu hoàng kim",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 10,
                          "TenTuyChon": "Pudding trứng béo ngậy",
                          "GiaTangThem": 9000
                      },
                      {
                          "MaTuyChon": 11,
                          "TenTuyChon": "Thạch dừa giòn sần sật",
                          "GiaTangThem": 6000
                      },
                      {
                          "MaTuyChon": 12,
                          "TenTuyChon": "Kem Cheese phô mai mặn",
                          "GiaTangThem": 12000
                      },
                      {
                          "MaTuyChon": 13,
                          "TenTuyChon": "Đào miếng giòn thêm (2 miếng)",
                          "GiaTangThem": 10000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 3,
          "MaDanhMuc": 1,
          "TenSanPham": "Matcha Latte Kem Trứng Khò",
          "MoTa": "Bột matcha Uji Nhật Bản nguyên chất thơm nồng phủ lớp kem trứng béo ngậy được khò lửa xém mặt thơm nức.",
          "GiaGoc": 45000,
          "HinhAnh": "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=500",
          "Rating": 4.9,
          "LuotDat": 295,
          "badge": "Hot Trend",
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 1,
                  "TenKichThuoc": "Size Vừa (M) 500ml",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 2,
                  "TenKichThuoc": "Size Lớn (L) 700ml",
                  "GiaTangThem": 8000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 1,
                  "TenNhom": "Mức Độ Ngọt (Đường)",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 1,
                          "TenTuyChon": "100% Đường chuẩn vị",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 2,
                          "TenTuyChon": "70% Ngọt vừa thanh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 3,
                          "TenTuyChon": "50% Ít ngọt heathy",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 4,
                          "TenTuyChon": "0% Không đường",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 2,
                  "TenNhom": "Lượng Đá Mát Lạnh",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 5,
                          "TenTuyChon": "100% Đá mát lạnh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 6,
                          "TenTuyChon": "50% Ít đá",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 7,
                          "TenTuyChon": "Không đá (Uống lạnh)",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 8,
                          "TenTuyChon": "Uống nóng (Ấm)",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 3,
                  "TenNhom": "Topping Cao Cấp Thêm",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 3,
                  "Options": [
                      {
                          "MaTuyChon": 9,
                          "TenTuyChon": "Trân châu hoàng kim",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 10,
                          "TenTuyChon": "Pudding trứng béo ngậy",
                          "GiaTangThem": 9000
                      },
                      {
                          "MaTuyChon": 11,
                          "TenTuyChon": "Thạch dừa giòn sần sật",
                          "GiaTangThem": 6000
                      },
                      {
                          "MaTuyChon": 12,
                          "TenTuyChon": "Kem Cheese phô mai mặn",
                          "GiaTangThem": 12000
                      },
                      {
                          "MaTuyChon": 13,
                          "TenTuyChon": "Đào miếng giòn thêm (2 miếng)",
                          "GiaTangThem": 10000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 4,
          "MaDanhMuc": 1,
          "TenSanPham": "Trà Sữa Oolong Nướng Đài Loan",
          "MoTa": "Lá trà Oolong được sao nướng nhiệt cao tạo hậu vị khói caramel đặc trưng, thơm đậm đà béo ngậy.",
          "GiaGoc": 38000,
          "HinhAnh": "https://images.unsplash.com/photo-1743310835057-560495386d45?w=500",
          "Rating": 4.8,
          "LuotDat": 340,
          "badge": "Đậm Vị Trà",
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 1,
                  "TenKichThuoc": "Size Vừa (M) 500ml",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 2,
                  "TenKichThuoc": "Size Lớn (L) 700ml",
                  "GiaTangThem": 8000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 1,
                  "TenNhom": "Mức Độ Ngọt (Đường)",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 1,
                          "TenTuyChon": "100% Đường chuẩn vị",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 2,
                          "TenTuyChon": "70% Ngọt vừa thanh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 3,
                          "TenTuyChon": "50% Ít ngọt heathy",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 4,
                          "TenTuyChon": "0% Không đường",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 2,
                  "TenNhom": "Lượng Đá Mát Lạnh",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 5,
                          "TenTuyChon": "100% Đá mát lạnh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 6,
                          "TenTuyChon": "50% Ít đá",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 7,
                          "TenTuyChon": "Không đá (Uống lạnh)",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 8,
                          "TenTuyChon": "Uống nóng (Ấm)",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 3,
                  "TenNhom": "Topping Cao Cấp Thêm",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 3,
                  "Options": [
                      {
                          "MaTuyChon": 9,
                          "TenTuyChon": "Trân châu hoàng kim",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 10,
                          "TenTuyChon": "Pudding trứng béo ngậy",
                          "GiaTangThem": 9000
                      },
                      {
                          "MaTuyChon": 11,
                          "TenTuyChon": "Thạch dừa giòn sần sật",
                          "GiaTangThem": 6000
                      },
                      {
                          "MaTuyChon": 12,
                          "TenTuyChon": "Kem Cheese phô mai mặn",
                          "GiaTangThem": 12000
                      },
                      {
                          "MaTuyChon": 13,
                          "TenTuyChon": "Đào miếng giòn thêm (2 miếng)",
                          "GiaTangThem": 10000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 5,
          "MaDanhMuc": 1,
          "TenSanPham": "Trà Sữa Khoai Môn Tím Dẻo",
          "MoTa": "Khoai môn tươi nghiền nhuyễn bùi bùi hòa cùng cốt trà sữa thơm béo sánh mịn, màu tím pastel bắt mắt.",
          "GiaGoc": 40000,
          "HinhAnh": "https://images.unsplash.com/photo-1561047029-3000c68339ca?w=500",
          "Rating": 4.7,
          "LuotDat": 275,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 1,
                  "TenKichThuoc": "Size Vừa (M) 500ml",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 2,
                  "TenKichThuoc": "Size Lớn (L) 700ml",
                  "GiaTangThem": 8000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 1,
                  "TenNhom": "Mức Độ Ngọt (Đường)",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 1,
                          "TenTuyChon": "100% Đường chuẩn vị",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 2,
                          "TenTuyChon": "70% Ngọt vừa thanh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 3,
                          "TenTuyChon": "50% Ít ngọt heathy",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 4,
                          "TenTuyChon": "0% Không đường",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 2,
                  "TenNhom": "Lượng Đá Mát Lạnh",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 5,
                          "TenTuyChon": "100% Đá mát lạnh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 6,
                          "TenTuyChon": "50% Ít đá",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 7,
                          "TenTuyChon": "Không đá (Uống lạnh)",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 8,
                          "TenTuyChon": "Uống nóng (Ấm)",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 3,
                  "TenNhom": "Topping Cao Cấp Thêm",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 3,
                  "Options": [
                      {
                          "MaTuyChon": 9,
                          "TenTuyChon": "Trân châu hoàng kim",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 10,
                          "TenTuyChon": "Pudding trứng béo ngậy",
                          "GiaTangThem": 9000
                      },
                      {
                          "MaTuyChon": 11,
                          "TenTuyChon": "Thạch dừa giòn sần sật",
                          "GiaTangThem": 6000
                      },
                      {
                          "MaTuyChon": 12,
                          "TenTuyChon": "Kem Cheese phô mai mặn",
                          "GiaTangThem": 12000
                      },
                      {
                          "MaTuyChon": 13,
                          "TenTuyChon": "Đào miếng giòn thêm (2 miếng)",
                          "GiaTangThem": 10000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 6,
          "MaDanhMuc": 1,
          "TenSanPham": "Trà Vải Hoa Lài Hạt Chia",
          "MoTa": "Trà lài thanh tao ướp hương hoa tự nhiên hòa cùng trái vải trắng mọng nước ngọt thanh và hạt chia bổ dưỡng.",
          "GiaGoc": 38000,
          "HinhAnh": "https://images.unsplash.com/photo-1536935338788-846bb9981813?w=500",
          "Rating": 4.8,
          "LuotDat": 260,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 1,
                  "TenKichThuoc": "Size Vừa (M) 500ml",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 2,
                  "TenKichThuoc": "Size Lớn (L) 700ml",
                  "GiaTangThem": 8000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 1,
                  "TenNhom": "Mức Độ Ngọt (Đường)",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 1,
                          "TenTuyChon": "100% Đường chuẩn vị",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 2,
                          "TenTuyChon": "70% Ngọt vừa thanh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 3,
                          "TenTuyChon": "50% Ít ngọt heathy",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 4,
                          "TenTuyChon": "0% Không đường",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 2,
                  "TenNhom": "Lượng Đá Mát Lạnh",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 5,
                          "TenTuyChon": "100% Đá mát lạnh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 6,
                          "TenTuyChon": "50% Ít đá",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 7,
                          "TenTuyChon": "Không đá (Uống lạnh)",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 8,
                          "TenTuyChon": "Uống nóng (Ấm)",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 3,
                  "TenNhom": "Topping Cao Cấp Thêm",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 3,
                  "Options": [
                      {
                          "MaTuyChon": 9,
                          "TenTuyChon": "Trân châu hoàng kim",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 10,
                          "TenTuyChon": "Pudding trứng béo ngậy",
                          "GiaTangThem": 9000
                      },
                      {
                          "MaTuyChon": 11,
                          "TenTuyChon": "Thạch dừa giòn sần sật",
                          "GiaTangThem": 6000
                      },
                      {
                          "MaTuyChon": 12,
                          "TenTuyChon": "Kem Cheese phô mai mặn",
                          "GiaTangThem": 12000
                      },
                      {
                          "MaTuyChon": 13,
                          "TenTuyChon": "Đào miếng giòn thêm (2 miếng)",
                          "GiaTangThem": 10000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 7,
          "MaDanhMuc": 1,
          "TenSanPham": "Trà Dâu Tây Tươi Macchiato",
          "MoTa": "Dâu tây Đà Lạt dầm nhuyễn tươi mát kết hợp lớp foam phô mai Macchiato mặn mặn béo ngậy uống cực cuốn.",
          "GiaGoc": 42000,
          "HinhAnh": "https://images.unsplash.com/photo-1595981267035-7b04ca84a82d?w=500",
          "Rating": 4.9,
          "LuotDat": 315,
          "badge": "Khuyên Dùng",
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 1,
                  "TenKichThuoc": "Size Vừa (M) 500ml",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 2,
                  "TenKichThuoc": "Size Lớn (L) 700ml",
                  "GiaTangThem": 8000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 1,
                  "TenNhom": "Mức Độ Ngọt (Đường)",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 1,
                          "TenTuyChon": "100% Đường chuẩn vị",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 2,
                          "TenTuyChon": "70% Ngọt vừa thanh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 3,
                          "TenTuyChon": "50% Ít ngọt heathy",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 4,
                          "TenTuyChon": "0% Không đường",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 2,
                  "TenNhom": "Lượng Đá Mát Lạnh",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 5,
                          "TenTuyChon": "100% Đá mát lạnh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 6,
                          "TenTuyChon": "50% Ít đá",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 7,
                          "TenTuyChon": "Không đá (Uống lạnh)",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 8,
                          "TenTuyChon": "Uống nóng (Ấm)",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 3,
                  "TenNhom": "Topping Cao Cấp Thêm",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 3,
                  "Options": [
                      {
                          "MaTuyChon": 9,
                          "TenTuyChon": "Trân châu hoàng kim",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 10,
                          "TenTuyChon": "Pudding trứng béo ngậy",
                          "GiaTangThem": 9000
                      },
                      {
                          "MaTuyChon": 11,
                          "TenTuyChon": "Thạch dừa giòn sần sật",
                          "GiaTangThem": 6000
                      },
                      {
                          "MaTuyChon": 12,
                          "TenTuyChon": "Kem Cheese phô mai mặn",
                          "GiaTangThem": 12000
                      },
                      {
                          "MaTuyChon": 13,
                          "TenTuyChon": "Đào miếng giòn thêm (2 miếng)",
                          "GiaTangThem": 10000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 8,
          "MaDanhMuc": 1,
          "TenSanPham": "Trà Tắc Xí Muội Mật Ong",
          "MoTa": "Vị chua ngọt thanh mát của quất tươi kết hợp xí muội đậm đà và mật ong rừng nguyên chất làm dịu cổ họng.",
          "GiaGoc": 32000,
          "HinhAnh": "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=500",
          "Rating": 4.6,
          "LuotDat": 230,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 1,
                  "TenKichThuoc": "Size Vừa (M) 500ml",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 2,
                  "TenKichThuoc": "Size Lớn (L) 700ml",
                  "GiaTangThem": 8000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 1,
                  "TenNhom": "Mức Độ Ngọt (Đường)",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 1,
                          "TenTuyChon": "100% Đường chuẩn vị",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 2,
                          "TenTuyChon": "70% Ngọt vừa thanh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 3,
                          "TenTuyChon": "50% Ít ngọt heathy",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 4,
                          "TenTuyChon": "0% Không đường",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 2,
                  "TenNhom": "Lượng Đá Mát Lạnh",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 5,
                          "TenTuyChon": "100% Đá mát lạnh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 6,
                          "TenTuyChon": "50% Ít đá",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 7,
                          "TenTuyChon": "Không đá (Uống lạnh)",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 8,
                          "TenTuyChon": "Uống nóng (Ấm)",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 3,
                  "TenNhom": "Topping Cao Cấp Thêm",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 3,
                  "Options": [
                      {
                          "MaTuyChon": 9,
                          "TenTuyChon": "Trân châu hoàng kim",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 10,
                          "TenTuyChon": "Pudding trứng béo ngậy",
                          "GiaTangThem": 9000
                      },
                      {
                          "MaTuyChon": 11,
                          "TenTuyChon": "Thạch dừa giòn sần sật",
                          "GiaTangThem": 6000
                      },
                      {
                          "MaTuyChon": 12,
                          "TenTuyChon": "Kem Cheese phô mai mặn",
                          "GiaTangThem": 12000
                      },
                      {
                          "MaTuyChon": 13,
                          "TenTuyChon": "Đào miếng giòn thêm (2 miếng)",
                          "GiaTangThem": 10000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 9,
          "MaDanhMuc": 1,
          "TenSanPham": "Trà Sữa Thái Xanh Thạch Phô Mai",
          "MoTa": "Trà sữa Thái xanh truyền thống thơm mùi thảo mộc ăn kèm những viên thạch phô mai béo ngậy giòn tan.",
          "GiaGoc": 35000,
          "HinhAnh": "https://images.unsplash.com/photo-1527661591475-527312dd65f5?w=500",
          "Rating": 4.7,
          "LuotDat": 285,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 1,
                  "TenKichThuoc": "Size Vừa (M) 500ml",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 2,
                  "TenKichThuoc": "Size Lớn (L) 700ml",
                  "GiaTangThem": 8000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 1,
                  "TenNhom": "Mức Độ Ngọt (Đường)",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 1,
                          "TenTuyChon": "100% Đường chuẩn vị",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 2,
                          "TenTuyChon": "70% Ngọt vừa thanh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 3,
                          "TenTuyChon": "50% Ít ngọt heathy",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 4,
                          "TenTuyChon": "0% Không đường",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 2,
                  "TenNhom": "Lượng Đá Mát Lạnh",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 5,
                          "TenTuyChon": "100% Đá mát lạnh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 6,
                          "TenTuyChon": "50% Ít đá",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 7,
                          "TenTuyChon": "Không đá (Uống lạnh)",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 8,
                          "TenTuyChon": "Uống nóng (Ấm)",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 3,
                  "TenNhom": "Topping Cao Cấp Thêm",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 3,
                  "Options": [
                      {
                          "MaTuyChon": 9,
                          "TenTuyChon": "Trân châu hoàng kim",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 10,
                          "TenTuyChon": "Pudding trứng béo ngậy",
                          "GiaTangThem": 9000
                      },
                      {
                          "MaTuyChon": 11,
                          "TenTuyChon": "Thạch dừa giòn sần sật",
                          "GiaTangThem": 6000
                      },
                      {
                          "MaTuyChon": 12,
                          "TenTuyChon": "Kem Cheese phô mai mặn",
                          "GiaTangThem": 12000
                      },
                      {
                          "MaTuyChon": 13,
                          "TenTuyChon": "Đào miếng giòn thêm (2 miếng)",
                          "GiaTangThem": 10000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 10,
          "MaDanhMuc": 1,
          "TenSanPham": "Hồng Trà Kem Cheese Phô Mai",
          "MoTa": "Hồng trà Ceylon ủ chín đậm vị chát nhẹ tinh tế phủ lớp váng sữa phô mai Anchor béo mặn hấp dẫn.",
          "GiaGoc": 37000,
          "HinhAnh": "https://images.unsplash.com/photo-1546173159-315724a31696?w=500",
          "Rating": 4.8,
          "LuotDat": 290,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 1,
                  "TenKichThuoc": "Size Vừa (M) 500ml",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 2,
                  "TenKichThuoc": "Size Lớn (L) 700ml",
                  "GiaTangThem": 8000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 1,
                  "TenNhom": "Mức Độ Ngọt (Đường)",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 1,
                          "TenTuyChon": "100% Đường chuẩn vị",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 2,
                          "TenTuyChon": "70% Ngọt vừa thanh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 3,
                          "TenTuyChon": "50% Ít ngọt heathy",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 4,
                          "TenTuyChon": "0% Không đường",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 2,
                  "TenNhom": "Lượng Đá Mát Lạnh",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 5,
                          "TenTuyChon": "100% Đá mát lạnh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 6,
                          "TenTuyChon": "50% Ít đá",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 7,
                          "TenTuyChon": "Không đá (Uống lạnh)",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 8,
                          "TenTuyChon": "Uống nóng (Ấm)",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 3,
                  "TenNhom": "Topping Cao Cấp Thêm",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 3,
                  "Options": [
                      {
                          "MaTuyChon": 9,
                          "TenTuyChon": "Trân châu hoàng kim",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 10,
                          "TenTuyChon": "Pudding trứng béo ngậy",
                          "GiaTangThem": 9000
                      },
                      {
                          "MaTuyChon": 11,
                          "TenTuyChon": "Thạch dừa giòn sần sật",
                          "GiaTangThem": 6000
                      },
                      {
                          "MaTuyChon": 12,
                          "TenTuyChon": "Kem Cheese phô mai mặn",
                          "GiaTangThem": 12000
                      },
                      {
                          "MaTuyChon": 13,
                          "TenTuyChon": "Đào miếng giòn thêm (2 miếng)",
                          "GiaTangThem": 10000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 11,
          "MaDanhMuc": 1,
          "TenSanPham": "Trà Hoa Cúc Mật Ong Nha Đam",
          "MoTa": "Trà hoa cúc thanh lọc cơ thể kết hợp mật ong ngọt dịu và những viên nha đam tươi mát giòn ngọt tự nhiên.",
          "GiaGoc": 34000,
          "HinhAnh": "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=500",
          "Rating": 4.6,
          "LuotDat": 198,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 1,
                  "TenKichThuoc": "Size Vừa (M) 500ml",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 2,
                  "TenKichThuoc": "Size Lớn (L) 700ml",
                  "GiaTangThem": 8000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 1,
                  "TenNhom": "Mức Độ Ngọt (Đường)",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 1,
                          "TenTuyChon": "100% Đường chuẩn vị",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 2,
                          "TenTuyChon": "70% Ngọt vừa thanh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 3,
                          "TenTuyChon": "50% Ít ngọt heathy",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 4,
                          "TenTuyChon": "0% Không đường",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 2,
                  "TenNhom": "Lượng Đá Mát Lạnh",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 5,
                          "TenTuyChon": "100% Đá mát lạnh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 6,
                          "TenTuyChon": "50% Ít đá",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 7,
                          "TenTuyChon": "Không đá (Uống lạnh)",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 8,
                          "TenTuyChon": "Uống nóng (Ấm)",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 3,
                  "TenNhom": "Topping Cao Cấp Thêm",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 3,
                  "Options": [
                      {
                          "MaTuyChon": 9,
                          "TenTuyChon": "Trân châu hoàng kim",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 10,
                          "TenTuyChon": "Pudding trứng béo ngậy",
                          "GiaTangThem": 9000
                      },
                      {
                          "MaTuyChon": 11,
                          "TenTuyChon": "Thạch dừa giòn sần sật",
                          "GiaTangThem": 6000
                      },
                      {
                          "MaTuyChon": 12,
                          "TenTuyChon": "Kem Cheese phô mai mặn",
                          "GiaTangThem": 12000
                      },
                      {
                          "MaTuyChon": 13,
                          "TenTuyChon": "Đào miếng giòn thêm (2 miếng)",
                          "GiaTangThem": 10000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 12,
          "MaDanhMuc": 1,
          "TenSanPham": "Trà Mãng Cầu Đắk Lắk Tươi",
          "MoTa": "Mãng cầu xiêm chua ngọt dầm nhuyễn mọng tép hòa cùng nền trà lài thanh khiết, món giải nhiệt cực sốt.",
          "GiaGoc": 39000,
          "HinhAnh": "https://images.unsplash.com/photo-1525385133512-2f3bdd039054?w=500",
          "Rating": 4.9,
          "LuotDat": 350,
          "badge": "Hot Trend",
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 1,
                  "TenKichThuoc": "Size Vừa (M) 500ml",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 2,
                  "TenKichThuoc": "Size Lớn (L) 700ml",
                  "GiaTangThem": 8000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 1,
                  "TenNhom": "Mức Độ Ngọt (Đường)",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 1,
                          "TenTuyChon": "100% Đường chuẩn vị",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 2,
                          "TenTuyChon": "70% Ngọt vừa thanh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 3,
                          "TenTuyChon": "50% Ít ngọt heathy",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 4,
                          "TenTuyChon": "0% Không đường",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 2,
                  "TenNhom": "Lượng Đá Mát Lạnh",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 5,
                          "TenTuyChon": "100% Đá mát lạnh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 6,
                          "TenTuyChon": "50% Ít đá",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 7,
                          "TenTuyChon": "Không đá (Uống lạnh)",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 8,
                          "TenTuyChon": "Uống nóng (Ấm)",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 3,
                  "TenNhom": "Topping Cao Cấp Thêm",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 3,
                  "Options": [
                      {
                          "MaTuyChon": 9,
                          "TenTuyChon": "Trân châu hoàng kim",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 10,
                          "TenTuyChon": "Pudding trứng béo ngậy",
                          "GiaTangThem": 9000
                      },
                      {
                          "MaTuyChon": 11,
                          "TenTuyChon": "Thạch dừa giòn sần sật",
                          "GiaTangThem": 6000
                      },
                      {
                          "MaTuyChon": 12,
                          "TenTuyChon": "Kem Cheese phô mai mặn",
                          "GiaTangThem": 12000
                      },
                      {
                          "MaTuyChon": 13,
                          "TenTuyChon": "Đào miếng giòn thêm (2 miếng)",
                          "GiaTangThem": 10000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 13,
          "MaDanhMuc": 1,
          "TenSanPham": "Trà Sữa Socola Bạc Hà Mát Lạnh",
          "MoTa": "Socola Bỉ nguyên chất đậm vị đắng ngọt hòa cùng tinh dầu bạc hà the mát bừng tỉnh mọi giác quan.",
          "GiaGoc": 39000,
          "HinhAnh": "https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?w=500",
          "Rating": 4.7,
          "LuotDat": 210,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 1,
                  "TenKichThuoc": "Size Vừa (M) 500ml",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 2,
                  "TenKichThuoc": "Size Lớn (L) 700ml",
                  "GiaTangThem": 8000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 1,
                  "TenNhom": "Mức Độ Ngọt (Đường)",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 1,
                          "TenTuyChon": "100% Đường chuẩn vị",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 2,
                          "TenTuyChon": "70% Ngọt vừa thanh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 3,
                          "TenTuyChon": "50% Ít ngọt heathy",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 4,
                          "TenTuyChon": "0% Không đường",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 2,
                  "TenNhom": "Lượng Đá Mát Lạnh",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 5,
                          "TenTuyChon": "100% Đá mát lạnh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 6,
                          "TenTuyChon": "50% Ít đá",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 7,
                          "TenTuyChon": "Không đá (Uống lạnh)",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 8,
                          "TenTuyChon": "Uống nóng (Ấm)",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 3,
                  "TenNhom": "Topping Cao Cấp Thêm",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 3,
                  "Options": [
                      {
                          "MaTuyChon": 9,
                          "TenTuyChon": "Trân châu hoàng kim",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 10,
                          "TenTuyChon": "Pudding trứng béo ngậy",
                          "GiaTangThem": 9000
                      },
                      {
                          "MaTuyChon": 11,
                          "TenTuyChon": "Thạch dừa giòn sần sật",
                          "GiaTangThem": 6000
                      },
                      {
                          "MaTuyChon": 12,
                          "TenTuyChon": "Kem Cheese phô mai mặn",
                          "GiaTangThem": 12000
                      },
                      {
                          "MaTuyChon": 13,
                          "TenTuyChon": "Đào miếng giòn thêm (2 miếng)",
                          "GiaTangThem": 10000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 14,
          "MaDanhMuc": 1,
          "TenSanPham": "Trà Bưởi Hồng Ruby Mật Ong",
          "MoTa": "Những tép bưởi hồng đỏ ruby mọng nước kết hợp trà xanh hoa nhài thanh dịu và mật ong ngọt ngào quyến rũ.",
          "GiaGoc": 42000,
          "HinhAnh": "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?w=500",
          "Rating": 4.8,
          "LuotDat": 245,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 1,
                  "TenKichThuoc": "Size Vừa (M) 500ml",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 2,
                  "TenKichThuoc": "Size Lớn (L) 700ml",
                  "GiaTangThem": 8000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 1,
                  "TenNhom": "Mức Độ Ngọt (Đường)",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 1,
                          "TenTuyChon": "100% Đường chuẩn vị",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 2,
                          "TenTuyChon": "70% Ngọt vừa thanh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 3,
                          "TenTuyChon": "50% Ít ngọt heathy",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 4,
                          "TenTuyChon": "0% Không đường",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 2,
                  "TenNhom": "Lượng Đá Mát Lạnh",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 5,
                          "TenTuyChon": "100% Đá mát lạnh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 6,
                          "TenTuyChon": "50% Ít đá",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 7,
                          "TenTuyChon": "Không đá (Uống lạnh)",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 8,
                          "TenTuyChon": "Uống nóng (Ấm)",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 3,
                  "TenNhom": "Topping Cao Cấp Thêm",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 3,
                  "Options": [
                      {
                          "MaTuyChon": 9,
                          "TenTuyChon": "Trân châu hoàng kim",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 10,
                          "TenTuyChon": "Pudding trứng béo ngậy",
                          "GiaTangThem": 9000
                      },
                      {
                          "MaTuyChon": 11,
                          "TenTuyChon": "Thạch dừa giòn sần sật",
                          "GiaTangThem": 6000
                      },
                      {
                          "MaTuyChon": 12,
                          "TenTuyChon": "Kem Cheese phô mai mặn",
                          "GiaTangThem": 12000
                      },
                      {
                          "MaTuyChon": 13,
                          "TenTuyChon": "Đào miếng giòn thêm (2 miếng)",
                          "GiaTangThem": 10000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 15,
          "MaDanhMuc": 1,
          "TenSanPham": "Trà Sữa Trân Châu Đường Đen Tiger",
          "MoTa": "Cốt sữa tươi thanh trùng Dalat Milk sánh đặc chảy viền đường đen mật mía dẻo quánh chuẩn vị hoàng gia.",
          "GiaGoc": 42000,
          "HinhAnh": "https://images.unsplash.com/photo-1741244133076-afcdda4befae?w=500",
          "Rating": 4.9,
          "LuotDat": 410,
          "badge": "Top 1 Đặt Món",
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 1,
                  "TenKichThuoc": "Size Vừa (M) 500ml",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 2,
                  "TenKichThuoc": "Size Lớn (L) 700ml",
                  "GiaTangThem": 8000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 1,
                  "TenNhom": "Mức Độ Ngọt (Đường)",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 1,
                          "TenTuyChon": "100% Đường chuẩn vị",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 2,
                          "TenTuyChon": "70% Ngọt vừa thanh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 3,
                          "TenTuyChon": "50% Ít ngọt heathy",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 4,
                          "TenTuyChon": "0% Không đường",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 2,
                  "TenNhom": "Lượng Đá Mát Lạnh",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 5,
                          "TenTuyChon": "100% Đá mát lạnh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 6,
                          "TenTuyChon": "50% Ít đá",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 7,
                          "TenTuyChon": "Không đá (Uống lạnh)",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 8,
                          "TenTuyChon": "Uống nóng (Ấm)",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 3,
                  "TenNhom": "Topping Cao Cấp Thêm",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 3,
                  "Options": [
                      {
                          "MaTuyChon": 9,
                          "TenTuyChon": "Trân châu hoàng kim",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 10,
                          "TenTuyChon": "Pudding trứng béo ngậy",
                          "GiaTangThem": 9000
                      },
                      {
                          "MaTuyChon": 11,
                          "TenTuyChon": "Thạch dừa giòn sần sật",
                          "GiaTangThem": 6000
                      },
                      {
                          "MaTuyChon": 12,
                          "TenTuyChon": "Kem Cheese phô mai mặn",
                          "GiaTangThem": 12000
                      },
                      {
                          "MaTuyChon": 13,
                          "TenTuyChon": "Đào miếng giòn thêm (2 miếng)",
                          "GiaTangThem": 10000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 16,
          "MaDanhMuc": 1,
          "TenSanPham": "Trà Chanh Dây Kim Quất Hạt É",
          "MoTa": "Vị chua thanh sảng khoái của chanh dây tươi và kim quất thơm nồng ăn cùng hạt é mát rượi thanh nhiệt.",
          "GiaGoc": 32000,
          "HinhAnh": "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=500",
          "Rating": 4.7,
          "LuotDat": 180,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 1,
                  "TenKichThuoc": "Size Vừa (M) 500ml",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 2,
                  "TenKichThuoc": "Size Lớn (L) 700ml",
                  "GiaTangThem": 8000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 1,
                  "TenNhom": "Mức Độ Ngọt (Đường)",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 1,
                          "TenTuyChon": "100% Đường chuẩn vị",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 2,
                          "TenTuyChon": "70% Ngọt vừa thanh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 3,
                          "TenTuyChon": "50% Ít ngọt heathy",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 4,
                          "TenTuyChon": "0% Không đường",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 2,
                  "TenNhom": "Lượng Đá Mát Lạnh",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 5,
                          "TenTuyChon": "100% Đá mát lạnh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 6,
                          "TenTuyChon": "50% Ít đá",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 7,
                          "TenTuyChon": "Không đá (Uống lạnh)",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 8,
                          "TenTuyChon": "Uống nóng (Ấm)",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 3,
                  "TenNhom": "Topping Cao Cấp Thêm",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 3,
                  "Options": [
                      {
                          "MaTuyChon": 9,
                          "TenTuyChon": "Trân châu hoàng kim",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 10,
                          "TenTuyChon": "Pudding trứng béo ngậy",
                          "GiaTangThem": 9000
                      },
                      {
                          "MaTuyChon": 11,
                          "TenTuyChon": "Thạch dừa giòn sần sật",
                          "GiaTangThem": 6000
                      },
                      {
                          "MaTuyChon": 12,
                          "TenTuyChon": "Kem Cheese phô mai mặn",
                          "GiaTangThem": 12000
                      },
                      {
                          "MaTuyChon": 13,
                          "TenTuyChon": "Đào miếng giòn thêm (2 miếng)",
                          "GiaTangThem": 10000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 17,
          "MaDanhMuc": 1,
          "TenSanPham": "Trà Xoài Nhiệt Đới Kem Macchiato",
          "MoTa": "Cốt xoài Cát Chu chín vàng thơm ngọt xay cùng trà xanh, phủ lớp váng bơ sữa thơm ngậy ngất ngây.",
          "GiaGoc": 42000,
          "HinhAnh": "https://images.unsplash.com/photo-1558160074-4d7d8bdf4256?w=500",
          "Rating": 4.8,
          "LuotDat": 215,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 1,
                  "TenKichThuoc": "Size Vừa (M) 500ml",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 2,
                  "TenKichThuoc": "Size Lớn (L) 700ml",
                  "GiaTangThem": 8000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 1,
                  "TenNhom": "Mức Độ Ngọt (Đường)",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 1,
                          "TenTuyChon": "100% Đường chuẩn vị",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 2,
                          "TenTuyChon": "70% Ngọt vừa thanh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 3,
                          "TenTuyChon": "50% Ít ngọt heathy",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 4,
                          "TenTuyChon": "0% Không đường",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 2,
                  "TenNhom": "Lượng Đá Mát Lạnh",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 5,
                          "TenTuyChon": "100% Đá mát lạnh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 6,
                          "TenTuyChon": "50% Ít đá",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 7,
                          "TenTuyChon": "Không đá (Uống lạnh)",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 8,
                          "TenTuyChon": "Uống nóng (Ấm)",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 3,
                  "TenNhom": "Topping Cao Cấp Thêm",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 3,
                  "Options": [
                      {
                          "MaTuyChon": 9,
                          "TenTuyChon": "Trân châu hoàng kim",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 10,
                          "TenTuyChon": "Pudding trứng béo ngậy",
                          "GiaTangThem": 9000
                      },
                      {
                          "MaTuyChon": 11,
                          "TenTuyChon": "Thạch dừa giòn sần sật",
                          "GiaTangThem": 6000
                      },
                      {
                          "MaTuyChon": 12,
                          "TenTuyChon": "Kem Cheese phô mai mặn",
                          "GiaTangThem": 12000
                      },
                      {
                          "MaTuyChon": 13,
                          "TenTuyChon": "Đào miếng giòn thêm (2 miếng)",
                          "GiaTangThem": 10000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 18,
          "MaDanhMuc": 1,
          "TenSanPham": "Trà Sữa Hạt Dẻ Nướng Vani",
          "MoTa": "Hương vị hạt dẻ bùi béo kết hợp siro vani Pháp và trà sữa nguyên bản ủ chậm 12 tiếng.",
          "GiaGoc": 40000,
          "HinhAnh": "https://images.unsplash.com/photo-1567171466295-4afa63d45416?w=500",
          "Rating": 4.6,
          "LuotDat": 165,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 1,
                  "TenKichThuoc": "Size Vừa (M) 500ml",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 2,
                  "TenKichThuoc": "Size Lớn (L) 700ml",
                  "GiaTangThem": 8000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 1,
                  "TenNhom": "Mức Độ Ngọt (Đường)",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 1,
                          "TenTuyChon": "100% Đường chuẩn vị",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 2,
                          "TenTuyChon": "70% Ngọt vừa thanh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 3,
                          "TenTuyChon": "50% Ít ngọt heathy",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 4,
                          "TenTuyChon": "0% Không đường",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 2,
                  "TenNhom": "Lượng Đá Mát Lạnh",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 5,
                          "TenTuyChon": "100% Đá mát lạnh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 6,
                          "TenTuyChon": "50% Ít đá",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 7,
                          "TenTuyChon": "Không đá (Uống lạnh)",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 8,
                          "TenTuyChon": "Uống nóng (Ấm)",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 3,
                  "TenNhom": "Topping Cao Cấp Thêm",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 3,
                  "Options": [
                      {
                          "MaTuyChon": 9,
                          "TenTuyChon": "Trân châu hoàng kim",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 10,
                          "TenTuyChon": "Pudding trứng béo ngậy",
                          "GiaTangThem": 9000
                      },
                      {
                          "MaTuyChon": 11,
                          "TenTuyChon": "Thạch dừa giòn sần sật",
                          "GiaTangThem": 6000
                      },
                      {
                          "MaTuyChon": 12,
                          "TenTuyChon": "Kem Cheese phô mai mặn",
                          "GiaTangThem": 12000
                      },
                      {
                          "MaTuyChon": 13,
                          "TenTuyChon": "Đào miếng giòn thêm (2 miếng)",
                          "GiaTangThem": 10000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 19,
          "MaDanhMuc": 1,
          "TenSanPham": "Trà Lựu Đỏ Tây Ban Nha Thạch Băng",
          "MoTa": "Trà ủ từ hạt lựu đỏ mọng nước giàu vitamin C phối cùng thạch băng tuyết giòn sần sật.",
          "GiaGoc": 43000,
          "HinhAnh": "https://images.unsplash.com/photo-1595981267035-7b04ca84a82d?w=500",
          "Rating": 4.8,
          "LuotDat": 195,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 1,
                  "TenKichThuoc": "Size Vừa (M) 500ml",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 2,
                  "TenKichThuoc": "Size Lớn (L) 700ml",
                  "GiaTangThem": 8000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 1,
                  "TenNhom": "Mức Độ Ngọt (Đường)",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 1,
                          "TenTuyChon": "100% Đường chuẩn vị",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 2,
                          "TenTuyChon": "70% Ngọt vừa thanh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 3,
                          "TenTuyChon": "50% Ít ngọt heathy",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 4,
                          "TenTuyChon": "0% Không đường",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 2,
                  "TenNhom": "Lượng Đá Mát Lạnh",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 5,
                          "TenTuyChon": "100% Đá mát lạnh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 6,
                          "TenTuyChon": "50% Ít đá",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 7,
                          "TenTuyChon": "Không đá (Uống lạnh)",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 8,
                          "TenTuyChon": "Uống nóng (Ấm)",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 3,
                  "TenNhom": "Topping Cao Cấp Thêm",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 3,
                  "Options": [
                      {
                          "MaTuyChon": 9,
                          "TenTuyChon": "Trân châu hoàng kim",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 10,
                          "TenTuyChon": "Pudding trứng béo ngậy",
                          "GiaTangThem": 9000
                      },
                      {
                          "MaTuyChon": 11,
                          "TenTuyChon": "Thạch dừa giòn sần sật",
                          "GiaTangThem": 6000
                      },
                      {
                          "MaTuyChon": 12,
                          "TenTuyChon": "Kem Cheese phô mai mặn",
                          "GiaTangThem": 12000
                      },
                      {
                          "MaTuyChon": 13,
                          "TenTuyChon": "Đào miếng giòn thêm (2 miếng)",
                          "GiaTangThem": 10000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 20,
          "MaDanhMuc": 1,
          "TenSanPham": "Sữa Tươi Trân Châu Mật Mía Hữu Cơ",
          "MoTa": "Sữa tươi sạch 100% không đường kết hợp trân châu thủ công nấu mật mía hữu cơ ngọt thanh dịu nhẹ.",
          "GiaGoc": 39000,
          "HinhAnh": "https://images.unsplash.com/photo-1774979300628-12e379acea7b?w=500",
          "Rating": 4.9,
          "LuotDat": 310,
          "badge": "Healthy",
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 1,
                  "TenKichThuoc": "Size Vừa (M) 500ml",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 2,
                  "TenKichThuoc": "Size Lớn (L) 700ml",
                  "GiaTangThem": 8000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 1,
                  "TenNhom": "Mức Độ Ngọt (Đường)",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 1,
                          "TenTuyChon": "100% Đường chuẩn vị",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 2,
                          "TenTuyChon": "70% Ngọt vừa thanh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 3,
                          "TenTuyChon": "50% Ít ngọt heathy",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 4,
                          "TenTuyChon": "0% Không đường",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 2,
                  "TenNhom": "Lượng Đá Mát Lạnh",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 5,
                          "TenTuyChon": "100% Đá mát lạnh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 6,
                          "TenTuyChon": "50% Ít đá",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 7,
                          "TenTuyChon": "Không đá (Uống lạnh)",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 8,
                          "TenTuyChon": "Uống nóng (Ấm)",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 3,
                  "TenNhom": "Topping Cao Cấp Thêm",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 3,
                  "Options": [
                      {
                          "MaTuyChon": 9,
                          "TenTuyChon": "Trân châu hoàng kim",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 10,
                          "TenTuyChon": "Pudding trứng béo ngậy",
                          "GiaTangThem": 9000
                      },
                      {
                          "MaTuyChon": 11,
                          "TenTuyChon": "Thạch dừa giòn sần sật",
                          "GiaTangThem": 6000
                      },
                      {
                          "MaTuyChon": 12,
                          "TenTuyChon": "Kem Cheese phô mai mặn",
                          "GiaTangThem": 12000
                      },
                      {
                          "MaTuyChon": 13,
                          "TenTuyChon": "Đào miếng giòn thêm (2 miếng)",
                          "GiaTangThem": 10000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 21,
          "MaDanhMuc": 1,
          "TenSanPham": "Trà Ổi Hồng Muối Ớt Xí Muội",
          "MoTa": "Ổi hồng ép tươi thơm ngát hòa cùng chút muối hồng ô mai cay cay mặn mặn cực kỳ kích thích vị giác.",
          "GiaGoc": 36000,
          "HinhAnh": "https://images.unsplash.com/photo-1536935338788-846bb9981813?w=500",
          "Rating": 4.7,
          "LuotDat": 240,
          "badge": "Mới Ra Mắt",
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 1,
                  "TenKichThuoc": "Size Vừa (M) 500ml",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 2,
                  "TenKichThuoc": "Size Lớn (L) 700ml",
                  "GiaTangThem": 8000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 1,
                  "TenNhom": "Mức Độ Ngọt (Đường)",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 1,
                          "TenTuyChon": "100% Đường chuẩn vị",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 2,
                          "TenTuyChon": "70% Ngọt vừa thanh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 3,
                          "TenTuyChon": "50% Ít ngọt heathy",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 4,
                          "TenTuyChon": "0% Không đường",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 2,
                  "TenNhom": "Lượng Đá Mát Lạnh",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 5,
                          "TenTuyChon": "100% Đá mát lạnh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 6,
                          "TenTuyChon": "50% Ít đá",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 7,
                          "TenTuyChon": "Không đá (Uống lạnh)",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 8,
                          "TenTuyChon": "Uống nóng (Ấm)",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 3,
                  "TenNhom": "Topping Cao Cấp Thêm",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 3,
                  "Options": [
                      {
                          "MaTuyChon": 9,
                          "TenTuyChon": "Trân châu hoàng kim",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 10,
                          "TenTuyChon": "Pudding trứng béo ngậy",
                          "GiaTangThem": 9000
                      },
                      {
                          "MaTuyChon": 11,
                          "TenTuyChon": "Thạch dừa giòn sần sật",
                          "GiaTangThem": 6000
                      },
                      {
                          "MaTuyChon": 12,
                          "TenTuyChon": "Kem Cheese phô mai mặn",
                          "GiaTangThem": 12000
                      },
                      {
                          "MaTuyChon": 13,
                          "TenTuyChon": "Đào miếng giòn thêm (2 miếng)",
                          "GiaTangThem": 10000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 22,
          "MaDanhMuc": 1,
          "TenSanPham": "Trà Xanh Hoa Nhài Kem Tuyết",
          "MoTa": "Trà xanh nhài nguyên bông hương thơm thuần khiết kết hợp lớp kem tuyết vani xốp mịn thanh mát.",
          "GiaGoc": 37000,
          "HinhAnh": "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=500",
          "Rating": 4.6,
          "LuotDat": 155,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 1,
                  "TenKichThuoc": "Size Vừa (M) 500ml",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 2,
                  "TenKichThuoc": "Size Lớn (L) 700ml",
                  "GiaTangThem": 8000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 1,
                  "TenNhom": "Mức Độ Ngọt (Đường)",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 1,
                          "TenTuyChon": "100% Đường chuẩn vị",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 2,
                          "TenTuyChon": "70% Ngọt vừa thanh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 3,
                          "TenTuyChon": "50% Ít ngọt heathy",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 4,
                          "TenTuyChon": "0% Không đường",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 2,
                  "TenNhom": "Lượng Đá Mát Lạnh",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 5,
                          "TenTuyChon": "100% Đá mát lạnh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 6,
                          "TenTuyChon": "50% Ít đá",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 7,
                          "TenTuyChon": "Không đá (Uống lạnh)",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 8,
                          "TenTuyChon": "Uống nóng (Ấm)",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 3,
                  "TenNhom": "Topping Cao Cấp Thêm",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 3,
                  "Options": [
                      {
                          "MaTuyChon": 9,
                          "TenTuyChon": "Trân châu hoàng kim",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 10,
                          "TenTuyChon": "Pudding trứng béo ngậy",
                          "GiaTangThem": 9000
                      },
                      {
                          "MaTuyChon": 11,
                          "TenTuyChon": "Thạch dừa giòn sần sật",
                          "GiaTangThem": 6000
                      },
                      {
                          "MaTuyChon": 12,
                          "TenTuyChon": "Kem Cheese phô mai mặn",
                          "GiaTangThem": 12000
                      },
                      {
                          "MaTuyChon": 13,
                          "TenTuyChon": "Đào miếng giòn thêm (2 miếng)",
                          "GiaTangThem": 10000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 23,
          "MaDanhMuc": 1,
          "TenSanPham": "Trà Sữa Thái Đỏ Kem Cheese",
          "MoTa": "Trà Thái đỏ thơm nồng vị gia vị hồi quế truyền thống kết hợp váng phô mai mặn béo cân bằng tuyệt hảo.",
          "GiaGoc": 36000,
          "HinhAnh": "https://images.unsplash.com/photo-1546173159-315724a31696?w=500",
          "Rating": 4.8,
          "LuotDat": 270,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 1,
                  "TenKichThuoc": "Size Vừa (M) 500ml",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 2,
                  "TenKichThuoc": "Size Lớn (L) 700ml",
                  "GiaTangThem": 8000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 1,
                  "TenNhom": "Mức Độ Ngọt (Đường)",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 1,
                          "TenTuyChon": "100% Đường chuẩn vị",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 2,
                          "TenTuyChon": "70% Ngọt vừa thanh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 3,
                          "TenTuyChon": "50% Ít ngọt heathy",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 4,
                          "TenTuyChon": "0% Không đường",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 2,
                  "TenNhom": "Lượng Đá Mát Lạnh",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 5,
                          "TenTuyChon": "100% Đá mát lạnh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 6,
                          "TenTuyChon": "50% Ít đá",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 7,
                          "TenTuyChon": "Không đá (Uống lạnh)",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 8,
                          "TenTuyChon": "Uống nóng (Ấm)",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 3,
                  "TenNhom": "Topping Cao Cấp Thêm",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 3,
                  "Options": [
                      {
                          "MaTuyChon": 9,
                          "TenTuyChon": "Trân châu hoàng kim",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 10,
                          "TenTuyChon": "Pudding trứng béo ngậy",
                          "GiaTangThem": 9000
                      },
                      {
                          "MaTuyChon": 11,
                          "TenTuyChon": "Thạch dừa giòn sần sật",
                          "GiaTangThem": 6000
                      },
                      {
                          "MaTuyChon": 12,
                          "TenTuyChon": "Kem Cheese phô mai mặn",
                          "GiaTangThem": 12000
                      },
                      {
                          "MaTuyChon": 13,
                          "TenTuyChon": "Đào miếng giòn thêm (2 miếng)",
                          "GiaTangThem": 10000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 24,
          "MaDanhMuc": 1,
          "TenSanPham": "Trà Kiwi Táo Xanh Bạc Hà",
          "MoTa": "Trái kiwi tươi dầm cùng mứt táo xanh giòn chua dịu và lá bạc hà the mát đem lại cảm giác sảng khoái tức thì.",
          "GiaGoc": 41000,
          "HinhAnh": "https://images.unsplash.com/photo-1587888637140-849b25d80ef9?w=500",
          "Rating": 4.7,
          "LuotDat": 185,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 1,
                  "TenKichThuoc": "Size Vừa (M) 500ml",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 2,
                  "TenKichThuoc": "Size Lớn (L) 700ml",
                  "GiaTangThem": 8000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 1,
                  "TenNhom": "Mức Độ Ngọt (Đường)",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 1,
                          "TenTuyChon": "100% Đường chuẩn vị",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 2,
                          "TenTuyChon": "70% Ngọt vừa thanh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 3,
                          "TenTuyChon": "50% Ít ngọt heathy",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 4,
                          "TenTuyChon": "0% Không đường",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 2,
                  "TenNhom": "Lượng Đá Mát Lạnh",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 5,
                          "TenTuyChon": "100% Đá mát lạnh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 6,
                          "TenTuyChon": "50% Ít đá",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 7,
                          "TenTuyChon": "Không đá (Uống lạnh)",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 8,
                          "TenTuyChon": "Uống nóng (Ấm)",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 3,
                  "TenNhom": "Topping Cao Cấp Thêm",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 3,
                  "Options": [
                      {
                          "MaTuyChon": 9,
                          "TenTuyChon": "Trân châu hoàng kim",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 10,
                          "TenTuyChon": "Pudding trứng béo ngậy",
                          "GiaTangThem": 9000
                      },
                      {
                          "MaTuyChon": 11,
                          "TenTuyChon": "Thạch dừa giòn sần sật",
                          "GiaTangThem": 6000
                      },
                      {
                          "MaTuyChon": 12,
                          "TenTuyChon": "Kem Cheese phô mai mặn",
                          "GiaTangThem": 12000
                      },
                      {
                          "MaTuyChon": 13,
                          "TenTuyChon": "Đào miếng giòn thêm (2 miếng)",
                          "GiaTangThem": 10000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 25,
          "MaDanhMuc": 1,
          "TenSanPham": "Trà Sữa Gạo Lứt Rang Thơm",
          "MoTa": "Hạt gạo lứt rang thơm bùi nấu cùng trà thảo mộc và sữa tươi ít béo, thích hợp cho người ăn kiêng.",
          "GiaGoc": 38000,
          "HinhAnh": "https://images.unsplash.com/photo-1567171466295-4afa63d45416?w=500",
          "Rating": 4.6,
          "LuotDat": 140,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 1,
                  "TenKichThuoc": "Size Vừa (M) 500ml",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 2,
                  "TenKichThuoc": "Size Lớn (L) 700ml",
                  "GiaTangThem": 8000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 1,
                  "TenNhom": "Mức Độ Ngọt (Đường)",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 1,
                          "TenTuyChon": "100% Đường chuẩn vị",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 2,
                          "TenTuyChon": "70% Ngọt vừa thanh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 3,
                          "TenTuyChon": "50% Ít ngọt heathy",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 4,
                          "TenTuyChon": "0% Không đường",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 2,
                  "TenNhom": "Lượng Đá Mát Lạnh",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 5,
                          "TenTuyChon": "100% Đá mát lạnh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 6,
                          "TenTuyChon": "50% Ít đá",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 7,
                          "TenTuyChon": "Không đá (Uống lạnh)",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 8,
                          "TenTuyChon": "Uống nóng (Ấm)",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 3,
                  "TenNhom": "Topping Cao Cấp Thêm",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 3,
                  "Options": [
                      {
                          "MaTuyChon": 9,
                          "TenTuyChon": "Trân châu hoàng kim",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 10,
                          "TenTuyChon": "Pudding trứng béo ngậy",
                          "GiaTangThem": 9000
                      },
                      {
                          "MaTuyChon": 11,
                          "TenTuyChon": "Thạch dừa giòn sần sật",
                          "GiaTangThem": 6000
                      },
                      {
                          "MaTuyChon": 12,
                          "TenTuyChon": "Kem Cheese phô mai mặn",
                          "GiaTangThem": 12000
                      },
                      {
                          "MaTuyChon": 13,
                          "TenTuyChon": "Đào miếng giòn thêm (2 miếng)",
                          "GiaTangThem": 10000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 26,
          "MaDanhMuc": 1,
          "TenSanPham": "Trà Nho Đen Mỹ Thạch Thảo Mộc",
          "MoTa": "Nho đen Mỹ mọng ngọt không hạt kết hợp cốt trà hoa hồng dịu mát và thạch thảo mộc thanh tao.",
          "GiaGoc": 43000,
          "HinhAnh": "https://images.unsplash.com/photo-1595981267035-7b04ca84a82d?w=500",
          "Rating": 4.8,
          "LuotDat": 205,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 1,
                  "TenKichThuoc": "Size Vừa (M) 500ml",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 2,
                  "TenKichThuoc": "Size Lớn (L) 700ml",
                  "GiaTangThem": 8000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 1,
                  "TenNhom": "Mức Độ Ngọt (Đường)",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 1,
                          "TenTuyChon": "100% Đường chuẩn vị",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 2,
                          "TenTuyChon": "70% Ngọt vừa thanh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 3,
                          "TenTuyChon": "50% Ít ngọt heathy",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 4,
                          "TenTuyChon": "0% Không đường",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 2,
                  "TenNhom": "Lượng Đá Mát Lạnh",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 5,
                          "TenTuyChon": "100% Đá mát lạnh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 6,
                          "TenTuyChon": "50% Ít đá",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 7,
                          "TenTuyChon": "Không đá (Uống lạnh)",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 8,
                          "TenTuyChon": "Uống nóng (Ấm)",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 3,
                  "TenNhom": "Topping Cao Cấp Thêm",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 3,
                  "Options": [
                      {
                          "MaTuyChon": 9,
                          "TenTuyChon": "Trân châu hoàng kim",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 10,
                          "TenTuyChon": "Pudding trứng béo ngậy",
                          "GiaTangThem": 9000
                      },
                      {
                          "MaTuyChon": 11,
                          "TenTuyChon": "Thạch dừa giòn sần sật",
                          "GiaTangThem": 6000
                      },
                      {
                          "MaTuyChon": 12,
                          "TenTuyChon": "Kem Cheese phô mai mặn",
                          "GiaTangThem": 12000
                      },
                      {
                          "MaTuyChon": 13,
                          "TenTuyChon": "Đào miếng giòn thêm (2 miếng)",
                          "GiaTangThem": 10000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 27,
          "MaDanhMuc": 1,
          "TenSanPham": "Trà Sữa Dừa Nướng Bến Tre",
          "MoTa": "Cốt dừa non Bến Tre béo thơm kết hợp vụn dừa nướng vàng giòn rụm bên trên lớp bọt sữa sánh mịn.",
          "GiaGoc": 41000,
          "HinhAnh": "https://images.unsplash.com/photo-1745883949374-baeba0ed57c3?w=500",
          "Rating": 4.9,
          "LuotDat": 330,
          "badge": "Đặc Sản",
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 1,
                  "TenKichThuoc": "Size Vừa (M) 500ml",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 2,
                  "TenKichThuoc": "Size Lớn (L) 700ml",
                  "GiaTangThem": 8000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 1,
                  "TenNhom": "Mức Độ Ngọt (Đường)",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 1,
                          "TenTuyChon": "100% Đường chuẩn vị",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 2,
                          "TenTuyChon": "70% Ngọt vừa thanh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 3,
                          "TenTuyChon": "50% Ít ngọt heathy",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 4,
                          "TenTuyChon": "0% Không đường",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 2,
                  "TenNhom": "Lượng Đá Mát Lạnh",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 5,
                          "TenTuyChon": "100% Đá mát lạnh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 6,
                          "TenTuyChon": "50% Ít đá",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 7,
                          "TenTuyChon": "Không đá (Uống lạnh)",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 8,
                          "TenTuyChon": "Uống nóng (Ấm)",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 3,
                  "TenNhom": "Topping Cao Cấp Thêm",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 3,
                  "Options": [
                      {
                          "MaTuyChon": 9,
                          "TenTuyChon": "Trân châu hoàng kim",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 10,
                          "TenTuyChon": "Pudding trứng béo ngậy",
                          "GiaTangThem": 9000
                      },
                      {
                          "MaTuyChon": 11,
                          "TenTuyChon": "Thạch dừa giòn sần sật",
                          "GiaTangThem": 6000
                      },
                      {
                          "MaTuyChon": 12,
                          "TenTuyChon": "Kem Cheese phô mai mặn",
                          "GiaTangThem": 12000
                      },
                      {
                          "MaTuyChon": 13,
                          "TenTuyChon": "Đào miếng giòn thêm (2 miếng)",
                          "GiaTangThem": 10000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 28,
          "MaDanhMuc": 1,
          "TenSanPham": "Trà Dưa Lưới Nhật Bản Thạch Ngọc Trai",
          "MoTa": "Dưa lưới Yubari Nhật thơm lừng ngọt ngào kết hợp trân châu ngọc trai giòn trắng như ngọc bích.",
          "GiaGoc": 44000,
          "HinhAnh": "https://images.unsplash.com/photo-1587888637140-849b25d80ef9?w=500",
          "Rating": 4.8,
          "LuotDat": 190,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 1,
                  "TenKichThuoc": "Size Vừa (M) 500ml",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 2,
                  "TenKichThuoc": "Size Lớn (L) 700ml",
                  "GiaTangThem": 8000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 1,
                  "TenNhom": "Mức Độ Ngọt (Đường)",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 1,
                          "TenTuyChon": "100% Đường chuẩn vị",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 2,
                          "TenTuyChon": "70% Ngọt vừa thanh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 3,
                          "TenTuyChon": "50% Ít ngọt heathy",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 4,
                          "TenTuyChon": "0% Không đường",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 2,
                  "TenNhom": "Lượng Đá Mát Lạnh",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 5,
                          "TenTuyChon": "100% Đá mát lạnh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 6,
                          "TenTuyChon": "50% Ít đá",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 7,
                          "TenTuyChon": "Không đá (Uống lạnh)",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 8,
                          "TenTuyChon": "Uống nóng (Ấm)",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 3,
                  "TenNhom": "Topping Cao Cấp Thêm",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 3,
                  "Options": [
                      {
                          "MaTuyChon": 9,
                          "TenTuyChon": "Trân châu hoàng kim",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 10,
                          "TenTuyChon": "Pudding trứng béo ngậy",
                          "GiaTangThem": 9000
                      },
                      {
                          "MaTuyChon": 11,
                          "TenTuyChon": "Thạch dừa giòn sần sật",
                          "GiaTangThem": 6000
                      },
                      {
                          "MaTuyChon": 12,
                          "TenTuyChon": "Kem Cheese phô mai mặn",
                          "GiaTangThem": 12000
                      },
                      {
                          "MaTuyChon": 13,
                          "TenTuyChon": "Đào miếng giòn thêm (2 miếng)",
                          "GiaTangThem": 10000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 29,
          "MaDanhMuc": 1,
          "TenSanPham": "Trà Đen Macchiato Đường Thốt Nốt",
          "MoTa": "Trà đen Ceylon ủ đậm vị đắng thanh dịu hòa cùng đường thốt nốt An Giang ngọt bùi tự nhiên.",
          "GiaGoc": 38000,
          "HinhAnh": "https://images.unsplash.com/photo-1546173159-315724a31696?w=500",
          "Rating": 4.7,
          "LuotDat": 175,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 1,
                  "TenKichThuoc": "Size Vừa (M) 500ml",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 2,
                  "TenKichThuoc": "Size Lớn (L) 700ml",
                  "GiaTangThem": 8000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 1,
                  "TenNhom": "Mức Độ Ngọt (Đường)",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 1,
                          "TenTuyChon": "100% Đường chuẩn vị",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 2,
                          "TenTuyChon": "70% Ngọt vừa thanh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 3,
                          "TenTuyChon": "50% Ít ngọt heathy",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 4,
                          "TenTuyChon": "0% Không đường",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 2,
                  "TenNhom": "Lượng Đá Mát Lạnh",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 5,
                          "TenTuyChon": "100% Đá mát lạnh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 6,
                          "TenTuyChon": "50% Ít đá",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 7,
                          "TenTuyChon": "Không đá (Uống lạnh)",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 8,
                          "TenTuyChon": "Uống nóng (Ấm)",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 3,
                  "TenNhom": "Topping Cao Cấp Thêm",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 3,
                  "Options": [
                      {
                          "MaTuyChon": 9,
                          "TenTuyChon": "Trân châu hoàng kim",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 10,
                          "TenTuyChon": "Pudding trứng béo ngậy",
                          "GiaTangThem": 9000
                      },
                      {
                          "MaTuyChon": 11,
                          "TenTuyChon": "Thạch dừa giòn sần sật",
                          "GiaTangThem": 6000
                      },
                      {
                          "MaTuyChon": 12,
                          "TenTuyChon": "Kem Cheese phô mai mặn",
                          "GiaTangThem": 12000
                      },
                      {
                          "MaTuyChon": 13,
                          "TenTuyChon": "Đào miếng giòn thêm (2 miếng)",
                          "GiaTangThem": 10000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 30,
          "MaDanhMuc": 1,
          "TenSanPham": "Trà Trái Cây Tứ Quý Nhiệt Đới",
          "MoTa": "Ly trà đầy ắp 5 loại trái cây tươi: dưa hấu, táo, cam, dâu và chanh dây mang trọn vẹn vitamin mùa hè.",
          "GiaGoc": 45000,
          "HinhAnh": "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500",
          "Rating": 4.9,
          "LuotDat": 360,
          "badge": "Best Seller",
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 1,
                  "TenKichThuoc": "Size Vừa (M) 500ml",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 2,
                  "TenKichThuoc": "Size Lớn (L) 700ml",
                  "GiaTangThem": 8000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 1,
                  "TenNhom": "Mức Độ Ngọt (Đường)",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 1,
                          "TenTuyChon": "100% Đường chuẩn vị",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 2,
                          "TenTuyChon": "70% Ngọt vừa thanh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 3,
                          "TenTuyChon": "50% Ít ngọt heathy",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 4,
                          "TenTuyChon": "0% Không đường",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 2,
                  "TenNhom": "Lượng Đá Mát Lạnh",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 5,
                          "TenTuyChon": "100% Đá mát lạnh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 6,
                          "TenTuyChon": "50% Ít đá",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 7,
                          "TenTuyChon": "Không đá (Uống lạnh)",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 8,
                          "TenTuyChon": "Uống nóng (Ấm)",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 3,
                  "TenNhom": "Topping Cao Cấp Thêm",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 3,
                  "Options": [
                      {
                          "MaTuyChon": 9,
                          "TenTuyChon": "Trân châu hoàng kim",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 10,
                          "TenTuyChon": "Pudding trứng béo ngậy",
                          "GiaTangThem": 9000
                      },
                      {
                          "MaTuyChon": 11,
                          "TenTuyChon": "Thạch dừa giòn sần sật",
                          "GiaTangThem": 6000
                      },
                      {
                          "MaTuyChon": 12,
                          "TenTuyChon": "Kem Cheese phô mai mặn",
                          "GiaTangThem": 12000
                      },
                      {
                          "MaTuyChon": 13,
                          "TenTuyChon": "Đào miếng giòn thêm (2 miếng)",
                          "GiaTangThem": 10000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 31,
          "MaDanhMuc": 2,
          "TenSanPham": "Cà Phê Muối Xứ Huế",
          "MoTa": "Cà phê phin truyền thống thơm lừng phủ lớp kem béo mặn đặc sản cố đô Huế, uống một ngụm là say đắm.",
          "GiaGoc": 29000,
          "HinhAnh": "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500",
          "Rating": 4.9,
          "LuotDat": 450,
          "badge": "Đặc Sản",
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 1,
                  "TenKichThuoc": "Size Vừa (M) 500ml",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 2,
                  "TenKichThuoc": "Size Lớn (L) 700ml",
                  "GiaTangThem": 8000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 1,
                  "TenNhom": "Mức Độ Ngọt (Đường)",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 1,
                          "TenTuyChon": "100% Đường chuẩn vị",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 2,
                          "TenTuyChon": "70% Ngọt vừa thanh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 3,
                          "TenTuyChon": "50% Ít ngọt heathy",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 4,
                          "TenTuyChon": "0% Không đường",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 2,
                  "TenNhom": "Lượng Đá Mát Lạnh",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 5,
                          "TenTuyChon": "100% Đá mát lạnh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 6,
                          "TenTuyChon": "50% Ít đá",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 7,
                          "TenTuyChon": "Không đá (Uống lạnh)",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 8,
                          "TenTuyChon": "Uống nóng (Ấm)",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 3,
                  "TenNhom": "Topping Cao Cấp Thêm",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 3,
                  "Options": [
                      {
                          "MaTuyChon": 9,
                          "TenTuyChon": "Trân châu hoàng kim",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 10,
                          "TenTuyChon": "Pudding trứng béo ngậy",
                          "GiaTangThem": 9000
                      },
                      {
                          "MaTuyChon": 11,
                          "TenTuyChon": "Thạch dừa giòn sần sật",
                          "GiaTangThem": 6000
                      },
                      {
                          "MaTuyChon": 12,
                          "TenTuyChon": "Kem Cheese phô mai mặn",
                          "GiaTangThem": 12000
                      },
                      {
                          "MaTuyChon": 13,
                          "TenTuyChon": "Đào miếng giòn thêm (2 miếng)",
                          "GiaTangThem": 10000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 32,
          "MaDanhMuc": 2,
          "TenSanPham": "Bạc Xỉu Sữa Tươi 3 Tầng",
          "MoTa": "Sự pha trộn tinh tế giữa sữa đặc ngọt ngào, sữa tươi thanh béo và cà phê thơm dịu tạo 3 tầng màu bắt mắt.",
          "GiaGoc": 28000,
          "HinhAnh": "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500",
          "Rating": 4.8,
          "LuotDat": 390,
          "badge": "Best Seller",
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 1,
                  "TenKichThuoc": "Size Vừa (M) 500ml",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 2,
                  "TenKichThuoc": "Size Lớn (L) 700ml",
                  "GiaTangThem": 8000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 1,
                  "TenNhom": "Mức Độ Ngọt (Đường)",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 1,
                          "TenTuyChon": "100% Đường chuẩn vị",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 2,
                          "TenTuyChon": "70% Ngọt vừa thanh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 3,
                          "TenTuyChon": "50% Ít ngọt heathy",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 4,
                          "TenTuyChon": "0% Không đường",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 2,
                  "TenNhom": "Lượng Đá Mát Lạnh",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 5,
                          "TenTuyChon": "100% Đá mát lạnh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 6,
                          "TenTuyChon": "50% Ít đá",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 7,
                          "TenTuyChon": "Không đá (Uống lạnh)",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 8,
                          "TenTuyChon": "Uống nóng (Ấm)",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 3,
                  "TenNhom": "Topping Cao Cấp Thêm",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 3,
                  "Options": [
                      {
                          "MaTuyChon": 9,
                          "TenTuyChon": "Trân châu hoàng kim",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 10,
                          "TenTuyChon": "Pudding trứng béo ngậy",
                          "GiaTangThem": 9000
                      },
                      {
                          "MaTuyChon": 11,
                          "TenTuyChon": "Thạch dừa giòn sần sật",
                          "GiaTangThem": 6000
                      },
                      {
                          "MaTuyChon": 12,
                          "TenTuyChon": "Kem Cheese phô mai mặn",
                          "GiaTangThem": 12000
                      },
                      {
                          "MaTuyChon": 13,
                          "TenTuyChon": "Đào miếng giòn thêm (2 miếng)",
                          "GiaTangThem": 10000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 33,
          "MaDanhMuc": 2,
          "TenSanPham": "Cà Phê Cốt Dừa Hải Phòng",
          "MoTa": "Cốt dừa béo ngậy xay đá tuyết mịn như kem hòa quyện cùng cà phê đen đậm vị đặc trưng đất Cảng.",
          "GiaGoc": 35000,
          "HinhAnh": "https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=500",
          "Rating": 4.9,
          "LuotDat": 310,
          "badge": "Signature",
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 1,
                  "TenKichThuoc": "Size Vừa (M) 500ml",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 2,
                  "TenKichThuoc": "Size Lớn (L) 700ml",
                  "GiaTangThem": 8000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 1,
                  "TenNhom": "Mức Độ Ngọt (Đường)",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 1,
                          "TenTuyChon": "100% Đường chuẩn vị",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 2,
                          "TenTuyChon": "70% Ngọt vừa thanh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 3,
                          "TenTuyChon": "50% Ít ngọt heathy",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 4,
                          "TenTuyChon": "0% Không đường",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 2,
                  "TenNhom": "Lượng Đá Mát Lạnh",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 5,
                          "TenTuyChon": "100% Đá mát lạnh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 6,
                          "TenTuyChon": "50% Ít đá",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 7,
                          "TenTuyChon": "Không đá (Uống lạnh)",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 8,
                          "TenTuyChon": "Uống nóng (Ấm)",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 3,
                  "TenNhom": "Topping Cao Cấp Thêm",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 3,
                  "Options": [
                      {
                          "MaTuyChon": 9,
                          "TenTuyChon": "Trân châu hoàng kim",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 10,
                          "TenTuyChon": "Pudding trứng béo ngậy",
                          "GiaTangThem": 9000
                      },
                      {
                          "MaTuyChon": 11,
                          "TenTuyChon": "Thạch dừa giòn sần sật",
                          "GiaTangThem": 6000
                      },
                      {
                          "MaTuyChon": 12,
                          "TenTuyChon": "Kem Cheese phô mai mặn",
                          "GiaTangThem": 12000
                      },
                      {
                          "MaTuyChon": 13,
                          "TenTuyChon": "Đào miếng giòn thêm (2 miếng)",
                          "GiaTangThem": 10000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 34,
          "MaDanhMuc": 2,
          "TenSanPham": "Cà Phê Trứng Hà Nội Phố Cổ",
          "MoTa": "Lòng đỏ trứng gà tươi đánh bông mịn cùng sữa đặc và mật ong phủ lên cà phê phin nóng hổi thơm phức.",
          "GiaGoc": 38000,
          "HinhAnh": "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=500",
          "Rating": 4.8,
          "LuotDat": 270,
          "badge": "Truyền Thống",
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 1,
                  "TenKichThuoc": "Size Vừa (M) 500ml",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 2,
                  "TenKichThuoc": "Size Lớn (L) 700ml",
                  "GiaTangThem": 8000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 1,
                  "TenNhom": "Mức Độ Ngọt (Đường)",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 1,
                          "TenTuyChon": "100% Đường chuẩn vị",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 2,
                          "TenTuyChon": "70% Ngọt vừa thanh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 3,
                          "TenTuyChon": "50% Ít ngọt heathy",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 4,
                          "TenTuyChon": "0% Không đường",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 2,
                  "TenNhom": "Lượng Đá Mát Lạnh",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 5,
                          "TenTuyChon": "100% Đá mát lạnh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 6,
                          "TenTuyChon": "50% Ít đá",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 7,
                          "TenTuyChon": "Không đá (Uống lạnh)",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 8,
                          "TenTuyChon": "Uống nóng (Ấm)",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 3,
                  "TenNhom": "Topping Cao Cấp Thêm",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 3,
                  "Options": [
                      {
                          "MaTuyChon": 9,
                          "TenTuyChon": "Trân châu hoàng kim",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 10,
                          "TenTuyChon": "Pudding trứng béo ngậy",
                          "GiaTangThem": 9000
                      },
                      {
                          "MaTuyChon": 11,
                          "TenTuyChon": "Thạch dừa giòn sần sật",
                          "GiaTangThem": 6000
                      },
                      {
                          "MaTuyChon": 12,
                          "TenTuyChon": "Kem Cheese phô mai mặn",
                          "GiaTangThem": 12000
                      },
                      {
                          "MaTuyChon": 13,
                          "TenTuyChon": "Đào miếng giòn thêm (2 miếng)",
                          "GiaTangThem": 10000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 35,
          "MaDanhMuc": 2,
          "TenSanPham": "Cà Phê Phin Đen Đá Đậm Gu",
          "MoTa": "100% hạt Robusta Buôn Ma Thuột rang mộc xay mịn, chiết xuất phin nhỏ giọt đậm đắng tỉnh táo.",
          "GiaGoc": 22000,
          "HinhAnh": "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=500",
          "Rating": 4.7,
          "LuotDat": 360,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 1,
                  "TenKichThuoc": "Size Vừa (M) 500ml",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 2,
                  "TenKichThuoc": "Size Lớn (L) 700ml",
                  "GiaTangThem": 8000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 1,
                  "TenNhom": "Mức Độ Ngọt (Đường)",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 1,
                          "TenTuyChon": "100% Đường chuẩn vị",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 2,
                          "TenTuyChon": "70% Ngọt vừa thanh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 3,
                          "TenTuyChon": "50% Ít ngọt heathy",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 4,
                          "TenTuyChon": "0% Không đường",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 2,
                  "TenNhom": "Lượng Đá Mát Lạnh",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 5,
                          "TenTuyChon": "100% Đá mát lạnh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 6,
                          "TenTuyChon": "50% Ít đá",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 7,
                          "TenTuyChon": "Không đá (Uống lạnh)",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 8,
                          "TenTuyChon": "Uống nóng (Ấm)",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 3,
                  "TenNhom": "Topping Cao Cấp Thêm",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 3,
                  "Options": [
                      {
                          "MaTuyChon": 9,
                          "TenTuyChon": "Trân châu hoàng kim",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 10,
                          "TenTuyChon": "Pudding trứng béo ngậy",
                          "GiaTangThem": 9000
                      },
                      {
                          "MaTuyChon": 11,
                          "TenTuyChon": "Thạch dừa giòn sần sật",
                          "GiaTangThem": 6000
                      },
                      {
                          "MaTuyChon": 12,
                          "TenTuyChon": "Kem Cheese phô mai mặn",
                          "GiaTangThem": 12000
                      },
                      {
                          "MaTuyChon": 13,
                          "TenTuyChon": "Đào miếng giòn thêm (2 miếng)",
                          "GiaTangThem": 10000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 36,
          "MaDanhMuc": 2,
          "TenSanPham": "Cà Phê Sữa Đá Sài Gòn",
          "MoTa": "Cà phê phin thơm nồng kết hợp sữa đặc Ông Thọ béo ngọt chan đá viên mát lạnh nét văn hóa Sài Thành.",
          "GiaGoc": 25000,
          "HinhAnh": "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500",
          "Rating": 4.9,
          "LuotDat": 480,
          "badge": "Quốc Dân",
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 1,
                  "TenKichThuoc": "Size Vừa (M) 500ml",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 2,
                  "TenKichThuoc": "Size Lớn (L) 700ml",
                  "GiaTangThem": 8000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 1,
                  "TenNhom": "Mức Độ Ngọt (Đường)",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 1,
                          "TenTuyChon": "100% Đường chuẩn vị",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 2,
                          "TenTuyChon": "70% Ngọt vừa thanh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 3,
                          "TenTuyChon": "50% Ít ngọt heathy",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 4,
                          "TenTuyChon": "0% Không đường",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 2,
                  "TenNhom": "Lượng Đá Mát Lạnh",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 5,
                          "TenTuyChon": "100% Đá mát lạnh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 6,
                          "TenTuyChon": "50% Ít đá",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 7,
                          "TenTuyChon": "Không đá (Uống lạnh)",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 8,
                          "TenTuyChon": "Uống nóng (Ấm)",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 3,
                  "TenNhom": "Topping Cao Cấp Thêm",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 3,
                  "Options": [
                      {
                          "MaTuyChon": 9,
                          "TenTuyChon": "Trân châu hoàng kim",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 10,
                          "TenTuyChon": "Pudding trứng béo ngậy",
                          "GiaTangThem": 9000
                      },
                      {
                          "MaTuyChon": 11,
                          "TenTuyChon": "Thạch dừa giòn sần sật",
                          "GiaTangThem": 6000
                      },
                      {
                          "MaTuyChon": 12,
                          "TenTuyChon": "Kem Cheese phô mai mặn",
                          "GiaTangThem": 12000
                      },
                      {
                          "MaTuyChon": 13,
                          "TenTuyChon": "Đào miếng giòn thêm (2 miếng)",
                          "GiaTangThem": 10000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 37,
          "MaDanhMuc": 2,
          "TenSanPham": "Cold Brew Cam Vàng Mật Ong",
          "MoTa": "Cà phê Arabica Cầu Đất ủ lạnh 18 tiếng chiết xuất mượt mà hòa cùng lát cam vàng và mật ong nguyên chất.",
          "GiaGoc": 42000,
          "HinhAnh": "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=500",
          "Rating": 4.8,
          "LuotDat": 250,
          "badge": "Thanh Mát",
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 1,
                  "TenKichThuoc": "Size Vừa (M) 500ml",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 2,
                  "TenKichThuoc": "Size Lớn (L) 700ml",
                  "GiaTangThem": 8000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 1,
                  "TenNhom": "Mức Độ Ngọt (Đường)",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 1,
                          "TenTuyChon": "100% Đường chuẩn vị",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 2,
                          "TenTuyChon": "70% Ngọt vừa thanh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 3,
                          "TenTuyChon": "50% Ít ngọt heathy",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 4,
                          "TenTuyChon": "0% Không đường",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 2,
                  "TenNhom": "Lượng Đá Mát Lạnh",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 5,
                          "TenTuyChon": "100% Đá mát lạnh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 6,
                          "TenTuyChon": "50% Ít đá",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 7,
                          "TenTuyChon": "Không đá (Uống lạnh)",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 8,
                          "TenTuyChon": "Uống nóng (Ấm)",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 3,
                  "TenNhom": "Topping Cao Cấp Thêm",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 3,
                  "Options": [
                      {
                          "MaTuyChon": 9,
                          "TenTuyChon": "Trân châu hoàng kim",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 10,
                          "TenTuyChon": "Pudding trứng béo ngậy",
                          "GiaTangThem": 9000
                      },
                      {
                          "MaTuyChon": 11,
                          "TenTuyChon": "Thạch dừa giòn sần sật",
                          "GiaTangThem": 6000
                      },
                      {
                          "MaTuyChon": 12,
                          "TenTuyChon": "Kem Cheese phô mai mặn",
                          "GiaTangThem": 12000
                      },
                      {
                          "MaTuyChon": 13,
                          "TenTuyChon": "Đào miếng giòn thêm (2 miếng)",
                          "GiaTangThem": 10000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 38,
          "MaDanhMuc": 2,
          "TenSanPham": "Caramel Macchiato Nóng / Đá",
          "MoTa": "Espresso thơm nồng kết hợp sữa tươi đánh bọt mịn và sốt sốt Caramel ngọt ngào vẽ vân hấp dẫn.",
          "GiaGoc": 45000,
          "HinhAnh": "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500",
          "Rating": 4.8,
          "LuotDat": 285,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 1,
                  "TenKichThuoc": "Size Vừa (M) 500ml",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 2,
                  "TenKichThuoc": "Size Lớn (L) 700ml",
                  "GiaTangThem": 8000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 1,
                  "TenNhom": "Mức Độ Ngọt (Đường)",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 1,
                          "TenTuyChon": "100% Đường chuẩn vị",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 2,
                          "TenTuyChon": "70% Ngọt vừa thanh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 3,
                          "TenTuyChon": "50% Ít ngọt heathy",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 4,
                          "TenTuyChon": "0% Không đường",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 2,
                  "TenNhom": "Lượng Đá Mát Lạnh",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 5,
                          "TenTuyChon": "100% Đá mát lạnh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 6,
                          "TenTuyChon": "50% Ít đá",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 7,
                          "TenTuyChon": "Không đá (Uống lạnh)",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 8,
                          "TenTuyChon": "Uống nóng (Ấm)",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 3,
                  "TenNhom": "Topping Cao Cấp Thêm",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 3,
                  "Options": [
                      {
                          "MaTuyChon": 9,
                          "TenTuyChon": "Trân châu hoàng kim",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 10,
                          "TenTuyChon": "Pudding trứng béo ngậy",
                          "GiaTangThem": 9000
                      },
                      {
                          "MaTuyChon": 11,
                          "TenTuyChon": "Thạch dừa giòn sần sật",
                          "GiaTangThem": 6000
                      },
                      {
                          "MaTuyChon": 12,
                          "TenTuyChon": "Kem Cheese phô mai mặn",
                          "GiaTangThem": 12000
                      },
                      {
                          "MaTuyChon": 13,
                          "TenTuyChon": "Đào miếng giòn thêm (2 miếng)",
                          "GiaTangThem": 10000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 39,
          "MaDanhMuc": 2,
          "TenSanPham": "Americano Đá Tươi Mát",
          "MoTa": "Double shot Espresso pha loãng cùng nước tinh khiết và đá lạnh, vị chua nhẹ thanh thoát dễ uống.",
          "GiaGoc": 29000,
          "HinhAnh": "https://images.unsplash.com/photo-1534778101976-62847782c213?w=500",
          "Rating": 4.6,
          "LuotDat": 210,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 1,
                  "TenKichThuoc": "Size Vừa (M) 500ml",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 2,
                  "TenKichThuoc": "Size Lớn (L) 700ml",
                  "GiaTangThem": 8000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 1,
                  "TenNhom": "Mức Độ Ngọt (Đường)",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 1,
                          "TenTuyChon": "100% Đường chuẩn vị",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 2,
                          "TenTuyChon": "70% Ngọt vừa thanh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 3,
                          "TenTuyChon": "50% Ít ngọt heathy",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 4,
                          "TenTuyChon": "0% Không đường",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 2,
                  "TenNhom": "Lượng Đá Mát Lạnh",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 5,
                          "TenTuyChon": "100% Đá mát lạnh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 6,
                          "TenTuyChon": "50% Ít đá",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 7,
                          "TenTuyChon": "Không đá (Uống lạnh)",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 8,
                          "TenTuyChon": "Uống nóng (Ấm)",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 3,
                  "TenNhom": "Topping Cao Cấp Thêm",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 3,
                  "Options": [
                      {
                          "MaTuyChon": 9,
                          "TenTuyChon": "Trân châu hoàng kim",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 10,
                          "TenTuyChon": "Pudding trứng béo ngậy",
                          "GiaTangThem": 9000
                      },
                      {
                          "MaTuyChon": 11,
                          "TenTuyChon": "Thạch dừa giòn sần sật",
                          "GiaTangThem": 6000
                      },
                      {
                          "MaTuyChon": 12,
                          "TenTuyChon": "Kem Cheese phô mai mặn",
                          "GiaTangThem": 12000
                      },
                      {
                          "MaTuyChon": 13,
                          "TenTuyChon": "Đào miếng giòn thêm (2 miếng)",
                          "GiaTangThem": 10000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 40,
          "MaDanhMuc": 2,
          "TenSanPham": "Cappuccino Bọt Sữa Tạo Hình",
          "MoTa": "Tỉ lệ chuẩn 1/3 Espresso, 1/3 sữa nóng và 1/3 bọt sữa bồng bềnh vẽ hình hoa tulip nghệ thuật.",
          "GiaGoc": 39000,
          "HinhAnh": "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500",
          "Rating": 4.8,
          "LuotDat": 235,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 1,
                  "TenKichThuoc": "Size Vừa (M) 500ml",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 2,
                  "TenKichThuoc": "Size Lớn (L) 700ml",
                  "GiaTangThem": 8000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 1,
                  "TenNhom": "Mức Độ Ngọt (Đường)",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 1,
                          "TenTuyChon": "100% Đường chuẩn vị",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 2,
                          "TenTuyChon": "70% Ngọt vừa thanh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 3,
                          "TenTuyChon": "50% Ít ngọt heathy",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 4,
                          "TenTuyChon": "0% Không đường",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 2,
                  "TenNhom": "Lượng Đá Mát Lạnh",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 5,
                          "TenTuyChon": "100% Đá mát lạnh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 6,
                          "TenTuyChon": "50% Ít đá",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 7,
                          "TenTuyChon": "Không đá (Uống lạnh)",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 8,
                          "TenTuyChon": "Uống nóng (Ấm)",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 3,
                  "TenNhom": "Topping Cao Cấp Thêm",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 3,
                  "Options": [
                      {
                          "MaTuyChon": 9,
                          "TenTuyChon": "Trân châu hoàng kim",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 10,
                          "TenTuyChon": "Pudding trứng béo ngậy",
                          "GiaTangThem": 9000
                      },
                      {
                          "MaTuyChon": 11,
                          "TenTuyChon": "Thạch dừa giòn sần sật",
                          "GiaTangThem": 6000
                      },
                      {
                          "MaTuyChon": 12,
                          "TenTuyChon": "Kem Cheese phô mai mặn",
                          "GiaTangThem": 12000
                      },
                      {
                          "MaTuyChon": 13,
                          "TenTuyChon": "Đào miếng giòn thêm (2 miếng)",
                          "GiaTangThem": 10000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 41,
          "MaDanhMuc": 2,
          "TenSanPham": "Mocha Socola Đậm Đà",
          "MoTa": "Espresso kết hợp sốt socola đen nguyên chất và sữa tươi béo ấm phủ lớp kem tươi bồng bềnh.",
          "GiaGoc": 45000,
          "HinhAnh": "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=500",
          "Rating": 4.7,
          "LuotDat": 220,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 1,
                  "TenKichThuoc": "Size Vừa (M) 500ml",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 2,
                  "TenKichThuoc": "Size Lớn (L) 700ml",
                  "GiaTangThem": 8000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 1,
                  "TenNhom": "Mức Độ Ngọt (Đường)",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 1,
                          "TenTuyChon": "100% Đường chuẩn vị",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 2,
                          "TenTuyChon": "70% Ngọt vừa thanh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 3,
                          "TenTuyChon": "50% Ít ngọt heathy",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 4,
                          "TenTuyChon": "0% Không đường",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 2,
                  "TenNhom": "Lượng Đá Mát Lạnh",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 5,
                          "TenTuyChon": "100% Đá mát lạnh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 6,
                          "TenTuyChon": "50% Ít đá",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 7,
                          "TenTuyChon": "Không đá (Uống lạnh)",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 8,
                          "TenTuyChon": "Uống nóng (Ấm)",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 3,
                  "TenNhom": "Topping Cao Cấp Thêm",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 3,
                  "Options": [
                      {
                          "MaTuyChon": 9,
                          "TenTuyChon": "Trân châu hoàng kim",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 10,
                          "TenTuyChon": "Pudding trứng béo ngậy",
                          "GiaTangThem": 9000
                      },
                      {
                          "MaTuyChon": 11,
                          "TenTuyChon": "Thạch dừa giòn sần sật",
                          "GiaTangThem": 6000
                      },
                      {
                          "MaTuyChon": 12,
                          "TenTuyChon": "Kem Cheese phô mai mặn",
                          "GiaTangThem": 12000
                      },
                      {
                          "MaTuyChon": 13,
                          "TenTuyChon": "Đào miếng giòn thêm (2 miếng)",
                          "GiaTangThem": 10000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 42,
          "MaDanhMuc": 2,
          "TenSanPham": "Affogato Kem Vani Rót Cà Phê",
          "MoTa": "Viên kem vani béo ngậy được rót trực tiếp shot Espresso nóng hổi tạo sự tương phản nhiệt độ thú vị.",
          "GiaGoc": 42000,
          "HinhAnh": "https://images.unsplash.com/photo-1497636577773-f1231844b336?w=500",
          "Rating": 4.9,
          "LuotDat": 195,
          "badge": "Tinh Hoa Ý",
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 1,
                  "TenKichThuoc": "Size Vừa (M) 500ml",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 2,
                  "TenKichThuoc": "Size Lớn (L) 700ml",
                  "GiaTangThem": 8000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 1,
                  "TenNhom": "Mức Độ Ngọt (Đường)",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 1,
                          "TenTuyChon": "100% Đường chuẩn vị",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 2,
                          "TenTuyChon": "70% Ngọt vừa thanh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 3,
                          "TenTuyChon": "50% Ít ngọt heathy",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 4,
                          "TenTuyChon": "0% Không đường",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 2,
                  "TenNhom": "Lượng Đá Mát Lạnh",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 5,
                          "TenTuyChon": "100% Đá mát lạnh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 6,
                          "TenTuyChon": "50% Ít đá",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 7,
                          "TenTuyChon": "Không đá (Uống lạnh)",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 8,
                          "TenTuyChon": "Uống nóng (Ấm)",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 3,
                  "TenNhom": "Topping Cao Cấp Thêm",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 3,
                  "Options": [
                      {
                          "MaTuyChon": 9,
                          "TenTuyChon": "Trân châu hoàng kim",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 10,
                          "TenTuyChon": "Pudding trứng béo ngậy",
                          "GiaTangThem": 9000
                      },
                      {
                          "MaTuyChon": 11,
                          "TenTuyChon": "Thạch dừa giòn sần sật",
                          "GiaTangThem": 6000
                      },
                      {
                          "MaTuyChon": 12,
                          "TenTuyChon": "Kem Cheese phô mai mặn",
                          "GiaTangThem": 12000
                      },
                      {
                          "MaTuyChon": 13,
                          "TenTuyChon": "Đào miếng giòn thêm (2 miếng)",
                          "GiaTangThem": 10000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 43,
          "MaDanhMuc": 2,
          "TenSanPham": "Espresso Single Shot Đậm Đặc",
          "MoTa": "Một shot Espresso 30ml nguyên chất ép dưới áp suất 9 bar với lớp crema vàng óng dày dặn.",
          "GiaGoc": 25000,
          "HinhAnh": "https://images.unsplash.com/photo-1521302080334-4bebac2763a6?w=500",
          "Rating": 4.6,
          "LuotDat": 150,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 1,
                  "TenKichThuoc": "Size Vừa (M) 500ml",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 2,
                  "TenKichThuoc": "Size Lớn (L) 700ml",
                  "GiaTangThem": 8000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 1,
                  "TenNhom": "Mức Độ Ngọt (Đường)",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 1,
                          "TenTuyChon": "100% Đường chuẩn vị",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 2,
                          "TenTuyChon": "70% Ngọt vừa thanh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 3,
                          "TenTuyChon": "50% Ít ngọt heathy",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 4,
                          "TenTuyChon": "0% Không đường",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 2,
                  "TenNhom": "Lượng Đá Mát Lạnh",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 5,
                          "TenTuyChon": "100% Đá mát lạnh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 6,
                          "TenTuyChon": "50% Ít đá",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 7,
                          "TenTuyChon": "Không đá (Uống lạnh)",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 8,
                          "TenTuyChon": "Uống nóng (Ấm)",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 3,
                  "TenNhom": "Topping Cao Cấp Thêm",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 3,
                  "Options": [
                      {
                          "MaTuyChon": 9,
                          "TenTuyChon": "Trân châu hoàng kim",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 10,
                          "TenTuyChon": "Pudding trứng béo ngậy",
                          "GiaTangThem": 9000
                      },
                      {
                          "MaTuyChon": 11,
                          "TenTuyChon": "Thạch dừa giòn sần sật",
                          "GiaTangThem": 6000
                      },
                      {
                          "MaTuyChon": 12,
                          "TenTuyChon": "Kem Cheese phô mai mặn",
                          "GiaTangThem": 12000
                      },
                      {
                          "MaTuyChon": 13,
                          "TenTuyChon": "Đào miếng giòn thêm (2 miếng)",
                          "GiaTangThem": 10000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 44,
          "MaDanhMuc": 2,
          "TenSanPham": "Cold Brew Chanh Tươi Sủi Bọt",
          "MoTa": "Cà phê ủ lạnh kết hợp nước cốt chanh vàng và soda sủi tăm mát lạnh đánh bay cơn khát.",
          "GiaGoc": 40000,
          "HinhAnh": "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=500",
          "Rating": 4.7,
          "LuotDat": 180,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 1,
                  "TenKichThuoc": "Size Vừa (M) 500ml",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 2,
                  "TenKichThuoc": "Size Lớn (L) 700ml",
                  "GiaTangThem": 8000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 1,
                  "TenNhom": "Mức Độ Ngọt (Đường)",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 1,
                          "TenTuyChon": "100% Đường chuẩn vị",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 2,
                          "TenTuyChon": "70% Ngọt vừa thanh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 3,
                          "TenTuyChon": "50% Ít ngọt heathy",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 4,
                          "TenTuyChon": "0% Không đường",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 2,
                  "TenNhom": "Lượng Đá Mát Lạnh",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 5,
                          "TenTuyChon": "100% Đá mát lạnh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 6,
                          "TenTuyChon": "50% Ít đá",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 7,
                          "TenTuyChon": "Không đá (Uống lạnh)",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 8,
                          "TenTuyChon": "Uống nóng (Ấm)",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 3,
                  "TenNhom": "Topping Cao Cấp Thêm",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 3,
                  "Options": [
                      {
                          "MaTuyChon": 9,
                          "TenTuyChon": "Trân châu hoàng kim",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 10,
                          "TenTuyChon": "Pudding trứng béo ngậy",
                          "GiaTangThem": 9000
                      },
                      {
                          "MaTuyChon": 11,
                          "TenTuyChon": "Thạch dừa giòn sần sật",
                          "GiaTangThem": 6000
                      },
                      {
                          "MaTuyChon": 12,
                          "TenTuyChon": "Kem Cheese phô mai mặn",
                          "GiaTangThem": 12000
                      },
                      {
                          "MaTuyChon": 13,
                          "TenTuyChon": "Đào miếng giòn thêm (2 miếng)",
                          "GiaTangThem": 10000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 45,
          "MaDanhMuc": 2,
          "TenSanPham": "Latte Hạnh Nhân Không Đường",
          "MoTa": "Sữa hạnh nhân thực vật thơm bùi hòa quyện cùng Espresso thơm nồng dành cho người thuần chay.",
          "GiaGoc": 46000,
          "HinhAnh": "https://images.unsplash.com/photo-1553787499-6f9133860278?w=500",
          "Rating": 4.8,
          "LuotDat": 165,
          "badge": "Vegan",
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 1,
                  "TenKichThuoc": "Size Vừa (M) 500ml",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 2,
                  "TenKichThuoc": "Size Lớn (L) 700ml",
                  "GiaTangThem": 8000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 1,
                  "TenNhom": "Mức Độ Ngọt (Đường)",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 1,
                          "TenTuyChon": "100% Đường chuẩn vị",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 2,
                          "TenTuyChon": "70% Ngọt vừa thanh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 3,
                          "TenTuyChon": "50% Ít ngọt heathy",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 4,
                          "TenTuyChon": "0% Không đường",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 2,
                  "TenNhom": "Lượng Đá Mát Lạnh",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 5,
                          "TenTuyChon": "100% Đá mát lạnh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 6,
                          "TenTuyChon": "50% Ít đá",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 7,
                          "TenTuyChon": "Không đá (Uống lạnh)",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 8,
                          "TenTuyChon": "Uống nóng (Ấm)",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 3,
                  "TenNhom": "Topping Cao Cấp Thêm",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 3,
                  "Options": [
                      {
                          "MaTuyChon": 9,
                          "TenTuyChon": "Trân châu hoàng kim",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 10,
                          "TenTuyChon": "Pudding trứng béo ngậy",
                          "GiaTangThem": 9000
                      },
                      {
                          "MaTuyChon": 11,
                          "TenTuyChon": "Thạch dừa giòn sần sật",
                          "GiaTangThem": 6000
                      },
                      {
                          "MaTuyChon": 12,
                          "TenTuyChon": "Kem Cheese phô mai mặn",
                          "GiaTangThem": 12000
                      },
                      {
                          "MaTuyChon": 13,
                          "TenTuyChon": "Đào miếng giòn thêm (2 miếng)",
                          "GiaTangThem": 10000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 46,
          "MaDanhMuc": 2,
          "TenSanPham": "Cà Phê Sữa Tươi Sương Sáo",
          "MoTa": "Cà phê sữa đá thanh mát ăn kèm những khối thạch sương sáo mềm mướt giải nhiệt ngày oi bức.",
          "GiaGoc": 32000,
          "HinhAnh": "https://images.unsplash.com/photo-1518832553480-cd0e625ed3e6?w=500",
          "Rating": 4.7,
          "LuotDat": 240,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 1,
                  "TenKichThuoc": "Size Vừa (M) 500ml",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 2,
                  "TenKichThuoc": "Size Lớn (L) 700ml",
                  "GiaTangThem": 8000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 1,
                  "TenNhom": "Mức Độ Ngọt (Đường)",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 1,
                          "TenTuyChon": "100% Đường chuẩn vị",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 2,
                          "TenTuyChon": "70% Ngọt vừa thanh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 3,
                          "TenTuyChon": "50% Ít ngọt heathy",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 4,
                          "TenTuyChon": "0% Không đường",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 2,
                  "TenNhom": "Lượng Đá Mát Lạnh",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 5,
                          "TenTuyChon": "100% Đá mát lạnh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 6,
                          "TenTuyChon": "50% Ít đá",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 7,
                          "TenTuyChon": "Không đá (Uống lạnh)",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 8,
                          "TenTuyChon": "Uống nóng (Ấm)",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 3,
                  "TenNhom": "Topping Cao Cấp Thêm",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 3,
                  "Options": [
                      {
                          "MaTuyChon": 9,
                          "TenTuyChon": "Trân châu hoàng kim",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 10,
                          "TenTuyChon": "Pudding trứng béo ngậy",
                          "GiaTangThem": 9000
                      },
                      {
                          "MaTuyChon": 11,
                          "TenTuyChon": "Thạch dừa giòn sần sật",
                          "GiaTangThem": 6000
                      },
                      {
                          "MaTuyChon": 12,
                          "TenTuyChon": "Kem Cheese phô mai mặn",
                          "GiaTangThem": 12000
                      },
                      {
                          "MaTuyChon": 13,
                          "TenTuyChon": "Đào miếng giòn thêm (2 miếng)",
                          "GiaTangThem": 10000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 47,
          "MaDanhMuc": 2,
          "TenSanPham": "Cà Phê Kem Béo Hạt Dẻ Cười",
          "MoTa": "Espresso phủ lớp kem sữa hạt dẻ cười Pistachio xanh ngọc béo thơm độc nhất vô nhị.",
          "GiaGoc": 48000,
          "HinhAnh": "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500",
          "Rating": 4.9,
          "LuotDat": 215,
          "badge": "Mới Ra Mắt",
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 1,
                  "TenKichThuoc": "Size Vừa (M) 500ml",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 2,
                  "TenKichThuoc": "Size Lớn (L) 700ml",
                  "GiaTangThem": 8000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 1,
                  "TenNhom": "Mức Độ Ngọt (Đường)",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 1,
                          "TenTuyChon": "100% Đường chuẩn vị",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 2,
                          "TenTuyChon": "70% Ngọt vừa thanh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 3,
                          "TenTuyChon": "50% Ít ngọt heathy",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 4,
                          "TenTuyChon": "0% Không đường",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 2,
                  "TenNhom": "Lượng Đá Mát Lạnh",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 5,
                          "TenTuyChon": "100% Đá mát lạnh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 6,
                          "TenTuyChon": "50% Ít đá",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 7,
                          "TenTuyChon": "Không đá (Uống lạnh)",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 8,
                          "TenTuyChon": "Uống nóng (Ấm)",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 3,
                  "TenNhom": "Topping Cao Cấp Thêm",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 3,
                  "Options": [
                      {
                          "MaTuyChon": 9,
                          "TenTuyChon": "Trân châu hoàng kim",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 10,
                          "TenTuyChon": "Pudding trứng béo ngậy",
                          "GiaTangThem": 9000
                      },
                      {
                          "MaTuyChon": 11,
                          "TenTuyChon": "Thạch dừa giòn sần sật",
                          "GiaTangThem": 6000
                      },
                      {
                          "MaTuyChon": 12,
                          "TenTuyChon": "Kem Cheese phô mai mặn",
                          "GiaTangThem": 12000
                      },
                      {
                          "MaTuyChon": 13,
                          "TenTuyChon": "Đào miếng giòn thêm (2 miếng)",
                          "GiaTangThem": 10000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 48,
          "MaDanhMuc": 2,
          "TenSanPham": "Pour Over V60 Cà Phê Specialty",
          "MoTa": "Phương pháp pha thủ công V60 tôn vinh trọn vẹn hương hoa cỏ và quả mọng của hạt cà phê cao nguyên.",
          "GiaGoc": 55000,
          "HinhAnh": "https://images.unsplash.com/photo-1498804103079-a6351b050096?w=500",
          "Rating": 4.9,
          "LuotDat": 130,
          "badge": "Specialty",
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 1,
                  "TenKichThuoc": "Size Vừa (M) 500ml",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 2,
                  "TenKichThuoc": "Size Lớn (L) 700ml",
                  "GiaTangThem": 8000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 1,
                  "TenNhom": "Mức Độ Ngọt (Đường)",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 1,
                          "TenTuyChon": "100% Đường chuẩn vị",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 2,
                          "TenTuyChon": "70% Ngọt vừa thanh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 3,
                          "TenTuyChon": "50% Ít ngọt heathy",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 4,
                          "TenTuyChon": "0% Không đường",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 2,
                  "TenNhom": "Lượng Đá Mát Lạnh",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 5,
                          "TenTuyChon": "100% Đá mát lạnh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 6,
                          "TenTuyChon": "50% Ít đá",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 7,
                          "TenTuyChon": "Không đá (Uống lạnh)",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 8,
                          "TenTuyChon": "Uống nóng (Ấm)",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 3,
                  "TenNhom": "Topping Cao Cấp Thêm",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 3,
                  "Options": [
                      {
                          "MaTuyChon": 9,
                          "TenTuyChon": "Trân châu hoàng kim",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 10,
                          "TenTuyChon": "Pudding trứng béo ngậy",
                          "GiaTangThem": 9000
                      },
                      {
                          "MaTuyChon": 11,
                          "TenTuyChon": "Thạch dừa giòn sần sật",
                          "GiaTangThem": 6000
                      },
                      {
                          "MaTuyChon": 12,
                          "TenTuyChon": "Kem Cheese phô mai mặn",
                          "GiaTangThem": 12000
                      },
                      {
                          "MaTuyChon": 13,
                          "TenTuyChon": "Đào miếng giòn thêm (2 miếng)",
                          "GiaTangThem": 10000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 49,
          "MaDanhMuc": 2,
          "TenSanPham": "Cà Phê Bơ Sáp Đắk Lắk",
          "MoTa": "Sinh tố bơ sáp dẻo mịn béo ngậy được rót thêm shot cà phê phin tạo nên thức uống dinh dưỡng đỉnh cao.",
          "GiaGoc": 42000,
          "HinhAnh": "https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=500",
          "Rating": 4.8,
          "LuotDat": 275,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 1,
                  "TenKichThuoc": "Size Vừa (M) 500ml",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 2,
                  "TenKichThuoc": "Size Lớn (L) 700ml",
                  "GiaTangThem": 8000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 1,
                  "TenNhom": "Mức Độ Ngọt (Đường)",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 1,
                          "TenTuyChon": "100% Đường chuẩn vị",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 2,
                          "TenTuyChon": "70% Ngọt vừa thanh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 3,
                          "TenTuyChon": "50% Ít ngọt heathy",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 4,
                          "TenTuyChon": "0% Không đường",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 2,
                  "TenNhom": "Lượng Đá Mát Lạnh",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 5,
                          "TenTuyChon": "100% Đá mát lạnh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 6,
                          "TenTuyChon": "50% Ít đá",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 7,
                          "TenTuyChon": "Không đá (Uống lạnh)",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 8,
                          "TenTuyChon": "Uống nóng (Ấm)",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 3,
                  "TenNhom": "Topping Cao Cấp Thêm",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 3,
                  "Options": [
                      {
                          "MaTuyChon": 9,
                          "TenTuyChon": "Trân châu hoàng kim",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 10,
                          "TenTuyChon": "Pudding trứng béo ngậy",
                          "GiaTangThem": 9000
                      },
                      {
                          "MaTuyChon": 11,
                          "TenTuyChon": "Thạch dừa giòn sần sật",
                          "GiaTangThem": 6000
                      },
                      {
                          "MaTuyChon": 12,
                          "TenTuyChon": "Kem Cheese phô mai mặn",
                          "GiaTangThem": 12000
                      },
                      {
                          "MaTuyChon": 13,
                          "TenTuyChon": "Đào miếng giòn thêm (2 miếng)",
                          "GiaTangThem": 10000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 50,
          "MaDanhMuc": 2,
          "TenSanPham": "Espresso Tonic Chanh Vàng Đá",
          "MoTa": "Nước Tonic sủi bọt hòa cùng Espresso và lát chanh vàng mang hương vị cà phê hiện đại kiểu Âu.",
          "GiaGoc": 42000,
          "HinhAnh": "https://images.unsplash.com/photo-1534778101976-62847782c213?w=500",
          "Rating": 4.7,
          "LuotDat": 170,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 1,
                  "TenKichThuoc": "Size Vừa (M) 500ml",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 2,
                  "TenKichThuoc": "Size Lớn (L) 700ml",
                  "GiaTangThem": 8000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 1,
                  "TenNhom": "Mức Độ Ngọt (Đường)",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 1,
                          "TenTuyChon": "100% Đường chuẩn vị",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 2,
                          "TenTuyChon": "70% Ngọt vừa thanh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 3,
                          "TenTuyChon": "50% Ít ngọt heathy",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 4,
                          "TenTuyChon": "0% Không đường",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 2,
                  "TenNhom": "Lượng Đá Mát Lạnh",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 5,
                          "TenTuyChon": "100% Đá mát lạnh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 6,
                          "TenTuyChon": "50% Ít đá",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 7,
                          "TenTuyChon": "Không đá (Uống lạnh)",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 8,
                          "TenTuyChon": "Uống nóng (Ấm)",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 3,
                  "TenNhom": "Topping Cao Cấp Thêm",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 3,
                  "Options": [
                      {
                          "MaTuyChon": 9,
                          "TenTuyChon": "Trân châu hoàng kim",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 10,
                          "TenTuyChon": "Pudding trứng béo ngậy",
                          "GiaTangThem": 9000
                      },
                      {
                          "MaTuyChon": 11,
                          "TenTuyChon": "Thạch dừa giòn sần sật",
                          "GiaTangThem": 6000
                      },
                      {
                          "MaTuyChon": 12,
                          "TenTuyChon": "Kem Cheese phô mai mặn",
                          "GiaTangThem": 12000
                      },
                      {
                          "MaTuyChon": 13,
                          "TenTuyChon": "Đào miếng giòn thêm (2 miếng)",
                          "GiaTangThem": 10000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 51,
          "MaDanhMuc": 2,
          "TenSanPham": "Cà Phê Sữa Chua Nếp Cẩm",
          "MoTa": "Hạt nếp cẩm dẻo thơm kết hợp sữa chua thanh mát và cà phê phin đậm vị truyền thống.",
          "GiaGoc": 36000,
          "HinhAnh": "https://images.unsplash.com/photo-1518832553480-cd0e625ed3e6?w=500",
          "Rating": 4.7,
          "LuotDat": 220,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 1,
                  "TenKichThuoc": "Size Vừa (M) 500ml",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 2,
                  "TenKichThuoc": "Size Lớn (L) 700ml",
                  "GiaTangThem": 8000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 1,
                  "TenNhom": "Mức Độ Ngọt (Đường)",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 1,
                          "TenTuyChon": "100% Đường chuẩn vị",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 2,
                          "TenTuyChon": "70% Ngọt vừa thanh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 3,
                          "TenTuyChon": "50% Ít ngọt heathy",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 4,
                          "TenTuyChon": "0% Không đường",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 2,
                  "TenNhom": "Lượng Đá Mát Lạnh",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 5,
                          "TenTuyChon": "100% Đá mát lạnh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 6,
                          "TenTuyChon": "50% Ít đá",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 7,
                          "TenTuyChon": "Không đá (Uống lạnh)",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 8,
                          "TenTuyChon": "Uống nóng (Ấm)",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 3,
                  "TenNhom": "Topping Cao Cấp Thêm",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 3,
                  "Options": [
                      {
                          "MaTuyChon": 9,
                          "TenTuyChon": "Trân châu hoàng kim",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 10,
                          "TenTuyChon": "Pudding trứng béo ngậy",
                          "GiaTangThem": 9000
                      },
                      {
                          "MaTuyChon": 11,
                          "TenTuyChon": "Thạch dừa giòn sần sật",
                          "GiaTangThem": 6000
                      },
                      {
                          "MaTuyChon": 12,
                          "TenTuyChon": "Kem Cheese phô mai mặn",
                          "GiaTangThem": 12000
                      },
                      {
                          "MaTuyChon": 13,
                          "TenTuyChon": "Đào miếng giòn thêm (2 miếng)",
                          "GiaTangThem": 10000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 52,
          "MaDanhMuc": 2,
          "TenSanPham": "Flat White Sữa Nóng Mịn Màng",
          "MoTa": "Double ristretto đậm đà kết hợp sữa tươi đánh micro-foam mỏng mịn như lụa chuẩn phong cách Úc.",
          "GiaGoc": 42000,
          "HinhAnh": "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=500",
          "Rating": 4.8,
          "LuotDat": 195,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 1,
                  "TenKichThuoc": "Size Vừa (M) 500ml",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 2,
                  "TenKichThuoc": "Size Lớn (L) 700ml",
                  "GiaTangThem": 8000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 1,
                  "TenNhom": "Mức Độ Ngọt (Đường)",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 1,
                          "TenTuyChon": "100% Đường chuẩn vị",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 2,
                          "TenTuyChon": "70% Ngọt vừa thanh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 3,
                          "TenTuyChon": "50% Ít ngọt heathy",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 4,
                          "TenTuyChon": "0% Không đường",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 2,
                  "TenNhom": "Lượng Đá Mát Lạnh",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 5,
                          "TenTuyChon": "100% Đá mát lạnh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 6,
                          "TenTuyChon": "50% Ít đá",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 7,
                          "TenTuyChon": "Không đá (Uống lạnh)",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 8,
                          "TenTuyChon": "Uống nóng (Ấm)",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 3,
                  "TenNhom": "Topping Cao Cấp Thêm",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 3,
                  "Options": [
                      {
                          "MaTuyChon": 9,
                          "TenTuyChon": "Trân châu hoàng kim",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 10,
                          "TenTuyChon": "Pudding trứng béo ngậy",
                          "GiaTangThem": 9000
                      },
                      {
                          "MaTuyChon": 11,
                          "TenTuyChon": "Thạch dừa giòn sần sật",
                          "GiaTangThem": 6000
                      },
                      {
                          "MaTuyChon": 12,
                          "TenTuyChon": "Kem Cheese phô mai mặn",
                          "GiaTangThem": 12000
                      },
                      {
                          "MaTuyChon": 13,
                          "TenTuyChon": "Đào miếng giòn thêm (2 miếng)",
                          "GiaTangThem": 10000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 53,
          "MaDanhMuc": 2,
          "TenSanPham": "Cà Phê Quế Hồi Nóng Ấm Mùa Đông",
          "MoTa": "Cà phê ủ cùng thanh quế rừng và hoa hồi mang lại hương thơm ấm áp xua tan cái lạnh.",
          "GiaGoc": 38000,
          "HinhAnh": "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500",
          "Rating": 4.6,
          "LuotDat": 145,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 1,
                  "TenKichThuoc": "Size Vừa (M) 500ml",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 2,
                  "TenKichThuoc": "Size Lớn (L) 700ml",
                  "GiaTangThem": 8000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 1,
                  "TenNhom": "Mức Độ Ngọt (Đường)",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 1,
                          "TenTuyChon": "100% Đường chuẩn vị",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 2,
                          "TenTuyChon": "70% Ngọt vừa thanh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 3,
                          "TenTuyChon": "50% Ít ngọt heathy",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 4,
                          "TenTuyChon": "0% Không đường",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 2,
                  "TenNhom": "Lượng Đá Mát Lạnh",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 5,
                          "TenTuyChon": "100% Đá mát lạnh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 6,
                          "TenTuyChon": "50% Ít đá",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 7,
                          "TenTuyChon": "Không đá (Uống lạnh)",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 8,
                          "TenTuyChon": "Uống nóng (Ấm)",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 3,
                  "TenNhom": "Topping Cao Cấp Thêm",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 3,
                  "Options": [
                      {
                          "MaTuyChon": 9,
                          "TenTuyChon": "Trân châu hoàng kim",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 10,
                          "TenTuyChon": "Pudding trứng béo ngậy",
                          "GiaTangThem": 9000
                      },
                      {
                          "MaTuyChon": 11,
                          "TenTuyChon": "Thạch dừa giòn sần sật",
                          "GiaTangThem": 6000
                      },
                      {
                          "MaTuyChon": 12,
                          "TenTuyChon": "Kem Cheese phô mai mặn",
                          "GiaTangThem": 12000
                      },
                      {
                          "MaTuyChon": 13,
                          "TenTuyChon": "Đào miếng giòn thêm (2 miếng)",
                          "GiaTangThem": 10000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 54,
          "MaDanhMuc": 2,
          "TenSanPham": "Cold Brew Macchiato Muối Biển",
          "MoTa": "Cà phê ủ lạnh thanh mát bên dưới phủ lớp foam muối biển dày mịn béo ngọt hài hòa.",
          "GiaGoc": 44000,
          "HinhAnh": "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=500",
          "Rating": 4.9,
          "LuotDat": 290,
          "badge": "Hot",
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 1,
                  "TenKichThuoc": "Size Vừa (M) 500ml",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 2,
                  "TenKichThuoc": "Size Lớn (L) 700ml",
                  "GiaTangThem": 8000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 1,
                  "TenNhom": "Mức Độ Ngọt (Đường)",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 1,
                          "TenTuyChon": "100% Đường chuẩn vị",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 2,
                          "TenTuyChon": "70% Ngọt vừa thanh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 3,
                          "TenTuyChon": "50% Ít ngọt heathy",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 4,
                          "TenTuyChon": "0% Không đường",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 2,
                  "TenNhom": "Lượng Đá Mát Lạnh",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 5,
                          "TenTuyChon": "100% Đá mát lạnh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 6,
                          "TenTuyChon": "50% Ít đá",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 7,
                          "TenTuyChon": "Không đá (Uống lạnh)",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 8,
                          "TenTuyChon": "Uống nóng (Ấm)",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 3,
                  "TenNhom": "Topping Cao Cấp Thêm",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 3,
                  "Options": [
                      {
                          "MaTuyChon": 9,
                          "TenTuyChon": "Trân châu hoàng kim",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 10,
                          "TenTuyChon": "Pudding trứng béo ngậy",
                          "GiaTangThem": 9000
                      },
                      {
                          "MaTuyChon": 11,
                          "TenTuyChon": "Thạch dừa giòn sần sật",
                          "GiaTangThem": 6000
                      },
                      {
                          "MaTuyChon": 12,
                          "TenTuyChon": "Kem Cheese phô mai mặn",
                          "GiaTangThem": 12000
                      },
                      {
                          "MaTuyChon": 13,
                          "TenTuyChon": "Đào miếng giòn thêm (2 miếng)",
                          "GiaTangThem": 10000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 55,
          "MaDanhMuc": 2,
          "TenSanPham": "Cà Phê Sữa Tươi Đường Đen Boba",
          "MoTa": "Cà phê phin kết hợp sữa tươi thanh trùng và những hạt trân châu đường đen dẻo quánh nhai vui miệng.",
          "GiaGoc": 38000,
          "HinhAnh": "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500",
          "Rating": 4.8,
          "LuotDat": 310,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 1,
                  "TenKichThuoc": "Size Vừa (M) 500ml",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 2,
                  "TenKichThuoc": "Size Lớn (L) 700ml",
                  "GiaTangThem": 8000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 1,
                  "TenNhom": "Mức Độ Ngọt (Đường)",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 1,
                          "TenTuyChon": "100% Đường chuẩn vị",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 2,
                          "TenTuyChon": "70% Ngọt vừa thanh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 3,
                          "TenTuyChon": "50% Ít ngọt heathy",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 4,
                          "TenTuyChon": "0% Không đường",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 2,
                  "TenNhom": "Lượng Đá Mát Lạnh",
                  "BatBuocChon": 1,
                  "SoLuongToiDa": 1,
                  "Options": [
                      {
                          "MaTuyChon": 5,
                          "TenTuyChon": "100% Đá mát lạnh",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 6,
                          "TenTuyChon": "50% Ít đá",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 7,
                          "TenTuyChon": "Không đá (Uống lạnh)",
                          "GiaTangThem": 0
                      },
                      {
                          "MaTuyChon": 8,
                          "TenTuyChon": "Uống nóng (Ấm)",
                          "GiaTangThem": 0
                      }
                  ]
              },
              {
                  "MaNhomTuyChon": 3,
                  "TenNhom": "Topping Cao Cấp Thêm",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 3,
                  "Options": [
                      {
                          "MaTuyChon": 9,
                          "TenTuyChon": "Trân châu hoàng kim",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 10,
                          "TenTuyChon": "Pudding trứng béo ngậy",
                          "GiaTangThem": 9000
                      },
                      {
                          "MaTuyChon": 11,
                          "TenTuyChon": "Thạch dừa giòn sần sật",
                          "GiaTangThem": 6000
                      },
                      {
                          "MaTuyChon": 12,
                          "TenTuyChon": "Kem Cheese phô mai mặn",
                          "GiaTangThem": 12000
                      },
                      {
                          "MaTuyChon": 13,
                          "TenTuyChon": "Đào miếng giòn thêm (2 miếng)",
                          "GiaTangThem": 10000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 56,
          "MaDanhMuc": 3,
          "TenSanPham": "Gà Rán Giòn Sốt Cay Hàn Quốc",
          "MoTa": "2 miếng đùi gà tẩm bột giòn rụm phủ ngập sốt tương ớt cay ngọt Yangnyeom đậm đà chuẩn vị Seoul.",
          "GiaGoc": 49000,
          "HinhAnh": "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=500",
          "Rating": 4.9,
          "LuotDat": 520,
          "badge": "Best Seller",
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 3,
                  "TenKichThuoc": "Phần Tiêu Chuẩn",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 4,
                  "TenKichThuoc": "Phần Lớn Siêu Nhiều",
                  "GiaTangThem": 15000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 4,
                  "TenNhom": "Nước Sốt & Bột Lắc",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 2,
                  "Options": [
                      {
                          "MaTuyChon": 14,
                          "TenTuyChon": "Sốt Mayonnaise béo ngậy",
                          "GiaTangThem": 5000
                      },
                      {
                          "MaTuyChon": 15,
                          "TenTuyChon": "Sốt tương cay Hàn Quốc",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 16,
                          "TenTuyChon": "Bột phô mai lắc thêm",
                          "GiaTangThem": 6000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 57,
          "MaDanhMuc": 3,
          "TenSanPham": "Khoai Tây Chiên Lắc Phô Mai Béo",
          "MoTa": "Khoai tây cọng Bỉ chiên vàng rộm lắc đều bột phô mai cam béo mặn thơm nức mũi.",
          "GiaGoc": 28000,
          "HinhAnh": "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=500",
          "Rating": 4.8,
          "LuotDat": 430,
          "badge": "Ăn Vặt Hot",
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 3,
                  "TenKichThuoc": "Phần Tiêu Chuẩn",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 4,
                  "TenKichThuoc": "Phần Lớn Siêu Nhiều",
                  "GiaTangThem": 15000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 4,
                  "TenNhom": "Nước Sốt & Bột Lắc",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 2,
                  "Options": [
                      {
                          "MaTuyChon": 14,
                          "TenTuyChon": "Sốt Mayonnaise béo ngậy",
                          "GiaTangThem": 5000
                      },
                      {
                          "MaTuyChon": 15,
                          "TenTuyChon": "Sốt tương cay Hàn Quốc",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 16,
                          "TenTuyChon": "Bột phô mai lắc thêm",
                          "GiaTangThem": 6000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 58,
          "MaDanhMuc": 3,
          "TenSanPham": "Tokbokki Phô Mai Kéo Sợi",
          "MoTa": "Bánh gạo dẻo dai nấu trong nước sốt cay nồng phủ lớp phô mai Mozzarella tan chảy kéo sợi hấp dẫn.",
          "GiaGoc": 45000,
          "HinhAnh": "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500",
          "Rating": 4.9,
          "LuotDat": 380,
          "badge": "Hot Trend",
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 3,
                  "TenKichThuoc": "Phần Tiêu Chuẩn",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 4,
                  "TenKichThuoc": "Phần Lớn Siêu Nhiều",
                  "GiaTangThem": 15000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 4,
                  "TenNhom": "Nước Sốt & Bột Lắc",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 2,
                  "Options": [
                      {
                          "MaTuyChon": 14,
                          "TenTuyChon": "Sốt Mayonnaise béo ngậy",
                          "GiaTangThem": 5000
                      },
                      {
                          "MaTuyChon": 15,
                          "TenTuyChon": "Sốt tương cay Hàn Quốc",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 16,
                          "TenTuyChon": "Bột phô mai lắc thêm",
                          "GiaTangThem": 6000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 59,
          "MaDanhMuc": 3,
          "TenSanPham": "Mực Vòng Chiên Giòn Tẩm Muối Tiêu",
          "MoTa": "Những vòng mực tươi giòn sần sật tẩm bột chiên phồng chấm sốt tương ớt mayonnaise béo ngậy.",
          "GiaGoc": 48000,
          "HinhAnh": "https://images.unsplash.com/photo-1585238342024-78d387f4a707?w=500",
          "Rating": 4.8,
          "LuotDat": 260,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 3,
                  "TenKichThuoc": "Phần Tiêu Chuẩn",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 4,
                  "TenKichThuoc": "Phần Lớn Siêu Nhiều",
                  "GiaTangThem": 15000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 4,
                  "TenNhom": "Nước Sốt & Bột Lắc",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 2,
                  "Options": [
                      {
                          "MaTuyChon": 14,
                          "TenTuyChon": "Sốt Mayonnaise béo ngậy",
                          "GiaTangThem": 5000
                      },
                      {
                          "MaTuyChon": 15,
                          "TenTuyChon": "Sốt tương cay Hàn Quốc",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 16,
                          "TenTuyChon": "Bột phô mai lắc thêm",
                          "GiaTangThem": 6000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 60,
          "MaDanhMuc": 3,
          "TenSanPham": "Xúc Xích Lốc Xoáy Phô Mai Nướng",
          "MoTa": "Xúc xích Đức xông khói xoắn ốc phết bơ tỏi và rắc bột phô mai nướng xém cạnh thơm lừng.",
          "GiaGoc": 25000,
          "HinhAnh": "https://images.unsplash.com/photo-1627054234553-611388719273?w=500",
          "Rating": 4.7,
          "LuotDat": 340,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 3,
                  "TenKichThuoc": "Phần Tiêu Chuẩn",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 4,
                  "TenKichThuoc": "Phần Lớn Siêu Nhiều",
                  "GiaTangThem": 15000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 4,
                  "TenNhom": "Nước Sốt & Bột Lắc",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 2,
                  "Options": [
                      {
                          "MaTuyChon": 14,
                          "TenTuyChon": "Sốt Mayonnaise béo ngậy",
                          "GiaTangThem": 5000
                      },
                      {
                          "MaTuyChon": 15,
                          "TenTuyChon": "Sốt tương cay Hàn Quốc",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 16,
                          "TenTuyChon": "Bột phô mai lắc thêm",
                          "GiaTangThem": 6000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 61,
          "MaDanhMuc": 3,
          "TenSanPham": "Gà Xiên Nướng Teriyaki Mè Trắng",
          "MoTa": "Thịt ức gà xiên nướng than hoa mềm mọng nước phủ nước sốt Teriyaki Nhật Bản ngọt thơm óng ánh.",
          "GiaGoc": 35000,
          "HinhAnh": "https://images.unsplash.com/photo-1562967914-608f82629710?w=500",
          "Rating": 4.8,
          "LuotDat": 290,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 3,
                  "TenKichThuoc": "Phần Tiêu Chuẩn",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 4,
                  "TenKichThuoc": "Phần Lớn Siêu Nhiều",
                  "GiaTangThem": 15000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 4,
                  "TenNhom": "Nước Sốt & Bột Lắc",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 2,
                  "Options": [
                      {
                          "MaTuyChon": 14,
                          "TenTuyChon": "Sốt Mayonnaise béo ngậy",
                          "GiaTangThem": 5000
                      },
                      {
                          "MaTuyChon": 15,
                          "TenTuyChon": "Sốt tương cay Hàn Quốc",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 16,
                          "TenTuyChon": "Bột phô mai lắc thêm",
                          "GiaTangThem": 6000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 62,
          "MaDanhMuc": 3,
          "TenSanPham": "Khoai Lang Kén Vừng Thơm Giòn",
          "MoTa": "Khoai lang vàng nhuyễn bọc nước cốt dừa thơm lừng chiên phồng rắc mè đen ăn hoài không ngán.",
          "GiaGoc": 25000,
          "HinhAnh": "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500",
          "Rating": 4.6,
          "LuotDat": 215,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 3,
                  "TenKichThuoc": "Phần Tiêu Chuẩn",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 4,
                  "TenKichThuoc": "Phần Lớn Siêu Nhiều",
                  "GiaTangThem": 15000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 4,
                  "TenNhom": "Nước Sốt & Bột Lắc",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 2,
                  "Options": [
                      {
                          "MaTuyChon": 14,
                          "TenTuyChon": "Sốt Mayonnaise béo ngậy",
                          "GiaTangThem": 5000
                      },
                      {
                          "MaTuyChon": 15,
                          "TenTuyChon": "Sốt tương cay Hàn Quốc",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 16,
                          "TenTuyChon": "Bột phô mai lắc thêm",
                          "GiaTangThem": 6000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 63,
          "MaDanhMuc": 3,
          "TenSanPham": "Cá Viên Chiên Nước Mắm Tỏi Ớt",
          "MoTa": "Cá viên chiên vàng giòn đảo ngập chảo sốt mắm kẹo tỏi ớt cay nồng tép mỡ giòn tan.",
          "GiaGoc": 35000,
          "HinhAnh": "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=500",
          "Rating": 4.9,
          "LuotDat": 410,
          "badge": "Đặc Sản Ăn Vặt",
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 3,
                  "TenKichThuoc": "Phần Tiêu Chuẩn",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 4,
                  "TenKichThuoc": "Phần Lớn Siêu Nhiều",
                  "GiaTangThem": 15000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 4,
                  "TenNhom": "Nước Sốt & Bột Lắc",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 2,
                  "Options": [
                      {
                          "MaTuyChon": 14,
                          "TenTuyChon": "Sốt Mayonnaise béo ngậy",
                          "GiaTangThem": 5000
                      },
                      {
                          "MaTuyChon": 15,
                          "TenTuyChon": "Sốt tương cay Hàn Quốc",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 16,
                          "TenTuyChon": "Bột phô mai lắc thêm",
                          "GiaTangThem": 6000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 64,
          "MaDanhMuc": 3,
          "TenSanPham": "Chả Giò Tôm Thịt Rế Giòn Rụm",
          "MoTa": "Vỏ bánh tráng rế cuốn nhân tôm đất tươi ngọt thịt nạc mộc nhĩ chiên giòn tan rụm từng miếng.",
          "GiaGoc": 38000,
          "HinhAnh": "https://images.unsplash.com/photo-1555126634-323283e090fa?w=500",
          "Rating": 4.8,
          "LuotDat": 280,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 3,
                  "TenKichThuoc": "Phần Tiêu Chuẩn",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 4,
                  "TenKichThuoc": "Phần Lớn Siêu Nhiều",
                  "GiaTangThem": 15000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 4,
                  "TenNhom": "Nước Sốt & Bột Lắc",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 2,
                  "Options": [
                      {
                          "MaTuyChon": 14,
                          "TenTuyChon": "Sốt Mayonnaise béo ngậy",
                          "GiaTangThem": 5000
                      },
                      {
                          "MaTuyChon": 15,
                          "TenTuyChon": "Sốt tương cay Hàn Quốc",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 16,
                          "TenTuyChon": "Bột phô mai lắc thêm",
                          "GiaTangThem": 6000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 65,
          "MaDanhMuc": 3,
          "TenSanPham": "Sủi Cảo Chiên Giòn Nhân Tôm Thịt",
          "MoTa": "Vỏ hoành thánh giòn tan chứa đầy ắp nhân thịt heo tôm băm thơm phức chấm giấm tiều pha ớt.",
          "GiaGoc": 39000,
          "HinhAnh": "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=500",
          "Rating": 4.8,
          "LuotDat": 275,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 3,
                  "TenKichThuoc": "Phần Tiêu Chuẩn",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 4,
                  "TenKichThuoc": "Phần Lớn Siêu Nhiều",
                  "GiaTangThem": 15000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 4,
                  "TenNhom": "Nước Sốt & Bột Lắc",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 2,
                  "Options": [
                      {
                          "MaTuyChon": 14,
                          "TenTuyChon": "Sốt Mayonnaise béo ngậy",
                          "GiaTangThem": 5000
                      },
                      {
                          "MaTuyChon": 15,
                          "TenTuyChon": "Sốt tương cay Hàn Quốc",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 16,
                          "TenTuyChon": "Bột phô mai lắc thêm",
                          "GiaTangThem": 6000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 66,
          "MaDanhMuc": 3,
          "TenSanPham": "Cánh Gà Chiên Nước Mắm Kẹo",
          "MoTa": "3 khúc cánh gà vàng ươm đảo sốt mắm Phú Quốc sánh đặc thơm nức tỏi phi giòn rụm.",
          "GiaGoc": 52000,
          "HinhAnh": "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=500",
          "Rating": 4.9,
          "LuotDat": 395,
          "badge": "Khuyên Dùng",
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 3,
                  "TenKichThuoc": "Phần Tiêu Chuẩn",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 4,
                  "TenKichThuoc": "Phần Lớn Siêu Nhiều",
                  "GiaTangThem": 15000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 4,
                  "TenNhom": "Nước Sốt & Bột Lắc",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 2,
                  "Options": [
                      {
                          "MaTuyChon": 14,
                          "TenTuyChon": "Sốt Mayonnaise béo ngậy",
                          "GiaTangThem": 5000
                      },
                      {
                          "MaTuyChon": 15,
                          "TenTuyChon": "Sốt tương cay Hàn Quốc",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 16,
                          "TenTuyChon": "Bột phô mai lắc thêm",
                          "GiaTangThem": 6000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 67,
          "MaDanhMuc": 3,
          "TenSanPham": "Mini Burger Bò Phô Mai Nướng",
          "MoTa": "Bánh mì burger mè mềm mại kẹp thịt bò Úc xay nướng thơm mọng nước và phô mai Cheddar chảy tràn.",
          "GiaGoc": 42000,
          "HinhAnh": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500",
          "Rating": 4.8,
          "LuotDat": 310,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 3,
                  "TenKichThuoc": "Phần Tiêu Chuẩn",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 4,
                  "TenKichThuoc": "Phần Lớn Siêu Nhiều",
                  "GiaTangThem": 15000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 4,
                  "TenNhom": "Nước Sốt & Bột Lắc",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 2,
                  "Options": [
                      {
                          "MaTuyChon": 14,
                          "TenTuyChon": "Sốt Mayonnaise béo ngậy",
                          "GiaTangThem": 5000
                      },
                      {
                          "MaTuyChon": 15,
                          "TenTuyChon": "Sốt tương cay Hàn Quốc",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 16,
                          "TenTuyChon": "Bột phô mai lắc thêm",
                          "GiaTangThem": 6000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 68,
          "MaDanhMuc": 3,
          "TenSanPham": "Bánh Mì Nướng Muối Ớt Chà Bông",
          "MoTa": "Bánh mì ép dẹp nướng giòn rụm phết bơ sốt sa tế cay cay phủ chà bông xúc xích và mỡ hành thơm phức.",
          "GiaGoc": 25000,
          "HinhAnh": "https://images.unsplash.com/photo-1509722747041-616f39b57569?w=500",
          "Rating": 4.7,
          "LuotDat": 330,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 3,
                  "TenKichThuoc": "Phần Tiêu Chuẩn",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 4,
                  "TenKichThuoc": "Phần Lớn Siêu Nhiều",
                  "GiaTangThem": 15000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 4,
                  "TenNhom": "Nước Sốt & Bột Lắc",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 2,
                  "Options": [
                      {
                          "MaTuyChon": 14,
                          "TenTuyChon": "Sốt Mayonnaise béo ngậy",
                          "GiaTangThem": 5000
                      },
                      {
                          "MaTuyChon": 15,
                          "TenTuyChon": "Sốt tương cay Hàn Quốc",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 16,
                          "TenTuyChon": "Bột phô mai lắc thêm",
                          "GiaTangThem": 6000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 69,
          "MaDanhMuc": 3,
          "TenSanPham": "Há Cảo Hấp Tôm Thịt Quảng Đông",
          "MoTa": "Từng viên há cảo vỏ trong veo dai mềm thấy rõ nhân tôm tươi nguyên con ngọt lịm chấm tương ớt.",
          "GiaGoc": 38000,
          "HinhAnh": "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=500",
          "Rating": 4.8,
          "LuotDat": 245,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 3,
                  "TenKichThuoc": "Phần Tiêu Chuẩn",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 4,
                  "TenKichThuoc": "Phần Lớn Siêu Nhiều",
                  "GiaTangThem": 15000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 4,
                  "TenNhom": "Nước Sốt & Bột Lắc",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 2,
                  "Options": [
                      {
                          "MaTuyChon": 14,
                          "TenTuyChon": "Sốt Mayonnaise béo ngậy",
                          "GiaTangThem": 5000
                      },
                      {
                          "MaTuyChon": 15,
                          "TenTuyChon": "Sốt tương cay Hàn Quốc",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 16,
                          "TenTuyChon": "Bột phô mai lắc thêm",
                          "GiaTangThem": 6000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 70,
          "MaDanhMuc": 3,
          "TenSanPham": "Bò Viên Gân Chiên Cay Nồng",
          "MoTa": "Bò viên gân dai sần sật chiên vàng chiên cùng đậu bắp và tỏi ớt chấm tương đen sa tế chuẩn vị.",
          "GiaGoc": 34000,
          "HinhAnh": "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=500",
          "Rating": 4.6,
          "LuotDat": 210,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 3,
                  "TenKichThuoc": "Phần Tiêu Chuẩn",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 4,
                  "TenKichThuoc": "Phần Lớn Siêu Nhiều",
                  "GiaTangThem": 15000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 4,
                  "TenNhom": "Nước Sốt & Bột Lắc",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 2,
                  "Options": [
                      {
                          "MaTuyChon": 14,
                          "TenTuyChon": "Sốt Mayonnaise béo ngậy",
                          "GiaTangThem": 5000
                      },
                      {
                          "MaTuyChon": 15,
                          "TenTuyChon": "Sốt tương cay Hàn Quốc",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 16,
                          "TenTuyChon": "Bột phô mai lắc thêm",
                          "GiaTangThem": 6000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 71,
          "MaDanhMuc": 3,
          "TenSanPham": "Gà Nugget Chiên Giòn Sốt BBQ",
          "MoTa": "6 miếng gà nugget thịt nạc mềm thơm bọc lớp vỏ bột xù vàng óng chấm sốt thịt nướng BBQ.",
          "GiaGoc": 35000,
          "HinhAnh": "https://images.unsplash.com/photo-1562967914-608f82629710?w=500",
          "Rating": 4.7,
          "LuotDat": 290,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 3,
                  "TenKichThuoc": "Phần Tiêu Chuẩn",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 4,
                  "TenKichThuoc": "Phần Lớn Siêu Nhiều",
                  "GiaTangThem": 15000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 4,
                  "TenNhom": "Nước Sốt & Bột Lắc",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 2,
                  "Options": [
                      {
                          "MaTuyChon": 14,
                          "TenTuyChon": "Sốt Mayonnaise béo ngậy",
                          "GiaTangThem": 5000
                      },
                      {
                          "MaTuyChon": 15,
                          "TenTuyChon": "Sốt tương cay Hàn Quốc",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 16,
                          "TenTuyChon": "Bột phô mai lắc thêm",
                          "GiaTangThem": 6000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 72,
          "MaDanhMuc": 3,
          "TenSanPham": "Kimbap Chiên Xù Phô Mai Hàn Quốc",
          "MoTa": "Cuộn cơm rong biển nhân xúc xích củ cải thanh cua lăn bột chiên xù giòn tan chấm sốt Mayonnaise cay.",
          "GiaGoc": 38000,
          "HinhAnh": "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500",
          "Rating": 4.8,
          "LuotDat": 360,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 3,
                  "TenKichThuoc": "Phần Tiêu Chuẩn",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 4,
                  "TenKichThuoc": "Phần Lớn Siêu Nhiều",
                  "GiaTangThem": 15000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 4,
                  "TenNhom": "Nước Sốt & Bột Lắc",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 2,
                  "Options": [
                      {
                          "MaTuyChon": 14,
                          "TenTuyChon": "Sốt Mayonnaise béo ngậy",
                          "GiaTangThem": 5000
                      },
                      {
                          "MaTuyChon": 15,
                          "TenTuyChon": "Sốt tương cay Hàn Quốc",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 16,
                          "TenTuyChon": "Bột phô mai lắc thêm",
                          "GiaTangThem": 6000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 73,
          "MaDanhMuc": 3,
          "TenSanPham": "Khoai Tây Múi Cau Nướng Thảo Mộc",
          "MoTa": "Khoai tây cắt múi cau nguyên vỏ tẩm dầu oliu lá hương thảo nướng giòn rụm bên ngoài bùi bùi bên trong.",
          "GiaGoc": 32000,
          "HinhAnh": "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=500",
          "Rating": 4.7,
          "LuotDat": 220,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 3,
                  "TenKichThuoc": "Phần Tiêu Chuẩn",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 4,
                  "TenKichThuoc": "Phần Lớn Siêu Nhiều",
                  "GiaTangThem": 15000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 4,
                  "TenNhom": "Nước Sốt & Bột Lắc",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 2,
                  "Options": [
                      {
                          "MaTuyChon": 14,
                          "TenTuyChon": "Sốt Mayonnaise béo ngậy",
                          "GiaTangThem": 5000
                      },
                      {
                          "MaTuyChon": 15,
                          "TenTuyChon": "Sốt tương cay Hàn Quốc",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 16,
                          "TenTuyChon": "Bột phô mai lắc thêm",
                          "GiaTangThem": 6000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 74,
          "MaDanhMuc": 3,
          "TenSanPham": "Tôm Cuộn Khoai Tây Chiên Giòn",
          "MoTa": "Tôm sú tươi ngọt được quấn quanh bởi những sợi khoai tây vàng ươm chiên xù chấm sốt chua ngọt.",
          "GiaGoc": 45000,
          "HinhAnh": "https://images.unsplash.com/photo-1585238342024-78d387f4a707?w=500",
          "Rating": 4.9,
          "LuotDat": 310,
          "badge": "Món Hot",
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 3,
                  "TenKichThuoc": "Phần Tiêu Chuẩn",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 4,
                  "TenKichThuoc": "Phần Lớn Siêu Nhiều",
                  "GiaTangThem": 15000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 4,
                  "TenNhom": "Nước Sốt & Bột Lắc",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 2,
                  "Options": [
                      {
                          "MaTuyChon": 14,
                          "TenTuyChon": "Sốt Mayonnaise béo ngậy",
                          "GiaTangThem": 5000
                      },
                      {
                          "MaTuyChon": 15,
                          "TenTuyChon": "Sốt tương cay Hàn Quốc",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 16,
                          "TenTuyChon": "Bột phô mai lắc thêm",
                          "GiaTangThem": 6000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 75,
          "MaDanhMuc": 3,
          "TenSanPham": "Đậu Hũ Phô Mai Chiên Béo Ngậy",
          "MoTa": "Đậu hũ non mịn chứa nhân phô mai béo ngậy bên trong cắn ngập miệng tan chảy tức thì.",
          "GiaGoc": 35000,
          "HinhAnh": "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=500",
          "Rating": 4.8,
          "LuotDat": 280,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 3,
                  "TenKichThuoc": "Phần Tiêu Chuẩn",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 4,
                  "TenKichThuoc": "Phần Lớn Siêu Nhiều",
                  "GiaTangThem": 15000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 4,
                  "TenNhom": "Nước Sốt & Bột Lắc",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 2,
                  "Options": [
                      {
                          "MaTuyChon": 14,
                          "TenTuyChon": "Sốt Mayonnaise béo ngậy",
                          "GiaTangThem": 5000
                      },
                      {
                          "MaTuyChon": 15,
                          "TenTuyChon": "Sốt tương cay Hàn Quốc",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 16,
                          "TenTuyChon": "Bột phô mai lắc thêm",
                          "GiaTangThem": 6000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 76,
          "MaDanhMuc": 3,
          "TenSanPham": "Bánh Gối Nhân Thịt Nấm Miến",
          "MoTa": "Chiếc bánh hình quạt gối chiên vàng giòn rụm nhân thịt băm mộc nhĩ trứng cút chấm nước mắm chua ngọt.",
          "GiaGoc": 28000,
          "HinhAnh": "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=500",
          "Rating": 4.7,
          "LuotDat": 195,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 3,
                  "TenKichThuoc": "Phần Tiêu Chuẩn",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 4,
                  "TenKichThuoc": "Phần Lớn Siêu Nhiều",
                  "GiaTangThem": 15000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 4,
                  "TenNhom": "Nước Sốt & Bột Lắc",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 2,
                  "Options": [
                      {
                          "MaTuyChon": 14,
                          "TenTuyChon": "Sốt Mayonnaise béo ngậy",
                          "GiaTangThem": 5000
                      },
                      {
                          "MaTuyChon": 15,
                          "TenTuyChon": "Sốt tương cay Hàn Quốc",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 16,
                          "TenTuyChon": "Bột phô mai lắc thêm",
                          "GiaTangThem": 6000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 77,
          "MaDanhMuc": 3,
          "TenSanPham": "Nem Chua Rán Hà Nội Chuẩn Vị",
          "MoTa": "5 chiếc nem chua lăn bột xù chiên nóng hổi bên ngoài giòn tan bên trong dai ngọt thơm lừng.",
          "GiaGoc": 39000,
          "HinhAnh": "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=500",
          "Rating": 4.9,
          "LuotDat": 420,
          "badge": "Đặc Sản Hà Nội",
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 3,
                  "TenKichThuoc": "Phần Tiêu Chuẩn",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 4,
                  "TenKichThuoc": "Phần Lớn Siêu Nhiều",
                  "GiaTangThem": 15000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 4,
                  "TenNhom": "Nước Sốt & Bột Lắc",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 2,
                  "Options": [
                      {
                          "MaTuyChon": 14,
                          "TenTuyChon": "Sốt Mayonnaise béo ngậy",
                          "GiaTangThem": 5000
                      },
                      {
                          "MaTuyChon": 15,
                          "TenTuyChon": "Sốt tương cay Hàn Quốc",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 16,
                          "TenTuyChon": "Bột phô mai lắc thêm",
                          "GiaTangThem": 6000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 78,
          "MaDanhMuc": 3,
          "TenSanPham": "Bắp Rang Bơ Phô Mai Khổng Lồ",
          "MoTa": "Hộp bắp rang bơ bung to tròn thơm lừng mùi bơ ngọt ngào áo đều lớp bột phô mai mặn mà cực thích.",
          "GiaGoc": 30000,
          "HinhAnh": "https://images.unsplash.com/photo-1578849278619-e73505e9610f?w=500",
          "Rating": 4.6,
          "LuotDat": 250,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 3,
                  "TenKichThuoc": "Phần Tiêu Chuẩn",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 4,
                  "TenKichThuoc": "Phần Lớn Siêu Nhiều",
                  "GiaTangThem": 15000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 4,
                  "TenNhom": "Nước Sốt & Bột Lắc",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 2,
                  "Options": [
                      {
                          "MaTuyChon": 14,
                          "TenTuyChon": "Sốt Mayonnaise béo ngậy",
                          "GiaTangThem": 5000
                      },
                      {
                          "MaTuyChon": 15,
                          "TenTuyChon": "Sốt tương cay Hàn Quốc",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 16,
                          "TenTuyChon": "Bột phô mai lắc thêm",
                          "GiaTangThem": 6000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 79,
          "MaDanhMuc": 3,
          "TenSanPham": "Sandwich Kẹp Thịt Bò Trứng Chảy",
          "MoTa": "Bánh mì nướng giòn kẹp thịt bò bằm xào hành tây và trứng ốp la lòng đào béo ngậy kèm rau xà lách.",
          "GiaGoc": 38000,
          "HinhAnh": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500",
          "Rating": 4.8,
          "LuotDat": 270,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 3,
                  "TenKichThuoc": "Phần Tiêu Chuẩn",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 4,
                  "TenKichThuoc": "Phần Lớn Siêu Nhiều",
                  "GiaTangThem": 15000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 4,
                  "TenNhom": "Nước Sốt & Bột Lắc",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 2,
                  "Options": [
                      {
                          "MaTuyChon": 14,
                          "TenTuyChon": "Sốt Mayonnaise béo ngậy",
                          "GiaTangThem": 5000
                      },
                      {
                          "MaTuyChon": 15,
                          "TenTuyChon": "Sốt tương cay Hàn Quốc",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 16,
                          "TenTuyChon": "Bột phô mai lắc thêm",
                          "GiaTangThem": 6000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 80,
          "MaDanhMuc": 3,
          "TenSanPham": "Xúc Xích Phô Mai Bọc Ngô Mỹ",
          "MoTa": "Cây xúc xích dài bọc phô mai kéo sợi và hạt ngô ngọt chiên xù giòn tan rưới đẫm sốt Mayonnaise.",
          "GiaGoc": 32000,
          "HinhAnh": "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=500",
          "Rating": 4.8,
          "LuotDat": 310,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 3,
                  "TenKichThuoc": "Phần Tiêu Chuẩn",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 4,
                  "TenKichThuoc": "Phần Lớn Siêu Nhiều",
                  "GiaTangThem": 15000
              }
          ],
          "OptionGroups": [
              {
                  "MaNhomTuyChon": 4,
                  "TenNhom": "Nước Sốt & Bột Lắc",
                  "BatBuocChon": 0,
                  "SoLuongToiDa": 2,
                  "Options": [
                      {
                          "MaTuyChon": 14,
                          "TenTuyChon": "Sốt Mayonnaise béo ngậy",
                          "GiaTangThem": 5000
                      },
                      {
                          "MaTuyChon": 15,
                          "TenTuyChon": "Sốt tương cay Hàn Quốc",
                          "GiaTangThem": 7000
                      },
                      {
                          "MaTuyChon": 16,
                          "TenTuyChon": "Bột phô mai lắc thêm",
                          "GiaTangThem": 6000
                      }
                  ]
              }
          ]
      },
      {
          "MaSanPham": 81,
          "MaDanhMuc": 4,
          "TenSanPham": "Bánh Tiramisu Cà Phê Ý",
          "MoTa": "Từng lớp bánh Ladyfingers đẫm cà phê rượu rum xen lẫn kem phô mai Mascarpone béo ngậy phủ bột cacao.",
          "GiaGoc": 42000,
          "HinhAnh": "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500",
          "Rating": 4.9,
          "LuotDat": 390,
          "badge": "Signature",
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 5,
                  "TenKichThuoc": "1 Phần Thưởng Thức",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 6,
                  "TenKichThuoc": "Hộp Quà Tặng 2 Phần",
                  "GiaTangThem": 25000
              }
          ],
          "OptionGroups": []
      },
      {
          "MaSanPham": 82,
          "MaDanhMuc": 4,
          "TenSanPham": "Croissant Bơ Pháp Trứng Muối",
          "MoTa": "Bánh sừng bò ngàn lớp thơm lừng bơ Pháp cao cấp chứa đầy ắp sốt kim sa trứng muối chảy béo bùi.",
          "GiaGoc": 35000,
          "HinhAnh": "https://images.unsplash.com/photo-1587314168485-3236d6710814?w=500",
          "Rating": 4.8,
          "LuotDat": 320,
          "badge": "Best Seller",
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 5,
                  "TenKichThuoc": "1 Phần Thưởng Thức",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 6,
                  "TenKichThuoc": "Hộp Quà Tặng 2 Phần",
                  "GiaTangThem": 25000
              }
          ],
          "OptionGroups": []
      },
      {
          "MaSanPham": 83,
          "MaDanhMuc": 4,
          "TenSanPham": "Bánh Mousse Chanh Dây Nhiệt Đới",
          "MoTa": "Lớp mousse mịn màng chua ngọt thanh mát từ chanh dây tươi cân bằng hoàn hảo trên đế bánh bông lan xốp.",
          "GiaGoc": 38000,
          "HinhAnh": "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=500",
          "Rating": 4.8,
          "LuotDat": 240,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 5,
                  "TenKichThuoc": "1 Phần Thưởng Thức",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 6,
                  "TenKichThuoc": "Hộp Quà Tặng 2 Phần",
                  "GiaTangThem": 25000
              }
          ],
          "OptionGroups": []
      },
      {
          "MaSanPham": 84,
          "MaDanhMuc": 4,
          "TenSanPham": "Bánh Phô Mai Nướng Basque Cháy",
          "MoTa": "Bánh cheesecake nướng nhiệt độ cao tạo lớp vỏ xém thơm caramel huyền bí bên trong nhân kem phô mai chảy.",
          "GiaGoc": 45000,
          "HinhAnh": "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=500",
          "Rating": 4.9,
          "LuotDat": 310,
          "badge": "Hot Trend",
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 5,
                  "TenKichThuoc": "1 Phần Thưởng Thức",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 6,
                  "TenKichThuoc": "Hộp Quà Tặng 2 Phần",
                  "GiaTangThem": 25000
              }
          ],
          "OptionGroups": []
      },
      {
          "MaSanPham": 85,
          "MaDanhMuc": 4,
          "TenSanPham": "Donut Socola Hạnh Nhân Giòn",
          "MoTa": "Bánh vòng chiên mềm xốp nhúng ngập lớp sốt socola đen Bỉ đắng nhẹ và rắc hạt hạnh nhân lát nướng giòn.",
          "GiaGoc": 26000,
          "HinhAnh": "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=500",
          "Rating": 4.7,
          "LuotDat": 280,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 5,
                  "TenKichThuoc": "1 Phần Thưởng Thức",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 6,
                  "TenKichThuoc": "Hộp Quà Tặng 2 Phần",
                  "GiaTangThem": 25000
              }
          ],
          "OptionGroups": []
      },
      {
          "MaSanPham": 86,
          "MaDanhMuc": 4,
          "TenSanPham": "Panna Cotta Dâu Rừng Quả Mọng",
          "MoTa": "Món tráng miệng truyền thống từ kem sữa tươi nấu sánh mịn ăn kèm sốt dâu rừng và quả mọng chua ngọt.",
          "GiaGoc": 32000,
          "HinhAnh": "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500",
          "Rating": 4.8,
          "LuotDat": 260,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 5,
                  "TenKichThuoc": "1 Phần Thưởng Thức",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 6,
                  "TenKichThuoc": "Hộp Quà Tặng 2 Phần",
                  "GiaTangThem": 25000
              }
          ],
          "OptionGroups": []
      },
      {
          "MaSanPham": 87,
          "MaDanhMuc": 4,
          "TenSanPham": "Bánh Su Kem Phô Mai Vỏ Giòn Craquelin",
          "MoTa": "3 chiếc bánh su kem tròn xinh với lớp vỏ bánh giòn rụm bọc nhân kem sữa tươi phô mai thơm mát mát lạnh.",
          "GiaGoc": 30000,
          "HinhAnh": "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500",
          "Rating": 4.9,
          "LuotDat": 370,
          "badge": "Hot",
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 5,
                  "TenKichThuoc": "1 Phần Thưởng Thức",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 6,
                  "TenKichThuoc": "Hộp Quà Tặng 2 Phần",
                  "GiaTangThem": 25000
              }
          ],
          "OptionGroups": []
      },
      {
          "MaSanPham": 88,
          "MaDanhMuc": 4,
          "TenSanPham": "Bánh Cuộn Matcha Trà Xanh Đậu Đỏ",
          "MoTa": "Cốt bánh cuộn mềm ẩm từ matcha Nhật Bản cuộn lớp kem tươi béo nhẹ và nhân mứt đậu đỏ ngọt bùi ăn ý.",
          "GiaGoc": 38000,
          "HinhAnh": "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=500",
          "Rating": 4.7,
          "LuotDat": 210,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 5,
                  "TenKichThuoc": "1 Phần Thưởng Thức",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 6,
                  "TenKichThuoc": "Hộp Quà Tặng 2 Phần",
                  "GiaTangThem": 25000
              }
          ],
          "OptionGroups": []
      },
      {
          "MaSanPham": 89,
          "MaDanhMuc": 4,
          "TenSanPham": "Tart Trái Cây Mùa Hè Rực Rỡ",
          "MoTa": "Đế bánh tart bơ giòn tan chứa đầy kem trứng Custard béo ngậy xếp ngập kiwi, dâu tây và nho tươi mọng nước.",
          "GiaGoc": 40000,
          "HinhAnh": "https://images.unsplash.com/photo-1508737027454-e6454ef45afd?w=500",
          "Rating": 4.8,
          "LuotDat": 235,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 5,
                  "TenKichThuoc": "1 Phần Thưởng Thức",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 6,
                  "TenKichThuoc": "Hộp Quà Tặng 2 Phần",
                  "GiaTangThem": 25000
              }
          ],
          "OptionGroups": []
      },
      {
          "MaSanPham": 90,
          "MaDanhMuc": 4,
          "TenSanPham": "Bánh Crepe Ngàn Lớp Sầu Riêng Ri6",
          "MoTa": "Từng lớp bánh kếp mỏng như lụa xen kẽ lớp kem tươi và cơm sầu riêng Ri6 tươi nguyên chất thơm lừng nức tiếng.",
          "GiaGoc": 49000,
          "HinhAnh": "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=500",
          "Rating": 4.9,
          "LuotDat": 420,
          "badge": "Đặc Sản",
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 5,
                  "TenKichThuoc": "1 Phần Thưởng Thức",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 6,
                  "TenKichThuoc": "Hộp Quà Tặng 2 Phần",
                  "GiaTangThem": 25000
              }
          ],
          "OptionGroups": []
      },
      {
          "MaSanPham": 91,
          "MaDanhMuc": 4,
          "TenSanPham": "Bánh Mousse Socola Đen 70% Cacao",
          "MoTa": "Mousse socola đen nguyên chất đắng ngọt quyến rũ tan ngay trên đầu lưỡi dành riêng cho tín đồ socola.",
          "GiaGoc": 42000,
          "HinhAnh": "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500",
          "Rating": 4.8,
          "LuotDat": 250,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 5,
                  "TenKichThuoc": "1 Phần Thưởng Thức",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 6,
                  "TenKichThuoc": "Hộp Quà Tặng 2 Phần",
                  "GiaTangThem": 25000
              }
          ],
          "OptionGroups": []
      },
      {
          "MaSanPham": 92,
          "MaDanhMuc": 4,
          "TenSanPham": "Bánh Bông Lan Trứng Muối Chà Bông",
          "MoTa": "Cốt bánh chiffon xốp ẩm ngập sốt bơ trứng dầu béo ngậy phủ chà bông heo và 3 viên trứng muối bùi béo.",
          "GiaGoc": 45000,
          "HinhAnh": "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?w=500",
          "Rating": 4.9,
          "LuotDat": 380,
          "badge": "Best Seller",
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 5,
                  "TenKichThuoc": "1 Phần Thưởng Thức",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 6,
                  "TenKichThuoc": "Hộp Quà Tặng 2 Phần",
                  "GiaTangThem": 25000
              }
          ],
          "OptionGroups": []
      },
      {
          "MaSanPham": 93,
          "MaDanhMuc": 4,
          "TenSanPham": "Macaron Pháp Đủ Vị Hảo Hạng",
          "MoTa": "Hộp 4 chiếc macaron vỏ giòn tan nhân kem ganache dâu, matcha, vani và socola ngọt ngào quý phái.",
          "GiaGoc": 48000,
          "HinhAnh": "https://images.unsplash.com/photo-1569864358642-9d1684040f43?w=500",
          "Rating": 4.8,
          "LuotDat": 230,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 5,
                  "TenKichThuoc": "1 Phần Thưởng Thức",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 6,
                  "TenKichThuoc": "Hộp Quà Tặng 2 Phần",
                  "GiaTangThem": 25000
              }
          ],
          "OptionGroups": []
      },
      {
          "MaSanPham": 94,
          "MaDanhMuc": 4,
          "TenSanPham": "Bánh Red Velvet Trái Tim Tình Yêu",
          "MoTa": "Cốt bánh nhung đỏ thắm đượm hương cacao xen kẽ từng lớp kem phô mai Cream Cheese béo ngậy chua dịu.",
          "GiaGoc": 42000,
          "HinhAnh": "https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?w=500",
          "Rating": 4.8,
          "LuotDat": 270,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 5,
                  "TenKichThuoc": "1 Phần Thưởng Thức",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 6,
                  "TenKichThuoc": "Hộp Quà Tặng 2 Phần",
                  "GiaTangThem": 25000
              }
          ],
          "OptionGroups": []
      },
      {
          "MaSanPham": 95,
          "MaDanhMuc": 4,
          "TenSanPham": "Choux Éclair Socola Hạt Phỉ",
          "MoTa": "Bánh su dài kiểu Pháp giòn xốp chứa đầy kem hạt phỉ Nutella nhúng lớp phủ ganache socola bóng bẩy.",
          "GiaGoc": 34000,
          "HinhAnh": "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500",
          "Rating": 4.7,
          "LuotDat": 215,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 5,
                  "TenKichThuoc": "1 Phần Thưởng Thức",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 6,
                  "TenKichThuoc": "Hộp Quà Tặng 2 Phần",
                  "GiaTangThem": 25000
              }
          ],
          "OptionGroups": []
      },
      {
          "MaSanPham": 96,
          "MaDanhMuc": 4,
          "TenSanPham": "Pudding Trứng Sữa Nướng Caramel",
          "MoTa": "Bánh flan mềm tan trong miệng từ trứng gà ta và sữa tươi béo ngậy chan nước đường caramel đăng đắng.",
          "GiaGoc": 22000,
          "HinhAnh": "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500",
          "Rating": 4.8,
          "LuotDat": 340,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 5,
                  "TenKichThuoc": "1 Phần Thưởng Thức",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 6,
                  "TenKichThuoc": "Hộp Quà Tặng 2 Phần",
                  "GiaTangThem": 25000
              }
          ],
          "OptionGroups": []
      },
      {
          "MaSanPham": 97,
          "MaDanhMuc": 4,
          "TenSanPham": "Bánh Waffle Nướng Mật Ong Quả Mọng",
          "MoTa": "Bánh tổ ong Bỉ nướng giòn rụm bên ngoài mềm ấm bên trong rưới mật ong rừng và dâu tươi quả mọng.",
          "GiaGoc": 38000,
          "HinhAnh": "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=500",
          "Rating": 4.7,
          "LuotDat": 225,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 5,
                  "TenKichThuoc": "1 Phần Thưởng Thức",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 6,
                  "TenKichThuoc": "Hộp Quà Tặng 2 Phần",
                  "GiaTangThem": 25000
              }
          ],
          "OptionGroups": []
      },
      {
          "MaSanPham": 98,
          "MaDanhMuc": 4,
          "TenSanPham": "Bánh Mì Chuối Hạnh Nhân Nướng Nóng",
          "MoTa": "Chuối già nướng thơm ngọt tự nhiên trong cốt bánh bơ ẩm mịn phủ đầy hạt hạnh nhân nướng thơm phức.",
          "GiaGoc": 32000,
          "HinhAnh": "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=500",
          "Rating": 4.6,
          "LuotDat": 190,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 5,
                  "TenKichThuoc": "1 Phần Thưởng Thức",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 6,
                  "TenKichThuoc": "Hộp Quà Tặng 2 Phần",
                  "GiaTangThem": 25000
              }
          ],
          "OptionGroups": []
      },
      {
          "MaSanPham": 99,
          "MaDanhMuc": 4,
          "TenSanPham": "Bánh Tart Phô Mai Chảy Hokkaido",
          "MoTa": "Vỏ bánh tart bơ nướng 2 lần ôm trọn dòng dung nham phô mai sữa Hokkaido béo ngậy tan chảy ngập tràn.",
          "GiaGoc": 38000,
          "HinhAnh": "https://images.unsplash.com/photo-1508737027454-e6454ef45afd?w=500",
          "Rating": 4.9,
          "LuotDat": 360,
          "badge": "Cực Hot",
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 5,
                  "TenKichThuoc": "1 Phần Thưởng Thức",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 6,
                  "TenKichThuoc": "Hộp Quà Tặng 2 Phần",
                  "GiaTangThem": 25000
              }
          ],
          "OptionGroups": []
      },
      {
          "MaSanPham": 100,
          "MaDanhMuc": 4,
          "TenSanPham": "Bánh Cupcake Vani Kem Bơ Hoa Cúc",
          "MoTa": "Chiếc bánh nhỏ xinh xốp ẩm phủ lớp kem bơ vani Madagascar tạo hình đóa hoa cúc ngọt ngào tinh tế.",
          "GiaGoc": 28000,
          "HinhAnh": "https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?w=500",
          "Rating": 4.7,
          "LuotDat": 240,
          "ConHang": 1,
          "Sizes": [
              {
                  "MaKichThuoc": 5,
                  "TenKichThuoc": "1 Phần Thưởng Thức",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 6,
                  "TenKichThuoc": "Hộp Quà Tặng 2 Phần",
                  "GiaTangThem": 25000
              }
          ],
          "OptionGroups": []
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
