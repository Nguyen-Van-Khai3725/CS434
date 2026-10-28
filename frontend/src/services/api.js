import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 4000
});

// Interceptor to inject JWT token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('fnb_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Global state / mock store for frontend standalone operation
export const initialMockState = {
  categories: [
    {
      MaDanhMuc: 1,
      TenDanhMuc: 'Trà Sữa & Trà Trái Cây',
      MoTa: 'Trà sữa đậm vị thơm ngon, thạch giòn béo ngậy và trà thanh mát',
      HinhAnh: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?w=500'
    },
    {
      MaDanhMuc: 2,
      TenDanhMuc: 'Cà Phê Truyền Thống & Hiện Đại',
      MoTa: 'Cà phê rang xay nguyên chất thơm lừng chuẩn vị Việt',
      HinhAnh: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500'
    },
    {
      MaDanhMuc: 3,
      TenDanhMuc: 'Thức Ăn Nhanh & Món Ăn Vặt',
      MoTa: 'Gà rán giòn rụm, khoai tây chiên lắc phô mai, bánh tráng bơ thơm nức',
      HinhAnh: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=500'
    },
    {
      MaDanhMuc: 4,
      TenDanhMuc: 'Bánh Ngọt & Tráng Miệng',
      MoTa: 'Bánh ngọt mềm mịn, pudding béo thơm hảo hạng kết hợp hoàn hảo',
      HinhAnh: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500'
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
      Rating: 4.9,
      LuotDat: 120,
      Sizes: [
        { MaKichThuoc: 1, TenKichThuoc: 'Size Vừa (M)', GiaTangThem: 0 },
        { MaKichThuoc: 2, TenKichThuoc: 'Size Lớn (L)', GiaTangThem: 8000 }
      ],
      OptionGroups: [
        {
          MaNhomTuyChon: 1,
          TenNhom: 'Lượng Đường',
          BatBuocChon: 1,
          Options: [
            { MaTuyChon: 1, TenTuyChon: '100% Đường chuẩn', GiaTangThem: 0 },
            { MaTuyChon: 2, TenTuyChon: '70% Đường vừa', GiaTangThem: 0 },
            { MaTuyChon: 3, TenTuyChon: '50% Ít ngọt', GiaTangThem: 0 }
          ]
        },
        {
          MaNhomTuyChon: 2,
          TenNhom: 'Lượng Đá',
          BatBuocChon: 1,
          Options: [
            { MaTuyChon: 4, TenTuyChon: '100% Đá mát lạnh', GiaTangThem: 0 },
            { MaTuyChon: 5, TenTuyChon: '50% Ít đá', GiaTangThem: 0 },
            { MaTuyChon: 6, TenTuyChon: 'Không đá', GiaTangThem: 0 }
          ]
        },
        {
          MaNhomTuyChon: 3,
          TenNhom: 'Topping Thêm',
          BatBuocChon: 0,
          Options: [
            { MaTuyChon: 7, TenTuyChon: 'Trân châu hoàng kim', GiaTangThem: 7000 },
            { MaTuyChon: 8, TenTuyChon: 'Pudding trứng béo ngậy', GiaTangThem: 9000 },
            { MaTuyChon: 9, TenTuyChon: 'Thạch dừa giòn', GiaTangThem: 6000 }
          ]
        }
      ]
    },
    {
      MaSanPham: 2,
      MaDanhMuc: 1,
      TenSanPham: 'Trà Đào Cam Sả Tươi Mát',
      MoTa: 'Trà đen ủ lạnh kết hợp đào miếng vàng giòn, cam tươi mọng nước và hương sả',
      GiaGoc: 39000,
      HinhAnh: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500',
      Rating: 4.8,
      LuotDat: 98,
      Sizes: [
        { MaKichThuoc: 3, TenKichThuoc: 'Size Vừa (M)', GiaTangThem: 0 },
        { MaKichThuoc: 4, TenKichThuoc: 'Size Lớn (L)', GiaTangThem: 8000 }
      ],
      OptionGroups: [
        {
          MaNhomTuyChon: 4,
          TenNhom: 'Lượng Đường & Đá',
          BatBuocChon: 1,
          Options: [
            { MaTuyChon: 10, TenTuyChon: 'Đá & Đường chuẩn', GiaTangThem: 0 },
            { MaTuyChon: 11, TenTuyChon: 'Ít ngọt & Ít đá', GiaTangThem: 0 }
          ]
        },
        {
          MaNhomTuyChon: 5,
          TenNhom: 'Topping Trái Cây',
          BatBuocChon: 0,
          Options: [
            { MaTuyChon: 12, TenTuyChon: 'Đào miếng giòn thêm (2 miếng)', GiaTangThem: 10000 },
            { MaTuyChon: 13, TenTuyChon: 'Hạt chia thanh nhiệt', GiaTangThem: 5000 }
          ]
        }
      ]
    },
    {
      MaSanPham: 3,
      MaDanhMuc: 2,
      TenSanPham: 'Cà Phê Muối Xứ Huế',
      MoTa: 'Cà phê phin truyền thống thơm lừng phủ lớp kem muối béo ngậy độc đáo',
      GiaGoc: 29000,
      HinhAnh: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500',
      Rating: 4.7,
      LuotDat: 150,
      Sizes: [
        { MaKichThuoc: 5, TenKichThuoc: 'Size Tiêu chuẩn', GiaTangThem: 0 }
      ],
      OptionGroups: []
    },
    {
      MaSanPham: 4,
      MaDanhMuc: 2,
      TenSanPham: 'Bạc Xỉu Sữa Tươi 3 Tầng',
      MoTa: 'Sự pha trộn tinh tế giữa sữa đặc ngọt ngào, sữa tươi thanh béo và cà phê thơm dịu',
      GiaGoc: 28000,
      HinhAnh: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500',
      Rating: 4.6,
      LuotDat: 85,
      Sizes: [
        { MaKichThuoc: 6, TenKichThuoc: 'Size Tiêu chuẩn', GiaTangThem: 0 }
      ],
      OptionGroups: []
    },
    {
      MaSanPham: 5,
      MaDanhMuc: 3,
      TenSanPham: 'Gà Rán Giòn Sốt Cay Hàn Quốc',
      MoTa: '2 miếng đùi gà tẩm bột giòn tan phủ sốt tương cay ngọt đậm đà chuẩn vị Seoul',
      GiaGoc: 49000,
      HinhAnh: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=500',
      Rating: 4.9,
      LuotDat: 210,
      Sizes: [
        { MaKichThuoc: 7, TenKichThuoc: 'Phần 2 miếng', GiaTangThem: 0 },
        { MaKichThuoc: 8, TenKichThuoc: 'Phần 4 miếng lớn', GiaTangThem: 45000 }
      ],
      OptionGroups: []
    },
    {
      MaSanPham: 6,
      MaDanhMuc: 3,
      TenSanPham: 'Khoai Tây Chiên Lắc Phô Mai',
      MoTa: 'Khoai tây cọng Bỉ chiên vàng giòn rụm phủ lớp bột phô mai béo thơm nức mũi',
      GiaGoc: 25000,
      HinhAnh: 'https://images.unsplash.com/photo-1576107232684-1279f3908594?w=500',
      Rating: 4.5,
      LuotDat: 76,
      Sizes: [],
      OptionGroups: []
    },
    {
      MaSanPham: 7,
      MaDanhMuc: 4,
      TenSanPham: 'Bánh Tiramisu Truyền Thống',
      MoTa: 'Từng lớp bánh Ladyfingers đẫm cà phê rượu rum xen lẫn kem phô mai Mascarpone',
      GiaGoc: 42000,
      HinhAnh: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500',
      Rating: 4.9,
      LuotDat: 64,
      Sizes: [],
      OptionGroups: []
    }
  ]
};

export default api;

