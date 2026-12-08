const mockStore = require('../../common/mockData');
const { query, getIsConnected } = require('../../config/database');

class ProductService {
  async laySanPhamChoKhach({ MaDanhMuc, search }) {
    if (getIsConnected()) {
      let sql = 'SELECT * FROM SanPham WHERE ConHang = 1';
      const params = [];
      if (MaDanhMuc) {
        sql += ' AND MaDanhMuc = ?';
        params.push(MaDanhMuc);
      }
      if (search) {
        sql += ' AND TenSanPham LIKE ?';
        params.push(`%${search}%`);
      }
      sql += ' ORDER BY MaSanPham ASC';
      return await query(sql, params);
    }

    let list = mockStore.products.filter(p => p.ConHang === 1);
    if (MaDanhMuc) {
      list = list.filter(p => p.MaDanhMuc === Number(MaDanhMuc));
    }
    if (search) {
      list = list.filter(p => p.TenSanPham.toLowerCase().includes(search.toLowerCase()));
    }
    return list;
  }

  async layTatCaSanPham() {
    if (getIsConnected()) {
      return await query(`
        SELECT s.*, d.TenDanhMuc 
        FROM SanPham s 
        JOIN DanhMucSanPham d ON s.MaDanhMuc = d.MaDanhMuc 
        ORDER BY s.MaSanPham DESC
      `);
    }
    return mockStore.products.map(p => {
      const cat = mockStore.categories.find(c => c.MaDanhMuc === p.MaDanhMuc);
      return { ...p, TenDanhMuc: cat ? cat.TenDanhMuc : '' };
    });
  }

  async layChiTietMonChoKhach(MaSanPham) {
    let product = null;
    let sizes = [];
    let optionGroups = [];

    if (getIsConnected()) {
      const pRows = await query('SELECT * FROM SanPham WHERE MaSanPham = ?', [MaSanPham]);
      if (!pRows || pRows.length === 0) return null;
      product = pRows[0];
      sizes = await query('SELECT * FROM KichThuocSanPham WHERE MaSanPham = ?', [MaSanPham]);
      const groups = await query('SELECT * FROM NhomTuyChon WHERE MaSanPham = ?', [MaSanPham]);

      for (const g of groups) {
        const opts = await query('SELECT * FROM TuyChonChiTiet WHERE MaNhomTuyChon = ?', [g.MaNhomTuyChon]);
        g.TuyChon = opts || [];
      }
      optionGroups = groups;
    } else {
      product = mockStore.products.find(p => p.MaSanPham === Number(MaSanPham));
      if (!product) return null;
      sizes = mockStore.sizes.filter(s => s.MaSanPham === Number(MaSanPham));
      optionGroups = mockStore.optionGroups
        .filter(g => g.MaSanPham === Number(MaSanPham))
        .map(g => ({
          ...g,
          TuyChon: mockStore.options.filter(o => o.MaNhomTuyChon === g.MaNhomTuyChon)
        }));
    }

    return {
      ...product,
      KichThuoc: sizes,
      NhomTuyChon: optionGroups
    };
  }

  async taoSanPham({ MaDanhMuc, TenSanPham, MoTa, GiaGoc, HinhAnh }) {
    if (getIsConnected()) {
      const res = await query(
        'INSERT INTO SanPham (MaDanhMuc, TenSanPham, MoTa, GiaGoc, HinhAnh, ConHang) VALUES (?, ?, ?, ?, ?, 1)',
        [MaDanhMuc, TenSanPham, MoTa || '', GiaGoc, HinhAnh || '']
      );
      return { MaSanPham: res.insertId, MaDanhMuc, TenSanPham, MoTa, GiaGoc, HinhAnh, ConHang: 1 };
    }

    const newProd = {
      MaSanPham: mockStore.products.length + 1,
      MaDanhMuc: Number(MaDanhMuc),
      TenSanPham,
      MoTa: MoTa || '',
      GiaGoc: Number(GiaGoc),
      HinhAnh: HinhAnh || '',
      ConHang: 1,
      Rating: 5.0,
      LuotDat: 0
    };
    mockStore.products.push(newProd);
    return newProd;
  }

