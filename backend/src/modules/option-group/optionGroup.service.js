const mockStore = require('../../common/mockData');
const { query, getIsConnected } = require('../../config/database');

class OptionGroupService {
  async layDanhSach(MaSanPham) {
    if (getIsConnected()) {
      let sql = 'SELECT * FROM NhomTuyChon';
      const params = [];
      if (MaSanPham) {
        sql += ' WHERE MaSanPham = ?';
        params.push(MaSanPham);
      }
      return await query(sql, params);
    }
    if (MaSanPham) {
      return mockStore.optionGroups.filter(g => g.MaSanPham === Number(MaSanPham));
    }
    return mockStore.optionGroups;
  }

  async taoNhom({ MaSanPham, TenNhom, BatBuocChon, SoLuongToiDa }) {
    if (getIsConnected()) {
      const res = await query(
        'INSERT INTO NhomTuyChon (MaSanPham, TenNhom, BatBuocChon, SoLuongToiDa) VALUES (?, ?, ?, ?)',
        [MaSanPham, TenNhom, BatBuocChon ? 1 : 0, SoLuongToiDa || 1]
      );
      return { MaNhomTuyChon: res.insertId, MaSanPham, TenNhom, BatBuocChon, SoLuongToiDa };
    }

    const newGroup = {
      MaNhomTuyChon: mockStore.optionGroups.length + 1,
      MaSanPham: Number(MaSanPham),
      TenNhom,
      BatBuocChon: BatBuocChon ? 1 : 0,
      SoLuongToiDa: SoLuongToiDa || 1
    };
    mockStore.optionGroups.push(newGroup);
    return newGroup;
  }

  async capNhat(MaNhomTuyChon, { TenNhom, BatBuocChon, SoLuongToiDa }) {
    if (getIsConnected()) {
      await query(
        'UPDATE NhomTuyChon SET TenNhom = ?, BatBuocChon = ?, SoLuongToiDa = ? WHERE MaNhomTuyChon = ?',
        [TenNhom, BatBuocChon ? 1 : 0, SoLuongToiDa, MaNhomTuyChon]
      );
      return { MaNhomTuyChon: Number(MaNhomTuyChon), TenNhom, BatBuocChon, SoLuongToiDa };
    }

    const group = mockStore.optionGroups.find(g => g.MaNhomTuyChon === Number(MaNhomTuyChon));
    if (!group) throw new Error('Không tìm thấy nhóm tùy chọn');
    Object.assign(group, { TenNhom, BatBuocChon: BatBuocChon ? 1 : 0, SoLuongToiDa });
    return group;
  }

  async xoa(MaNhomTuyChon) {
    if (getIsConnected()) {
      await query('DELETE FROM NhomTuyChon WHERE MaNhomTuyChon = ?', [MaNhomTuyChon]);
      return true;
    }
    const idx = mockStore.optionGroups.findIndex(g => g.MaNhomTuyChon === Number(MaNhomTuyChon));
    if (idx !== -1) {
      mockStore.optionGroups.splice(idx, 1);
    }
    return true;
  }
}

module.exports = new OptionGroupService();

