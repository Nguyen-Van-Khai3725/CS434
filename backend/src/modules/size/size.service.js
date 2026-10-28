const mockStore = require('../../common/mockData');
const { query, getIsConnected } = require('../../config/database');

class SizeService {
  async layDanhSach(MaSanPham) {
    if (getIsConnected()) {
      let sql = 'SELECT * FROM KichThuocSanPham';
      const params = [];
      if (MaSanPham) {
        sql += ' WHERE MaSanPham = ?';
        params.push(MaSanPham);
      }
      return await query(sql, params);
    }
    if (MaSanPham) {
      return mockStore.sizes.filter(s => s.MaSanPham === Number(MaSanPham));
    }
    return mockStore.sizes;
  }

  async taoKichThuoc({ MaSanPham, TenKichThuoc, GiaTangThem }) {
    if (getIsConnected()) {
      const res = await query(
        'INSERT INTO KichThuocSanPham (MaSanPham, TenKichThuoc, GiaTangThem) VALUES (?, ?, ?)',
        [MaSanPham, TenKichThuoc, GiaTangThem || 0]
      );
      return { MaKichThuoc: res.insertId, MaSanPham, TenKichThuoc, GiaTangThem: GiaTangThem || 0 };
    }

    const newSize = {
      MaKichThuoc: mockStore.sizes.length + 1,
      MaSanPham: Number(MaSanPham),
      TenKichThuoc,
      GiaTangThem: Number(GiaTangThem) || 0
    };
    mockStore.sizes.push(newSize);
    return newSize;
  }

  async capNhat(MaKichThuoc, { TenKichThuoc, GiaTangThem }) {
    if (getIsConnected()) {
      await query(
        'UPDATE KichThuocSanPham SET TenKichThuoc = ?, GiaTangThem = ? WHERE MaKichThuoc = ?',
        [TenKichThuoc, GiaTangThem || 0, MaKichThuoc]
      );
      return { MaKichThuoc: Number(MaKichThuoc), TenKichThuoc, GiaTangThem };
    }

    const s = mockStore.sizes.find(item => item.MaKichThuoc === Number(MaKichThuoc));
    if (!s) throw new Error('Không tìm thấy kích thước');
    Object.assign(s, { TenKichThuoc, GiaTangThem: Number(GiaTangThem) || 0 });
    return s;
  }

  async xoa(MaKichThuoc) {
    if (getIsConnected()) {
      await query('DELETE FROM KichThuocSanPham WHERE MaKichThuoc = ?', [MaKichThuoc]);
      return true;
    }
    const idx = mockStore.sizes.findIndex(s => s.MaKichThuoc === Number(MaKichThuoc));
    if (idx !== -1) {
      mockStore.sizes.splice(idx, 1);
    }
    return true;
  }
}

module.exports = new SizeService();

