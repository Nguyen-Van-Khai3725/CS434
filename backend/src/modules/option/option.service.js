const mockStore = require('../../common/mockData');
const { query, getIsConnected } = require('../../config/database');

class OptionService {
  async layDanhSach(MaNhomTuyChon) {
    if (getIsConnected()) {
      let sql = 'SELECT * FROM TuyChonChiTiet';
      const params = [];
      if (MaNhomTuyChon) {
        sql += ' WHERE MaNhomTuyChon = ?';
        params.push(MaNhomTuyChon);
      }
      return await query(sql, params);
    }
    if (MaNhomTuyChon) {
      return mockStore.options.filter(o => o.MaNhomTuyChon === Number(MaNhomTuyChon));
    }
    return mockStore.options;
  }

  async taoTuyChon({ MaNhomTuyChon, TenTuyChon, GiaTangThem }) {
    if (getIsConnected()) {
      const res = await query(
        'INSERT INTO TuyChonChiTiet (MaNhomTuyChon, TenTuyChon, GiaTangThem) VALUES (?, ?, ?)',
        [MaNhomTuyChon, TenTuyChon, GiaTangThem || 0]
      );
      return { MaTuyChon: res.insertId, MaNhomTuyChon, TenTuyChon, GiaTangThem: GiaTangThem || 0 };
    }

    const newOpt = {
      MaTuyChon: mockStore.options.length + 1,
      MaNhomTuyChon: Number(MaNhomTuyChon),
      TenTuyChon,
      GiaTangThem: Number(GiaTangThem) || 0
    };
    mockStore.options.push(newOpt);
    return newOpt;
  }

  async capNhat(MaTuyChon, { TenTuyChon, GiaTangThem }) {
    if (getIsConnected()) {
      await query(
        'UPDATE TuyChonChiTiet SET TenTuyChon = ?, GiaTangThem = ? WHERE MaTuyChon = ?',
        [TenTuyChon, GiaTangThem || 0, MaTuyChon]
      );
      return { MaTuyChon: Number(MaTuyChon), TenTuyChon, GiaTangThem };
    }

    const opt = mockStore.options.find(o => o.MaTuyChon === Number(MaTuyChon));
    if (!opt) throw new Error('Không tìm thấy tùy chọn chi tiết');
    Object.assign(opt, { TenTuyChon, GiaTangThem: Number(GiaTangThem) || 0 });
    return opt;
  }

  async xoa(MaTuyChon) {
    if (getIsConnected()) {
      await query('DELETE FROM TuyChonChiTiet WHERE MaTuyChon = ?', [MaTuyChon]);
      return true;
    }
    const idx = mockStore.options.findIndex(o => o.MaTuyChon === Number(MaTuyChon));
    if (idx !== -1) {
      mockStore.options.splice(idx, 1);
    }
    return true;
  }
}

module.exports = new OptionService();

