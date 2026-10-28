const mockStore = require('../../common/mockData');
const { query, getIsConnected } = require('../../config/database');

class DashboardService {
  async dieuKhienChung() {
    if (getIsConnected()) {
      const revenueRows = await query(`
        SELECT 
          COALESCE(SUM(TongThanhToan), 0) as TongDoanhThu,
          COUNT(MaDonHang) as TongDonHang,
          SUM(CASE WHEN TrangThaiDonHang = 'HoanThanh' THEN 1 ELSE 0 END) as DonHoanThanh,
          SUM(CASE WHEN TrangThaiDonHang = 'ChoXuLy' THEN 1 ELSE 0 END) as DonChoXuLy
        FROM DonDatHang
      `);

      const topProducts = await query(`
        SELECT s.MaSanPham, s.TenSanPham, s.GiaGoc, s.HinhAnh, SUM(cd.SoLuong) as LuotDat
        FROM ChiTietDonHang cd
        JOIN SanPham s ON cd.MaSanPham = s.MaSanPham
        GROUP BY s.MaSanPham, s.TenSanPham, s.GiaGoc, s.HinhAnh
        ORDER BY LuotDat DESC
        LIMIT 5
      `);

      const recentOrders = await query(`
        SELECT d.MaDonHang, u.HoVaTen, d.TongThanhToan, d.TrangThaiDonHang, d.NgayDat
        FROM DonDatHang d
        JOIN NguoiDung u ON d.MaNguoiDung = u.MaNguoiDung
        ORDER BY d.MaDonHang DESC
        LIMIT 5
      `);

      return {
        stats: revenueRows[0] || { TongDoanhThu: 0, TongDonHang: 0, DonHoanThanh: 0, DonChoXuLy: 0 },
        topProducts: topProducts || [],
        recentOrders: recentOrders || []
      };
    }

    // In-memory fallback
    const tongDoanhThu = mockStore.orders.reduce((sum, o) => sum + (o.TongThanhToan || 0), 0);
    const tongDonHang = mockStore.orders.length;
    const donHoanThanh = mockStore.orders.filter(o => o.TrangThaiDonHang === 'HoanThanh').length;
    const donChoXuLy = mockStore.orders.filter(o => o.TrangThaiDonHang === 'ChoXuLy').length;

    const topProducts = mockStore.products.slice(0, 5).map(p => ({
      MaSanPham: p.MaSanPham,
      TenSanPham: p.TenSanPham,
      GiaGoc: p.GiaGoc,
      HinhAnh: p.HinhAnh,
      LuotDat: p.LuotDat
    }));

    return {
      stats: {
        TongDoanhThu: tongDoanhThu,
        TongDonHang: tongDonHang,
        DonHoanThanh: donHoanThanh,
        DonChoXuLy: donChoXuLy
      },
      topProducts,
      recentOrders: mockStore.orders.slice(0, 5)
    };
  }
}

module.exports = new DashboardService();