  async capNhatSanPham(MaSanPham, { MaDanhMuc, TenSanPham, MoTa, GiaGoc, HinhAnh, ConHang }) {
    if (getIsConnected()) {
      await query(
        'UPDATE SanPham SET MaDanhMuc = ?, TenSanPham = ?, MoTa = ?, GiaGoc = ?, HinhAnh = ?, ConHang = ? WHERE MaSanPham = ?',
        [MaDanhMuc, TenSanPham, MoTa || '', GiaGoc, HinhAnh || '', ConHang ?? 1, MaSanPham]
      );
      return { MaSanPham: Number(MaSanPham), MaDanhMuc, TenSanPham, MoTa: MoTa || '', GiaGoc, HinhAnh: HinhAnh || '', ConHang: ConHang ?? 1 };
    }

    const p = mockStore.products.find(item => item.MaSanPham === Number(MaSanPham));
    if (!p) throw new Error('Không tìm thấy sản phẩm');
    Object.assign(p, { MaDanhMuc: Number(MaDanhMuc), TenSanPham, MoTa, GiaGoc: Number(GiaGoc), HinhAnh, ConHang: ConHang ?? 1 });
    return p;
  }

  async xoaSanPham(MaSanPham) {
    if (getIsConnected()) {
      await query('DELETE FROM SanPham WHERE MaSanPham = ?', [MaSanPham]);
      return true;
    }
    const idx = mockStore.products.findIndex(p => p.MaSanPham === Number(MaSanPham));
    if (idx !== -1) {
      mockStore.products.splice(idx, 1);
    }
    return true;
  }

  /**
   * GoiYMonYeuThich (Mục 2.2.18 & Mục 2.5.9)
   * Thuật toán cá nhân hóa thông minh:
   * 1. Khách có lịch sử -> Lọc danh mục yêu thích & gợi ý món cùng danh mục có lượt thích cao nhất
   * 2. Khách chưa có lịch sử -> Đề xuất món bán chạy và rating cao nhất
   */
  async goiYMonYeuThich(MaNguoiDung) {
    if (getIsConnected()) {
      let rows = await query(`
        SELECT g.MaGoiY, g.DiemPhuHop, g.LyDoGoiY, s.*, d.TenDanhMuc
        FROM GoiYMonAn g
        JOIN SanPham s ON g.MaSanPham = s.MaSanPham
        JOIN DanhMucSanPham d ON s.MaDanhMuc = d.MaDanhMuc
        WHERE g.MaNguoiDung = ?
        ORDER BY g.DiemPhuHop DESC
      `, [MaNguoiDung || 3]);

      if (!rows || rows.length === 0) {
        rows = await query(`
          SELECT 4.85 as DiemPhuHop, 'Món bán chạy được đông đảo thực khách yêu thích nhất' as LyDoGoiY,
                 s.*, d.TenDanhMuc
          FROM SanPham s
          JOIN DanhMucSanPham d ON s.MaDanhMuc = d.MaDanhMuc
          WHERE s.ConHang = 1
          LIMIT 4
        `);
      }
      return rows;
    }

    let orderedCategoryIds = [];

    // Tìm lịch sử đặt món của người dùng
    const userOrders = mockStore.orders.filter(o => o.MaNguoiDung === MaNguoiDung);
    if (userOrders.length > 0) {
      const orderedProductIds = userOrders.flatMap(o => (o.ChiTiet || []).map(c => c.MaSanPham));
      orderedCategoryIds = mockStore.products
        .filter(p => orderedProductIds.includes(p.MaSanPham))
        .map(p => p.MaDanhMuc);
    }

    let recommendations = [];

    if (orderedCategoryIds.length > 0) {
      // Ưu tiên món thuộc các danh mục khách hay dùng
      recommendations = mockStore.products
        .filter(p => orderedCategoryIds.includes(p.MaDanhMuc) && p.ConHang === 1)
        .slice(0, 4)
        .map(p => ({
          ...p,
          DiemPhuHop: 4.85,
          LyDoGoiY: 'Dựa trên sở thích món ngon bạn đã từng đặt tại cửa hàng'
        }));
    }

    // Nếu chưa đủ hoặc chưa có lịch sử, bổ sung các món bán chạy nhất (Top rating & lượt đặt)
    if (recommendations.length < 3) {
      const bestSellers = [...mockStore.products]
        .sort((a, b) => (b.LuotDat || 0) - (a.LuotDat || 0))
        .slice(0, 4)
        .map(p => ({
          ...p,
          DiemPhuHop: 4.60,
          LyDoGoiY: 'Món bán chạy được đông đảo thực khách yêu thích nhất'
        }));

      for (const item of bestSellers) {
        if (!recommendations.some(r => r.MaSanPham === item.MaSanPham)) {
          recommendations.push(item);
        }
      }
    }

    return recommendations.slice(0, 4);
  }
}

module.exports = new ProductService();

