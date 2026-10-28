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
          "MaSanPham": 1,
          "MaDanhMuc": 1,
          "TenSanPham": "Trà Sữa Trân Châu Hoàng Gia",
          "MoTa": "Trà đen Ceylon thượng hạng ủ đậm hòa sữa tươi thanh trùng, trân châu đen dẻo quánh nấu đường mía thơm lừng.",
          "GiaGoc": 35000,
          "HinhAnh": "https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?w=500",
          "ConHang": 1,
          "Rating": 4.9,
          "LuotDat": 320,
          "badge": "Signature",
          "LyDoGoiY": "Món bán chạy số 1 được đông đảo thực khách yêu thích",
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
          "ConHang": 1,
          "Rating": 4.8,
          "LuotDat": 280,
          "badge": "Best Seller",
          "LyDoGoiY": "Dựa trên sở thích trà hoa quả thanh mát của bạn",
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
          "ConHang": 1,
          "Rating": 4.9,
          "LuotDat": 195,
          "badge": "Hot Trend",
          "LyDoGoiY": "Hương vị trà xanh thơm béo hợp dùng buổi chiều",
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
          "MoTa": "Lá trà Oolong được sao nướng nhiệt cao tạo hậu vị khói caramel đặc trưng, thơm đậm đà kéo dài nơi cuống họng.",
          "GiaGoc": 38000,
          "HinhAnh": "https://images.unsplash.com/photo-1558857563-b37fe878b4d2?w=500",
          "ConHang": 1,
          "Rating": 4.8,
          "LuotDat": 240,
          "badge": "Đậm Vị Trà",
          "LyDoGoiY": "Dành cho tín đồ mê trà sữa vị đậm không quá ngọt",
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
          "ConHang": 1,
          "Rating": 4.7,
          "LuotDat": 175,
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
          "ConHang": 1,
          "Rating": 4.8,
          "LuotDat": 160,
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
          "ConHang": 1,
          "Rating": 4.9,
          "LuotDat": 215,
          "badge": "Khuyên Dùng",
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
          "MoTa": "Vị chua ngọt thanh mát của quất tươi kết hợp xí muội đậm đà và mật ong rừng nguyên chất làm ấm cổ họng.",
          "GiaGoc": 32000,
          "HinhAnh": "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=500",
          "ConHang": 1,
          "Rating": 4.6,
          "LuotDat": 130,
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
          "ConHang": 1,
          "Rating": 4.7,
          "LuotDat": 185,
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
          "ConHang": 1,
          "Rating": 4.8,
          "LuotDat": 190,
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
          "ConHang": 1,
          "Rating": 4.6,
          "LuotDat": 98,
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
          "HinhAnh": "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=500",
          "ConHang": 1,
          "Rating": 4.9,
          "LuotDat": 250,
          "badge": "Hot Trend",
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
          "HinhAnh": "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=500",
          "ConHang": 1,
          "Rating": 4.7,
          "LuotDat": 110,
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
          "ConHang": 1,
          "Rating": 4.8,
          "LuotDat": 145,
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
          "HinhAnh": "https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?w=500",
          "ConHang": 1,
          "Rating": 4.9,
          "LuotDat": 310,
          "badge": "Top 1 Đặt Món",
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
          "MaDanhMuc": 2,
          "TenSanPham": "Cà Phê Muối Xứ Huế",
          "MoTa": "Cà phê phin truyền thống thơm lừng đậm đà phủ lớp kem muối sánh mịn béo mặn độc đáo trứ danh cố đô.",
          "GiaGoc": 29000,
          "HinhAnh": "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500",
          "ConHang": 1,
          "Rating": 4.9,
          "LuotDat": 340,
          "badge": "Signature",
          "LyDoGoiY": "Món cà phê bán chạy nhất quán được hàng ngàn khách khen ngợi",
          "Sizes": [
              {
                  "MaKichThuoc": 3,
                  "TenKichThuoc": "Size Tiêu chuẩn",
                  "GiaTangThem": 0
              }
          ],
          "OptionGroups": []
      },
      {
          "MaSanPham": 17,
          "MaDanhMuc": 2,
          "TenSanPham": "Bạc Xỉu Sữa Tươi 3 Tầng",
          "MoTa": "Sự pha trộn tinh tế 3 tầng sữa đặc béo ngào ngạt, sữa tươi béo thanh và một chút cà phê phin thơm lừng.",
          "GiaGoc": 28000,
          "HinhAnh": "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500",
          "ConHang": 1,
          "Rating": 4.8,
          "LuotDat": 270,
          "Sizes": [
              {
                  "MaKichThuoc": 4,
                  "TenKichThuoc": "Size Tiêu chuẩn",
                  "GiaTangThem": 0
              }
          ],
          "OptionGroups": []
      },
      {
          "MaSanPham": 18,
          "MaDanhMuc": 2,
          "TenSanPham": "Cà Phê Cốt Dừa Hải Phòng",
          "MoTa": "Cốt dừa béo bùi được xay tuyết mịn như kem bông hòa cùng cà phê đen đậm vị thơm ngát nức lòng.",
          "GiaGoc": 35000,
          "HinhAnh": "https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=500",
          "ConHang": 1,
          "Rating": 4.9,
          "LuotDat": 210,
          "badge": "Thơm Béo",
          "Sizes": [
              {
                  "MaKichThuoc": 5,
                  "TenKichThuoc": "Size Tiêu chuẩn",
                  "GiaTangThem": 0
              }
          ],
          "OptionGroups": []
      },
      {
          "MaSanPham": 19,
          "MaDanhMuc": 2,
          "TenSanPham": "Cà Phê Trứng Hà Nội",
          "MoTa": "Lòng đỏ trứng gà tươi đánh bông kem mịn mượt như nhung phủ trên ly cà phê phin nóng hổi thơm nồng nàn.",
          "GiaGoc": 39000,
          "HinhAnh": "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=500",
          "ConHang": 1,
          "Rating": 4.8,
          "LuotDat": 180,
          "badge": "Đặc Sản",
          "Sizes": [
              {
                  "MaKichThuoc": 6,
                  "TenKichThuoc": "Size Tiêu chuẩn",
                  "GiaTangThem": 0
              }
          ],
          "OptionGroups": []
      },
      {
          "MaSanPham": 20,
          "MaDanhMuc": 2,
          "TenSanPham": "Cà Phê Phin Đen Đá Đậm Gu",
          "MoTa": "Hạt cà phê Robusta Buôn Ma Thuột rang mộc nguyên chất, nhỏ từng giọt phin đậm đặc, đắng thanh hậu ngọt sâu.",
          "GiaGoc": 22000,
          "HinhAnh": "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=500",
          "ConHang": 1,
          "Rating": 4.7,
          "LuotDat": 260,
          "Sizes": [
              {
                  "MaKichThuoc": 7,
                  "TenKichThuoc": "Size Tiêu chuẩn",
                  "GiaTangThem": 0
              }
          ],
          "OptionGroups": []
      },
      {
          "MaSanPham": 21,
          "MaDanhMuc": 2,
          "TenSanPham": "Cà Phê Sữa Đá Sài Gòn",
          "MoTa": "Biểu tượng đường phố Việt Nam: Cà phê phin đậm đà hòa quyện dòng sữa đặc thơm béo và đá viên mát rượi.",
          "GiaGoc": 25000,
          "HinhAnh": "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500",
          "ConHang": 1,
          "Rating": 4.8,
          "LuotDat": 310,
          "badge": "Truyền Thống",
          "Sizes": [
              {
                  "MaKichThuoc": 8,
                  "TenKichThuoc": "Size Tiêu chuẩn",
                  "GiaTangThem": 0
              }
          ],
          "OptionGroups": []
      },
      {
          "MaSanPham": 22,
          "MaDanhMuc": 2,
          "TenSanPham": "Cold Brew Cam Vàng Mật Ong",
          "MoTa": "Cà phê Arabica Cầu Đất ủ lạnh 16 tiếng không chua gắt, kết hợp cam vàng thơm ngát và mật ong nhẹ nhàng.",
          "GiaGoc": 42000,
          "HinhAnh": "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=500",
          "ConHang": 1,
          "Rating": 4.9,
          "LuotDat": 190,
          "badge": "Hiện Đại",
          "Sizes": [
              {
                  "MaKichThuoc": 9,
                  "TenKichThuoc": "Size Tiêu chuẩn",
                  "GiaTangThem": 0
              }
          ],
          "OptionGroups": []
      },
      {
          "MaSanPham": 23,
          "MaDanhMuc": 2,
          "TenSanPham": "Caramel Macchiato Nóng / Đá",
          "MoTa": "Espresso nguyên chất chiết xuất áp suất cao rót trên lớp sữa tươi đánh bọt bông tuyết và sốt caramel thơm lừng.",
          "GiaGoc": 45000,
          "HinhAnh": "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500",
          "ConHang": 1,
          "Rating": 4.8,
          "LuotDat": 165,
          "Sizes": [
              {
                  "MaKichThuoc": 10,
                  "TenKichThuoc": "Size Tiêu chuẩn",
                  "GiaTangThem": 0
              }
          ],
          "OptionGroups": []
      },
      {
          "MaSanPham": 24,
          "MaDanhMuc": 2,
          "TenSanPham": "Americano Đá Tươi Mát",
          "MoTa": "Hai shot Espresso đậm vị pha loãng nước lọc và đá lạnh, ít calo, giúp tỉnh táo tập trung học tập và làm việc.",
          "GiaGoc": 28000,
          "HinhAnh": "https://images.unsplash.com/photo-1534778101976-62847782c213?w=500",
          "ConHang": 1,
          "Rating": 4.6,
          "LuotDat": 180,
          "Sizes": [
              {
                  "MaKichThuoc": 11,
                  "TenKichThuoc": "Size Tiêu chuẩn",
                  "GiaTangThem": 0
              }
          ],
          "OptionGroups": []
      },
      {
          "MaSanPham": 25,
          "MaDanhMuc": 2,
          "TenSanPham": "Cappuccino Bọt Sữa Tạo Hình",
          "MoTa": "Cân bằng hoàn hảo giữa Espresso, sữa nóng và lớp bọt sữa dày mịn được thợ pha chế vẽ hình nghệ thuật tinh tế.",
          "GiaGoc": 40000,
          "HinhAnh": "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500",
          "ConHang": 1,
          "Rating": 4.8,
          "LuotDat": 140,
          "Sizes": [
              {
                  "MaKichThuoc": 12,
                  "TenKichThuoc": "Size Tiêu chuẩn",
                  "GiaTangThem": 0
              }
          ],
          "OptionGroups": []
      },
      {
          "MaSanPham": 26,
          "MaDanhMuc": 2,
          "TenSanPham": "Mocha Socola Đậm Đà",
          "MoTa": "Sự kết hợp ngọt ngào giữa cà phê Espresso và sốt sô-cô-la đen đậm vị, phủ thêm một lớp kem tươi bông xốp.",
          "GiaGoc": 45000,
          "HinhAnh": "https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?w=500",
          "ConHang": 1,
          "Rating": 4.7,
          "LuotDat": 115,
          "Sizes": [
              {
                  "MaKichThuoc": 13,
                  "TenKichThuoc": "Size Tiêu chuẩn",
                  "GiaTangThem": 0
              }
          ],
          "OptionGroups": []
      },
      {
          "MaSanPham": 27,
          "MaDanhMuc": 2,
          "TenSanPham": "Affogato Kem Vani Rót Cà Phê",
          "MoTa": "Một viên kem Vani Madagascar ngọt béo lạnh buốt được tưới ngập shot cà phê Espresso nóng hổi nguyên chất.",
          "GiaGoc": 38000,
          "HinhAnh": "https://images.unsplash.com/photo-1497636577773-f1231844b336?w=500",
          "ConHang": 1,
          "Rating": 4.9,
          "LuotDat": 90,
          "Sizes": [
              {
                  "MaKichThuoc": 14,
                  "TenKichThuoc": "Size Tiêu chuẩn",
                  "GiaTangThem": 0
              }
          ],
          "OptionGroups": []
      },
      {
          "MaSanPham": 28,
          "MaDanhMuc": 3,
          "TenSanPham": "Gà Rán Giòn Sốt Cay Hàn Quốc",
          "MoTa": "Đùi gà tẩm bột chiên vàng giòn rụm bên ngoài mọng nước bên trong, ngập sốt tương cay ngọt chuẩn vị Seoul.",
          "GiaGoc": 49000,
          "HinhAnh": "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=500",
          "ConHang": 1,
          "Rating": 4.9,
          "LuotDat": 350,
          "badge": "Best Seller",
          "LyDoGoiY": "Món ăn vặt kết hợp hoàn hảo cùng trà sữa và nước ngọt",
          "Sizes": [
              {
                  "MaKichThuoc": 15,
                  "TenKichThuoc": "Phần 2 miếng",
                  "GiaTangThem": 0
              },
              {
                  "MaKichThuoc": 16,
                  "TenKichThuoc": "Phần 4 miếng lớn",
                  "GiaTangThem": 45000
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
          "MaSanPham": 29,
          "MaDanhMuc": 3,
          "TenSanPham": "Khoai Tây Chiên Lắc Phô Mai",
          "MoTa": "Khoai tây cọng Bỉ chiên vàng rụm phủ lớp bột phô mai cam béo ngậy thơm nức mũi, giòn ngon khó cưỡng.",
          "GiaGoc": 25000,
          "HinhAnh": "https://images.unsplash.com/photo-1576107232684-1279f3908594?w=500",
          "ConHang": 1,
          "Rating": 4.7,
          "LuotDat": 290,
          "Sizes": [],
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
          "MaSanPham": 30,
          "MaDanhMuc": 3,
          "TenSanPham": "Tokbokki Phô Mai Kéo Sợi",
          "MoTa": "Bánh gạo dẻo dai nấu trong sốt ớt Gochujang cay nồng cùng chả cá Hàn Quốc và lớp phô mai Mozzarella béo ngập.",
          "GiaGoc": 42000,
          "HinhAnh": "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500",
          "ConHang": 1,
          "Rating": 4.8,
          "LuotDat": 230,
          "badge": "Hot Trend",
          "Sizes": [],
          "OptionGroups": []
      },
      {
          "MaSanPham": 31,
          "MaDanhMuc": 3,
          "TenSanPham": "Mực Vòng Chiên Giòn Tẩm Muối Tiêu",
          "MoTa": "Khoanh mực tươi dày thịt tẩm bột chiên vàng giòn rụm chấm kèm sốt tương ớt mayonnaise đậm đà.",
          "GiaGoc": 45000,
          "HinhAnh": "https://images.unsplash.com/photo-1585238342024-78d387f4a707?w=500",
          "ConHang": 1,
          "Rating": 4.8,
          "LuotDat": 160,
          "Sizes": [],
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
          "MaSanPham": 32,
          "MaDanhMuc": 3,
          "TenSanPham": "Xúc Xích Lốc Xoáy Phô Mai",
          "MoTa": "Khoai tây cắt hình lốc xoáy bọc quanh cây xúc xích phô mai Đức giòn dai chiên vàng ruộm thơm lừng.",
          "GiaGoc": 28000,
          "HinhAnh": "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=500",
          "ConHang": 1,
          "Rating": 4.6,
          "LuotDat": 170,
          "Sizes": [],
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
          "MaSanPham": 33,
          "MaDanhMuc": 3,
          "TenSanPham": "Gà Xiên Nướng Teriyaki Mè Trắng",
          "MoTa": "Ức gà phi lê ướp sốt Teriyaki Nhật Bản nướng vàng ươm thơm lừng rắc vừng mè thơm bùi ngào ngạt.",
          "GiaGoc": 32000,
          "HinhAnh": "https://images.unsplash.com/photo-1562967914-608f82629710?w=500",
          "ConHang": 1,
          "Rating": 4.7,
          "LuotDat": 140,
          "Sizes": [],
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
          "MaSanPham": 34,
          "MaDanhMuc": 3,
          "TenSanPham": "Khoai Lang Kén Vừng Thơm",
          "MoTa": "Khoai lang vàng ngọt bùi hòa nước cốt dừa và mè đen nắn tròn chiên vàng vỏ giòn ruột dẻo thơm ngậy.",
          "GiaGoc": 25000,
          "HinhAnh": "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?w=500",
          "ConHang": 1,
          "Rating": 4.8,
          "LuotDat": 195,
          "badge": "Món Ruột",
          "Sizes": [],
          "OptionGroups": []
      },
      {
          "MaSanPham": 35,
          "MaDanhMuc": 3,
          "TenSanPham": "Cá Viên Chiên Nước Mắm Tỏi Ớt",
          "MoTa": "Cá viên cá thác lác dai giòn đảo xém cạnh ngập trong sốt nước mắm tỏi ớt đường keo kẹo thơm nức mũi.",
          "GiaGoc": 35000,
          "HinhAnh": "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=500",
          "ConHang": 1,
          "Rating": 4.9,
          "LuotDat": 280,
          "badge": "Đậm Vị",
          "Sizes": [],
          "OptionGroups": []
      },
      {
          "MaSanPham": 36,
          "MaDanhMuc": 3,
          "TenSanPham": "Bánh Tráng Cuộn Bơ Trứng Cút",
          "MoTa": "Bánh tráng dẻo Tây Ninh cuộn tép khô, hành phi giòn, trứng cút béo ngậy rưới ngập sốt bơ trứng vàng ươm.",
          "GiaGoc": 25000,
          "HinhAnh": "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=500",
          "ConHang": 1,
          "Rating": 4.8,
          "LuotDat": 240,
          "Sizes": [],
          "OptionGroups": []
      },
      {
          "MaSanPham": 37,
          "MaDanhMuc": 3,
          "TenSanPham": "Sủi Cảo Chiên Giòn Nhân Thịt Nấm",
          "MoTa": "Vỏ sủi cảo chiên vàng rụm giòn tan bọc lớp nhân thịt băm, mộc nhĩ và tôm tươi thơm ngát vị dầu mè.",
          "GiaGoc": 35000,
          "HinhAnh": "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=500",
          "ConHang": 1,
          "Rating": 4.7,
          "LuotDat": 135,
          "Sizes": [],
          "OptionGroups": []
      },
      {
          "MaSanPham": 38,
          "MaDanhMuc": 3,
          "TenSanPham": "Cánh Gà Sốt Bơ Tỏi Mật Ong",
          "MoTa": "3 miếng cánh gà chiên giòn áo đều lớp sốt bơ Pháp và tỏi phi vàng thơm quyện vị mật ong đậm đà bắt vị.",
          "GiaGoc": 48000,
          "HinhAnh": "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=500",
          "ConHang": 1,
          "Rating": 4.9,
          "LuotDat": 220,
          "badge": "Hảo Hạng",
          "Sizes": [],
          "OptionGroups": []
      },
      {
          "MaSanPham": 39,
          "MaDanhMuc": 3,
          "TenSanPham": "Mini Burger Bò Phô Mai Nướng",
          "MoTa": "Cặp bánh mì kẹp thịt bò Úc xay nướng than hoa, rau xà lách giòn và lát phô mai Cheddar tan chảy.",
          "GiaGoc": 45000,
          "HinhAnh": "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500",
          "ConHang": 1,
          "Rating": 4.8,
          "LuotDat": 175,
          "Sizes": [],
          "OptionGroups": []
      },
      {
          "MaSanPham": 40,
          "MaDanhMuc": 3,
          "TenSanPham": "Bắp Xào Tép Bơ Hành Phi",
          "MoTa": "Bắp ngọt vàng ươm xào thơm nức với bơ béo, tép đỏ mặn ngọt và hành lá thơm nồng ấm lòng ngày se lạnh.",
          "GiaGoc": 25000,
          "HinhAnh": "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=500",
          "ConHang": 1,
          "Rating": 4.7,
          "LuotDat": 190,
          "Sizes": [],
          "OptionGroups": []
      },
      {
          "MaSanPham": 41,
          "MaDanhMuc": 4,
          "TenSanPham": "Bánh Tiramisu Cà Phê Ý",
          "MoTa": "Từng lớp bánh Ladyfingers đẫm cà phê rượu rum xen lẫn kem phô mai Mascarpone béo ngậy rắc bột cacao cao cấp.",
          "GiaGoc": 42000,
          "HinhAnh": "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500",
          "ConHang": 1,
          "Rating": 4.9,
          "LuotDat": 230,
          "badge": "Signature",
          "LyDoGoiY": "Món tráng miệng cổ điển hoàn hảo khi thưởng thức cùng cà phê",
          "Sizes": [],
          "OptionGroups": []
      },
      {
          "MaSanPham": 42,
          "MaDanhMuc": 4,
          "TenSanPham": "Croissant Phô Mai Trứng Muối",
          "MoTa": "Bánh sừng bò ngàn lớp nướng vàng ruộm thơm mùi bơ Pháp bọc nhân sốt kim sa trứng muối tan chảy béo ngậy.",
          "GiaGoc": 38000,
          "HinhAnh": "https://images.unsplash.com/photo-1587314168485-3236d6710814?w=500",
          "ConHang": 1,
          "Rating": 4.9,
          "LuotDat": 210,
          "badge": "Best Seller",
          "Sizes": [],
          "OptionGroups": []
      },
      {
          "MaSanPham": 43,
          "MaDanhMuc": 4,
          "TenSanPham": "Bánh Mousse Chanh Dây Nhiệt Đới",
          "MoTa": "Lớp kem mousse sữa chua chanh dây chua chua ngọt thanh mát lạnh kết hợp lớp bánh bông lan mềm mịn tan ngay trên đầu lưỡi.",
          "GiaGoc": 38000,
          "HinhAnh": "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=500",
          "ConHang": 1,
          "Rating": 4.8,
          "LuotDat": 155,
          "Sizes": [],
          "OptionGroups": []
      },
      {
          "MaSanPham": 44,
          "MaDanhMuc": 4,
          "TenSanPham": "Bánh Phô Mai Nướng Basque Cháy",
          "MoTa": "Chiếc bánh Cheesecake kiểu Tây Ban Nha với lớp vỏ cháy caramel thơm lừng và phần nhân phô mai kem mềm mịn béo ngậy.",
          "GiaGoc": 45000,
          "HinhAnh": "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=500",
          "ConHang": 1,
          "Rating": 4.9,
          "LuotDat": 190,
          "badge": "Khuyên Thử",
          "Sizes": [],
          "OptionGroups": []
      },
      {
          "MaSanPham": 45,
          "MaDanhMuc": 4,
          "TenSanPham": "Donut Socola Hạnh Nhân Giòn",
          "MoTa": "Bánh donut chiên phồng xốp phủ lớp socola đen hảo hạng và rắc vụn hạnh nhân rang giòn thơm bùi.",
          "GiaGoc": 26000,
          "HinhAnh": "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500",
          "ConHang": 1,
          "Rating": 4.7,
          "LuotDat": 160,
          "Sizes": [],
          "OptionGroups": []
      },
      {
          "MaSanPham": 46,
          "MaDanhMuc": 4,
          "TenSanPham": "Panna Cotta Dâu Rừng Quả Mọng",
          "MoTa": "Tráng miệng kiểu Ý từ kem tươi sữa ngọt dịu núng nính, phủ lớp mứt dâu tây và quả việt quất tươi chua ngọt thanh tao.",
          "GiaGoc": 32000,
          "HinhAnh": "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500",
          "ConHang": 1,
          "Rating": 4.8,
          "LuotDat": 145,
          "Sizes": [],
          "OptionGroups": []
      },
      {
          "MaSanPham": 47,
          "MaDanhMuc": 4,
          "TenSanPham": "Bánh Su Kem Phô Mai Vỏ Giòn Craquelin",
          "MoTa": "3 chiếc bánh su kem tròn xinh với lớp vỏ bánh giòn rụm bọc nhân kem sữa tươi phô mai thơm mát mát lạnh.",
          "GiaGoc": 30000,
          "HinhAnh": "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500",
          "ConHang": 1,
          "Rating": 4.9,
          "LuotDat": 250,
          "badge": "Hot",
          "Sizes": [],
          "OptionGroups": []
      },
      {
          "MaSanPham": 48,
          "MaDanhMuc": 4,
          "TenSanPham": "Bánh Cuộn Matcha Trà Xanh Đậu Đỏ",
          "MoTa": "Cốt bánh cuộn mềm ẩm từ matcha Nhật Bản cuộn lớp kem tươi béo nhẹ và nhân mứt đậu đỏ ngọt bùi ăn ý.",
          "GiaGoc": 38000,
          "HinhAnh": "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=500",
          "ConHang": 1,
          "Rating": 4.7,
          "LuotDat": 120,
          "Sizes": [],
          "OptionGroups": []
      },
      {
          "MaSanPham": 49,
          "MaDanhMuc": 4,
          "TenSanPham": "Tart Trái Cây Mùa Hè Rực Rỡ",
          "MoTa": "Đế bánh tart bơ giòn tan chứa đầy kem trứng Custard béo ngậy xếp ngập kiwi, dâu tây và nho tươi mọng nước.",
          "GiaGoc": 40000,
          "HinhAnh": "https://images.unsplash.com/photo-1508737027454-e6454ef45afd?w=500",
          "ConHang": 1,
          "Rating": 4.8,
          "LuotDat": 135,
          "Sizes": [],
          "OptionGroups": []
      },
      {
          "MaSanPham": 50,
          "MaDanhMuc": 4,
          "TenSanPham": "Bánh Crepe Ngàn Lớp Sầu Riêng Ri6",
          "MoTa": "Từng lớp bánh kếp mỏng như lụa xen kẽ lớp kem tươi và cơm sầu riêng Ri6 tươi nguyên chất thơm lừng nức tiếng.",
          "GiaGoc": 49000,
          "HinhAnh": "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=500",
          "ConHang": 1,
          "Rating": 4.9,
          "LuotDat": 275,
          "badge": "Đặc Sản",
          "Sizes": [],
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
