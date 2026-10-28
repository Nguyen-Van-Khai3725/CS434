const mockStore = require('../../common/mockData');
const { query, getIsConnected } = require('../../config/database');

class CategoryService {
  async layDanhSach() {
    if (getIsConnected()) {
      return await query('SELECT * FROM DanhMucSanPham WHERE TrangThaiHienThi = 1 ORDER BY MaDanhMuc ASC');
    }
    return mockStore.categories;
  }

  async layChiTiet(MaDanhMuc) {
    if (getIsConnected()) {
      const rows = await query('SELECT * FROM DanhMucSanPham WHERE MaDanhMuc = ?', [MaDanhMuc]);
      return rows && rows.length > 0 ? rows[0] : null;
    }
    return mockStore.categories.find(c => c.MaDanhMuc === Number(MaDanhMuc)) || null;
  }

  async taoMoi({ TenDanhMuc, MoTa, HinhAnh }) {
    if (getIsConnected()) {
      const res = await query(
        'INSERT INTO DanhMucSanPham (TenDanhMuc, MoTa, HinhAnh, TrangThaiHienThi) VALUES (?, ?, ?, 1)',
        [TenDanhMuc, MoTa || '', HinhAnh || '']
      );
      return { MaDanhMuc: res.insertId, TenDanhMuc, MoTa, HinhAnh, TrangThaiHienThi: 1 };
    }

    const newCat = {
      MaDanhMuc: mockStore.categories.length + 1,
      TenDanhMuc,
      MoTa: MoTa || '',
      HinhAnh: HinhAnh || '',
      TrangThaiHienThi: 1
    };
    mockStore.categories.push(newCat);
    return newCat;
  }

  async capNhat(MaDanhMuc, { TenDanhMuc, MoTa, HinhAnh, TrangThaiHienThi }) {
    if (getIsConnected()) {
      await query(
        'UPDATE DanhMucSanPham SET TenDanhMuc = ?, MoTa = ?, HinhAnh = ?, TrangThaiHienThi = ? WHERE MaDanhMuc = ?',
        [TenDanhMuc, MoTa, HinhAnh, TrangThaiHienThi ?? 1, MaDanhMuc]
      );
      return { MaDanhMuc: Number(MaDanhMuc), TenDanhMuc, MoTa, HinhAnh, TrangThaiHienThi };
    }

    const cat = mockStore.categories.find(c => c.MaDanhMuc === Number(MaDanhMuc));
    if (!cat) throw new Error('Không tìm thấy danh mục');
    Object.assign(cat, { TenDanhMuc, MoTa, HinhAnh, TrangThaiHienThi: TrangThaiHienThi ?? 1 });
    return cat;
  }

  async xoa(MaDanhMuc) {
    if (getIsConnected()) {
      await query('DELETE FROM DanhMucSanPham WHERE MaDanhMuc = ?', [MaDanhMuc]);
      return true;
    }
    const idx = mockStore.categories.findIndex(c => c.MaDanhMuc === Number(MaDanhMuc));
    if (idx !== -1) {
      mockStore.categories.splice(idx, 1);
    }
    return true;
  }
}

module.exports = new CategoryService();

