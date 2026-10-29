const mockStore = require('../../common/mockData');
const { query, getIsConnected } = require('../../config/database');

class AddressService {
  async layDanhSach(MaNguoiDung) {
    if (getIsConnected()) {
      return await query('SELECT * FROM DiaChiGiaoHang WHERE MaNguoiDung = ? ORDER BY LaDiaChiMacDinh DESC, MaDiaChi DESC', [MaNguoiDung]);
    }
    return mockStore.addresses.filter(a => a.MaNguoiDung === MaNguoiDung);
  }

  async layChiTiet(MaDiaChi, MaNguoiDung) {
    if (getIsConnected()) {
      const rows = await query('SELECT * FROM DiaChiGiaoHang WHERE MaDiaChi = ? AND MaNguoiDung = ?', [MaDiaChi, MaNguoiDung]);
      return rows && rows.length > 0 ? rows[0] : null;
    }
    return mockStore.addresses.find(a => a.MaDiaChi === Number(MaDiaChi) && a.MaNguoiDung === MaNguoiDung) || null;
  }

  async taoMoi({ MaNguoiDung, TenNguoiNhan, SoDienThoaiNhan, DiaChiChiTiet, PhuongXa, QuanHuyen, TinhThanhPho, LaDiaChiMacDinh }) {
    const isDefault = LaDiaChiMacDinh ? 1 : 0;
    if (getIsConnected()) {
      if (isDefault) {
        await query('UPDATE DiaChiGiaoHang SET LaDiaChiMacDinh = 0 WHERE MaNguoiDung = ?', [MaNguoiDung]);
      }
      const res = await query(
        `INSERT INTO DiaChiGiaoHang (MaNguoiDung, TenNguoiNhan, SoDienThoaiNhan, DiaChiChiTiet, PhuongXa, QuanHuyen, TinhThanhPho, LaDiaChiMacDinh) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [MaNguoiDung, TenNguoiNhan, SoDienThoaiNhan, DiaChiChiTiet, PhuongXa || '', QuanHuyen || '', TinhThanhPho || '', isDefault]
      );
      return { MaDiaChi: res.insertId, MaNguoiDung, TenNguoiNhan, SoDienThoaiNhan, DiaChiChiTiet, LaDiaChiMacDinh: isDefault };
    }

    if (isDefault) {
      mockStore.addresses.forEach(a => { if (a.MaNguoiDung === MaNguoiDung) a.LaDiaChiMacDinh = 0; });
    }
    const newAddress = {
      MaDiaChi: mockStore.addresses.length + 1,
      MaNguoiDung,
      TenNguoiNhan,
      SoDienThoaiNhan,
      DiaChiChiTiet,
      PhuongXa: PhuongXa || '',
      QuanHuyen: QuanHuyen || '',
      TinhThanhPho: TinhThanhPho || '',
      LaDiaChiMacDinh: isDefault
    };
    mockStore.addresses.push(newAddress);
    return newAddress;
  }

  async capNhat(MaDiaChi, MaNguoiDung, payload) {
    const { TenNguoiNhan, SoDienThoaiNhan, DiaChiChiTiet, PhuongXa, QuanHuyen, TinhThanhPho, LaDiaChiMacDinh } = payload;
    if (getIsConnected()) {
      if (LaDiaChiMacDinh) {
        await query('UPDATE DiaChiGiaoHang SET LaDiaChiMacDinh = 0 WHERE MaNguoiDung = ?', [MaNguoiDung]);
      }
      await query(
        `UPDATE DiaChiGiaoHang SET TenNguoiNhan = ?, SoDienThoaiNhan = ?, DiaChiChiTiet = ?, PhuongXa = ?, QuanHuyen = ?, TinhThanhPho = ?, LaDiaChiMacDinh = ?
         WHERE MaDiaChi = ? AND MaNguoiDung = ?`,
        [TenNguoiNhan, SoDienThoaiNhan, DiaChiChiTiet, PhuongXa || '', QuanHuyen || '', TinhThanhPho || '', LaDiaChiMacDinh ? 1 : 0, MaDiaChi, MaNguoiDung]
      );
      return { MaDiaChi: Number(MaDiaChi), ...payload };
    }

    const addr = mockStore.addresses.find(a => a.MaDiaChi === Number(MaDiaChi) && a.MaNguoiDung === MaNguoiDung);
    if (!addr) throw new Error('Không tìm thấy địa chỉ nhận hàng');

    if (LaDiaChiMacDinh) {
      mockStore.addresses.forEach(a => { if (a.MaNguoiDung === MaNguoiDung) a.LaDiaChiMacDinh = 0; });
    }
    Object.assign(addr, payload);
    return addr;
  }

  async xoa(MaDiaChi, MaNguoiDung) {
    if (getIsConnected()) {
      await query('DELETE FROM DiaChiGiaoHang WHERE MaDiaChi = ? AND MaNguoiDung = ?', [MaDiaChi, MaNguoiDung]);
      return true;
    }
    const idx = mockStore.addresses.findIndex(a => a.MaDiaChi === Number(MaDiaChi) && a.MaNguoiDung === MaNguoiDung);
    if (idx !== -1) {
      mockStore.addresses.splice(idx, 1);
    }
    return true;
  }
}

module.exports = new AddressService();

