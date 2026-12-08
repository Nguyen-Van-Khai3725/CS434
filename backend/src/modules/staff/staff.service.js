const mockStore = require('../../common/mockData');
const { query, getIsConnected } = require('../../config/database');

class StaffService {
  async layDanhSachNhanVien() {
    if (getIsConnected()) {
      return await query(`
        SELECT nv.*, u.HoVaTen, u.Email, u.SoDienThoai
        FROM NhanVien nv
        JOIN NguoiDung u ON nv.MaNguoiDung = u.MaNguoiDung
      `);
    }
    return mockStore.staffs;
  }

  async layLichChamCong(MaNhanVien) {
    if (getIsConnected()) {
      let sql = 'SELECT * FROM ChamCong';
      const params = [];
      if (MaNhanVien) {
        sql += ' WHERE MaNhanVien = ?';
        params.push(MaNhanVien);
      }
      sql += ' ORDER BY NgayLamViec DESC';
      return await query(sql, params);
    }
    if (MaNhanVien) {
      return mockStore.timesheets.filter(t => t.MaNhanVien === Number(MaNhanVien));
    }
    return mockStore.timesheets;
  }

  async chamCong({ MaNhanVien, NgayLamViec, GioVao, GioRa, SoCong, TinhTrang, GhiChu }) {
    if (getIsConnected()) {
      const res = await query(
        `INSERT INTO ChamCong (MaNhanVien, NgayLamViec, GioVao, GioRa, SoCong, TinhTrang, GhiChu)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [MaNhanVien, NgayLamViec, GioVao, GioRa, SoCong || 1.0, TinhTrang || 'DungGio', GhiChu || '']
      );
      return { MaChamCong: res.insertId, MaNhanVien, NgayLamViec, SoCong: SoCong || 1.0 };
    }

    const newRecord = {
      MaChamCong: mockStore.timesheets.length + 1,
      MaNhanVien: Number(MaNhanVien),
      NgayLamViec,
      GioVao: GioVao || '08:00',
      GioRa: GioRa || '17:00',
      SoCong: Number(SoCong) || 1.0,
      TinhTrang: TinhTrang || 'DungGio',
      GhiChu: GhiChu || ''
    };
    mockStore.timesheets.unshift(newRecord);
    return newRecord;
  }

  async layBangLuong(MaNhanVien) {
    if (getIsConnected()) {
      let sql = 'SELECT * FROM BangLuong';
      const params = [];
      if (MaNhanVien) {
        sql += ' WHERE MaNhanVien = ?';
        params.push(MaNhanVien);
      }
      sql += ' ORDER BY Nam DESC, Thang DESC';
      return await query(sql, params);
    }
    if (MaNhanVien) {
      return mockStore.payrolls.filter(p => p.MaNhanVien === Number(MaNhanVien));
    }
    return mockStore.payrolls;
  }

  async tinhBangLuong({ MaNhanVien, Thang, Nam }) {
    const staff = mockStore.staffs.find(s => s.MaNhanVien === Number(MaNhanVien));
    const luongCoBan = staff ? staff.LuongCoBan : 6500000;
    const tongSoCong = 26;
    const tongLuong = luongCoBan;

    let createdId = mockStore.payrolls.length + 1;
    if (getIsConnected()) {
      try {
        const res = await query(
          `INSERT INTO BangLuong (MaNhanVien, Thang, Nam, TongSoCong, TongLuong, TrangThaiChiTra)
           VALUES (?, ?, ?, ?, ?, 'DaChiTra')`,
          [MaNhanVien, Thang, Nam, tongSoCong, tongLuong]
        );
        if (res && res.insertId) createdId = res.insertId;
      } catch (err) {
        console.warn('MySQL Insert Payroll Note:', err.message);
      }
    }

    const payroll = {
      MaBangLuong: createdId,
      MaNhanVien: Number(MaNhanVien),
      Thang: Number(Thang),
      Nam: Number(Nam),
      TongSoCong: tongSoCong,
      TongLuong: tongLuong,
      TrangThaiChiTra: 'DaChiTra'
    };
    mockStore.payrolls.push(payroll);
    return payroll;
  }

  async traoQuyen({ MaNhanVien, MaVaiTro }) {
    if (getIsConnected()) {
      await query(
        `UPDATE NguoiDung u 
         JOIN NhanVien nv ON u.MaNguoiDung = nv.MaNguoiDung 
         SET u.MaVaiTro = ? 
         WHERE nv.MaNhanVien = ?`,
        [MaVaiTro, MaNhanVien]
      );
    }
    const staff = mockStore.staffs.find(s => s.MaNhanVien === Number(MaNhanVien));
    if (staff) staff.MaVaiTro = Number(MaVaiTro);
    return { MaNhanVien: Number(MaNhanVien), MaVaiTro: Number(MaVaiTro) };
  }

  async thietLapLuong({ MaNhanVien, LuongCoBan, ChucVu }) {
    if (getIsConnected()) {
      await query(
        'UPDATE NhanVien SET LuongCoBan = ?, ChucVu = COALESCE(?, ChucVu) WHERE MaNhanVien = ?',
        [LuongCoBan, ChucVu || null, MaNhanVien]
      );
    }
    const staff = mockStore.staffs.find(s => s.MaNhanVien === Number(MaNhanVien));
    if (staff) {
      staff.LuongCoBan = Number(LuongCoBan);
      if (ChucVu) staff.ChucVu = ChucVu;
    }
    return { MaNhanVien: Number(MaNhanVien), LuongCoBan: Number(LuongCoBan), ChucVu };
  }
}

module.exports = new StaffService();

