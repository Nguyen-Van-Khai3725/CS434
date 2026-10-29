const mockStore = require('../../common/mockData');
const { query, getIsConnected } = require('../../config/database');
const { ORDER_STATUS, PAYMENT_STATUS, DELIVERY_STATUS } = require('../../common/constants');

class OrderService {
  async layTatCaDonHang() {
    if (getIsConnected()) {
      const orders = await query(`
        SELECT d.*, u.HoVaTen, u.SoDienThoai, u.Email,
               CONCAT(a.DiaChiChiTiet, ', ', a.PhuongXa, ', ', a.QuanHuyen, ', ', a.TinhThanhPho) as DiaChiGiao,
               h.PhuongThucThanhToan, h.TrangThaiThanhToan,
               g.MaVanDon, g.TenTaiXe, g.TrangThaiGiaoHang
        FROM DonDatHang d
        JOIN NguoiDung u ON d.MaNguoiDung = u.MaNguoiDung
        JOIN DiaChiGiaoHang a ON d.MaDiaChi = a.MaDiaChi
        LEFT JOIN HoaDonThanhToan h ON d.MaDonHang = h.MaDonHang
        LEFT JOIN GiaoHang g ON d.MaDonHang = g.MaDonHang
        ORDER BY d.MaDonHang DESC
      `);
      return orders;
    }
    return mockStore.orders;
  }

  async layDonHangCuaToi(MaNguoiDung) {
    if (getIsConnected()) {
      const orders = await query(`
        SELECT d.*, 
               CONCAT(a.DiaChiChiTiet, ', ', a.PhuongXa, ', ', a.QuanHuyen, ', ', a.TinhThanhPho) as DiaChiGiao,
               h.PhuongThucThanhToan, h.TrangThaiThanhToan,
               g.MaVanDon, g.TenTaiXe, g.TrangThaiGiaoHang
        FROM DonDatHang d
        JOIN DiaChiGiaoHang a ON d.MaDiaChi = a.MaDiaChi
        LEFT JOIN HoaDonThanhToan h ON d.MaDonHang = h.MaDonHang
        LEFT JOIN GiaoHang g ON d.MaDonHang = g.MaDonHang
        WHERE d.MaNguoiDung = ?
        ORDER BY d.MaDonHang DESC
      `, [MaNguoiDung]);
      return orders;
    }
    return mockStore.orders.filter(o => o.MaNguoiDung === MaNguoiDung);
  }

  async layChiTietDonHang(MaDonHang) {
    if (getIsConnected()) {
      const orderRows = await query(`
        SELECT d.*, u.HoVaTen, u.SoDienThoai,
               CONCAT(a.DiaChiChiTiet, ', ', a.PhuongXa, ', ', a.QuanHuyen, ', ', a.TinhThanhPho) as DiaChiGiao,
               h.PhuongThucThanhToan, h.TrangThaiThanhToan,
               g.MaVanDon, g.TenTaiXe, g.TrangThaiGiaoHang
        FROM DonDatHang d
        JOIN NguoiDung u ON d.MaNguoiDung = u.MaNguoiDung
        JOIN DiaChiGiaoHang a ON d.MaDiaChi = a.MaDiaChi
        LEFT JOIN HoaDonThanhToan h ON d.MaDonHang = h.MaDonHang
        LEFT JOIN GiaoHang g ON d.MaDonHang = g.MaDonHang
        WHERE d.MaDonHang = ?
      `, [MaDonHang]);

      if (!orderRows || orderRows.length === 0) return null;
      const order = orderRows[0];

      const details = await query(`
        SELECT cd.*, s.TenSanPham, s.HinhAnh, k.TenKichThuoc
        FROM ChiTietDonHang cd
        JOIN SanPham s ON cd.MaSanPham = s.MaSanPham
        LEFT JOIN KichThuocSanPham k ON cd.MaKichThuoc = k.MaKichThuoc
        WHERE cd.MaDonHang = ?
      `, [MaDonHang]);

      order.ChiTiet = details || [];
      return order;
    }

    return mockStore.orders.find(o => o.MaDonHang === Number(MaDonHang)) || null;
  }

  async taoDonHang({ MaNguoiDung, MaDiaChi, PhuongThucThanhToan, GhiChuDonHang }) {
    // 1. Get cart items
    const userCartItems = mockStore.cartItems.filter(i => i.MaNguoiDung === MaNguoiDung);
    if (!userCartItems || userCartItems.length === 0) {
      throw new Error('Giỏ hàng đang trống! Vui lòng chọn món trước khi đặt');
    }

    const addr = mockStore.addresses.find(a => a.MaDiaChi === Number(MaDiaChi)) || mockStore.addresses[0];
    const tongTienMon = userCartItems.reduce((sum, item) => sum + (item.DonGia * item.SoLuong), 0);
    const phiGiaoHang = 15000;
    const tongThanhToan = tongTienMon + phiGiaoHang;
    const paymentStatus = PhuongThucThanhToan === 'ChuyenKhoan' ? PAYMENT_STATUS.PAID : PAYMENT_STATUS.UNPAID;
    const maVanDon = 'FNB_SHIP_' + Date.now().toString().slice(-6);

    let createdId = mockStore.orders.length + 1;

    // Ghi trực tiếp vào 4 bảng MySQL: DonDatHang, ChiTietDonHang, HoaDonThanhToan, GiaoHang
    if (getIsConnected()) {
      try {
        const orderRes = await query(
          `INSERT INTO DonDatHang (MaNguoiDung, MaDiaChi, TrangThaiDonHang, TongTienMon, PhiGiaoHang, TongThanhToan, GhiChuDonHang)
           VALUES (?, ?, ?, ?, ?, ?, ?)`,
          [MaNguoiDung || 3, MaDiaChi || 1, ORDER_STATUS.PENDING, tongTienMon, phiGiaoHang, tongThanhToan, GhiChuDonHang || '']
        );
        if (orderRes && orderRes.insertId) {
          createdId = orderRes.insertId;
        }

        for (const item of userCartItems) {
          await query(
            `INSERT INTO ChiTietDonHang (MaDonHang, MaSanPham, MaKichThuoc, SoLuong, DonGia, ThanhTien)
             VALUES (?, ?, ?, ?, ?, ?)`,
            [createdId, item.MaSanPham, item.MaKichThuoc || null, item.SoLuong, item.DonGia, item.DonGia * item.SoLuong]
          );
        }

        await query(
          `INSERT INTO HoaDonThanhToan (MaDonHang, PhuongThucThanhToan, SoTien, TrangThaiThanhToan)
           VALUES (?, ?, ?, ?)`,
          [createdId, PhuongThucThanhToan || 'TienMat', tongThanhToan, paymentStatus]
        );

        await query(
          `INSERT INTO GiaoHang (MaDonHang, MaVanDon, TenTaiXe, TrangThaiGiaoHang)
           VALUES (?, ?, ?, ?)`,
          [createdId, maVanDon, 'Đang điều phối', DELIVERY_STATUS.PREPARING]
        );
      } catch (err) {
        console.warn('MySQL Insert Order Note:', err.message);
      }
    }

    const newOrder = {
      MaDonHang: createdId,
      MaNguoiDung,
      HoVaTen: addr ? addr.TenNguoiNhan : 'Khách hàng',
      SoDienThoai: addr ? addr.SoDienThoaiNhan : '',
      DiaChiGiao: addr ? `${addr.DiaChiChiTiet}, ${addr.PhuongXa || ''}, ${addr.QuanHuyen || ''}, ${addr.TinhThanhPho || ''}` : 'Tại quán',
      TrangThaiDonHang: ORDER_STATUS.PENDING,
      TongTienMon: tongTienMon,
      PhiGiaoHang: phiGiaoHang,
      TongThanhToan: tongThanhToan,
      PhuongThucThanhToan: PhuongThucThanhToan || 'TienMat',
      TrangThaiThanhToan: paymentStatus,
      MaVanDon: maVanDon,
      TenTaiXe: 'Đang điều phối',
      GhiChuDonHang: GhiChuDonHang || '',
      NgayDat: new Date().toISOString(),
      ChiTiet: userCartItems.map(item => ({
        MaSanPham: item.MaSanPham,
        TenSanPham: item.TenSanPham,
        TenKichThuoc: item.TenKichThuoc,
        DonGia: item.DonGia,
        SoLuong: item.SoLuong,
        ThanhTien: item.DonGia * item.SoLuong
      }))
    };

    mockStore.orders.unshift(newOrder);

    // Empty user cart
    mockStore.cartItems = mockStore.cartItems.filter(i => i.MaNguoiDung !== MaNguoiDung);

    return newOrder;
  }

  async thayDoiTrangThai(MaDonHang, TrangThaiDonHang, MaNhanVienDuyet) {
    if (getIsConnected()) {
      try {
        await query('UPDATE DonDatHang SET TrangThaiDonHang = ? WHERE MaDonHang = ?', [TrangThaiDonHang, MaDonHang]);
        if (TrangThaiDonHang === ORDER_STATUS.COMPLETED) {
          await query('UPDATE HoaDonThanhToan SET TrangThaiThanhToan = ? WHERE MaDonHang = ?', [PAYMENT_STATUS.PAID, MaDonHang]);
          await query('UPDATE GiaoHang SET TrangThaiGiaoHang = ? WHERE MaDonHang = ?', [DELIVERY_STATUS.SUCCESS, MaDonHang]);
        }
      } catch (err) {
        console.warn('MySQL Update Order Status Note:', err.message);
      }
    }

    const order = mockStore.orders.find(o => o.MaDonHang === Number(MaDonHang));
    if (order) {
      order.TrangThaiDonHang = TrangThaiDonHang;
      if (MaNhanVienDuyet) order.MaNhanVienDuyet = MaNhanVienDuyet;

      if (TrangThaiDonHang === ORDER_STATUS.COMPLETED) {
        order.TrangThaiThanhToan = PAYMENT_STATUS.PAID;
        order.TrangThaiGiaoHang = DELIVERY_STATUS.SUCCESS;
      }
    }
    return order || { MaDonHang, TrangThaiDonHang };
  }

  async huyDonHang(MaDonHang, MaNguoiDung) {
    if (getIsConnected()) {
      try {
        await query('UPDATE DonDatHang SET TrangThaiDonHang = ? WHERE MaDonHang = ?', [ORDER_STATUS.CANCELLED, MaDonHang]);
      } catch (err) {
        console.warn('MySQL Cancel Order Note:', err.message);
      }
    }

    const order = mockStore.orders.find(o => o.MaDonHang === Number(MaDonHang));
    if (order) {
      if (order.MaNguoiDung !== MaNguoiDung) {
        throw new Error('Bạn không có quyền hủy đơn hàng này');
      }

      if (order.TrangThaiDonHang !== ORDER_STATUS.PENDING) {
        throw new Error('Không thể hủy đơn hàng đã được cửa hàng xác nhận/đang chế biến');
      }

      order.TrangThaiDonHang = ORDER_STATUS.CANCELLED;
    }
    return order || { MaDonHang, TrangThaiDonHang: ORDER_STATUS.CANCELLED };
  }
}

module.exports = new OrderService();

