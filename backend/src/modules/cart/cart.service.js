const mockStore = require('../../common/mockData');
const { query, getIsConnected } = require('../../config/database');

class CartService {
  async layChiTietGioHang(MaNguoiDung) {
    if (getIsConnected()) {
      // Find or create cart
      let carts = await query('SELECT MaGioHang FROM GioHang WHERE MaNguoiDung = ?', [MaNguoiDung]);
      let cartId;
      if (!carts || carts.length === 0) {
        const newCart = await query('INSERT INTO GioHang (MaNguoiDung) VALUES (?)', [MaNguoiDung]);
        cartId = newCart.insertId;
      } else {
        cartId = carts[0].MaGioHang;
      }

      const items = await query(
        `SELECT c.MaChiTietGioHang, c.MaSanPham, s.TenSanPham, s.GiaGoc, s.HinhAnh,
                c.MaKichThuoc, k.TenKichThuoc, COALESCE(k.GiaTangThem, 0) as GiaKichThuoc,
                c.SoLuong, c.GhiChu
         FROM ChiTietGioHang c
         JOIN SanPham s ON c.MaSanPham = s.MaSanPham
         LEFT JOIN KichThuocSanPham k ON c.MaKichThuoc = k.MaKichThuoc
         WHERE c.MaGioHang = ?
         ORDER BY c.MaChiTietGioHang DESC`,
        [cartId]
      );

      for (const item of items) {
        const toppings = await query(
          `SELECT t.MaTuyChon, t.TenTuyChon, t.GiaTangThem
           FROM ChiTietGioHangTuyChon ct
           JOIN TuyChonChiTiet t ON ct.MaTuyChon = t.MaTuyChon
           WHERE ct.MaChiTietGioHang = ?`,
          [item.MaChiTietGioHang]
        );
        item.TuyChon = toppings || [];
        const toppingSum = item.TuyChon.reduce((sum, t) => sum + Number(t.GiaTangThem || 0), 0);
        item.DonGia = Number(item.GiaGoc) + Number(item.GiaKichThuoc) + toppingSum;
        item.ThanhTien = item.DonGia * item.SoLuong;
      }

      const tongTien = items.reduce((sum, it) => sum + it.ThanhTien, 0);
      return { MaGioHang: cartId, items, tongTien };
    }

    // In-memory fallback
    const items = mockStore.cartItems.filter(i => i.MaNguoiDung === MaNguoiDung);
    const tongTien = items.reduce((sum, it) => sum + (it.DonGia * it.SoLuong), 0);
    return { MaGioHang: 1, items, tongTien };
  }

  async themVaoGioHang({ MaNguoiDung, MaSanPham, MaKichThuoc, SoLuong, DanhSachTuyChon, GhiChu }) {
    const qty = Number(SoLuong) || 1;

    if (getIsConnected()) {
      // Find or create cart
      let carts = await query('SELECT MaGioHang FROM GioHang WHERE MaNguoiDung = ?', [MaNguoiDung]);
      let cartId;
      if (!carts || carts.length === 0) {
        const newCart = await query('INSERT INTO GioHang (MaNguoiDung) VALUES (?)', [MaNguoiDung]);
        cartId = newCart.insertId;
      } else {
        cartId = carts[0].MaGioHang;
      }

      const insRes = await query(
        `INSERT INTO ChiTietGioHang (MaGioHang, MaSanPham, MaKichThuoc, SoLuong, GhiChu)
         VALUES (?, ?, ?, ?, ?)`,
        [cartId, Number(MaSanPham), MaKichThuoc ? Number(MaKichThuoc) : null, qty, GhiChu || '']
      );

      const cartDetailId = insRes.insertId;

      if (Array.isArray(DanhSachTuyChon) && DanhSachTuyChon.length > 0) {
        for (const optId of DanhSachTuyChon) {
          const mId = typeof optId === 'object' ? optId.MaTuyChon : optId;
          if (mId) {
            await query(
              `INSERT IGNORE INTO ChiTietGioHangTuyChon (MaChiTietGioHang, MaTuyChon) VALUES (?, ?)`,
              [cartDetailId, Number(mId)]
            );
          }
        }
      }

      return await this.layChiTietGioHang(MaNguoiDung);
    }

    // Fallback mockStore
    const prod = mockStore.products.find(p => p.MaSanPham === Number(MaSanPham));
    if (!prod) throw new Error('Không tìm thấy sản phẩm');

    const size = mockStore.sizes.find(s => s.MaKichThuoc === Number(MaKichThuoc));
    const sizePrice = size ? Number(size.GiaTangThem) : 0;
    const sizeName = size ? size.TenKichThuoc : 'Tiêu chuẩn';

    const selectedOptions = (DanhSachTuyChon || []).map(id => {
      const opt = mockStore.options.find(o => o.MaTuyChon === Number(id));
      return opt ? { MaTuyChon: opt.MaTuyChon, TenTuyChon: opt.TenTuyChon, GiaTangThem: Number(opt.GiaTangThem) } : null;
    }).filter(Boolean);

    const toppingSum = selectedOptions.reduce((acc, curr) => acc + curr.GiaTangThem, 0);
    const unitPrice = Number(prod.GiaGoc) + sizePrice + toppingSum;

    const newItem = {
      MaChiTietGioHang: Date.now(),
      MaNguoiDung,
      MaSanPham: Number(MaSanPham),
      TenSanPham: prod.TenSanPham,
      MaKichThuoc: MaKichThuoc ? Number(MaKichThuoc) : null,
      TenKichThuoc: sizeName,
      GiaKichThuoc: sizePrice,
      DonGia: unitPrice,
      SoLuong: qty,
      GhiChu: GhiChu || '',
      HinhAnh: prod.HinhAnh,
      TuyChon: selectedOptions
    };

    mockStore.cartItems.push(newItem);
    return newItem;
  }

  async capNhatSoLuong(MaChiTietGioHang, MaNguoiDung, SoLuong) {
    if (getIsConnected()) {
      if (Number(SoLuong) <= 0) {
        await query('DELETE FROM ChiTietGioHangTuyChon WHERE MaChiTietGioHang = ?', [MaChiTietGioHang]);
        await query('DELETE FROM ChiTietGioHang WHERE MaChiTietGioHang = ?', [MaChiTietGioHang]);
        return { deleted: true };
      }
      await query('UPDATE ChiTietGioHang SET SoLuong = ? WHERE MaChiTietGioHang = ?', [Number(SoLuong), MaChiTietGioHang]);
      return await this.layChiTietGioHang(MaNguoiDung);
    }

    const item = mockStore.cartItems.find(i => i.MaChiTietGioHang === Number(MaChiTietGioHang) && i.MaNguoiDung === MaNguoiDung);
    if (!item) throw new Error('Mục giỏ hàng không tồn tại');

    if (SoLuong <= 0) {
      const idx = mockStore.cartItems.indexOf(item);
      mockStore.cartItems.splice(idx, 1);
      return { deleted: true };
    }

    item.SoLuong = Number(SoLuong);
    return item;
  }

  async xoaMonKhoiGio(MaChiTietGioHang, MaNguoiDung) {
    if (getIsConnected()) {
      await query('DELETE FROM ChiTietGioHangTuyChon WHERE MaChiTietGioHang = ?', [MaChiTietGioHang]);
      await query('DELETE FROM ChiTietGioHang WHERE MaChiTietGioHang = ?', [MaChiTietGioHang]);
      return true;
    }

    const idx = mockStore.cartItems.findIndex(i => i.MaChiTietGioHang === Number(MaChiTietGioHang) && i.MaNguoiDung === MaNguoiDung);
    if (idx !== -1) {
      mockStore.cartItems.splice(idx, 1);
    }
    return true;
  }

  async xoaSachGio(MaNguoiDung) {
    if (getIsConnected()) {
      const carts = await query('SELECT MaGioHang FROM GioHang WHERE MaNguoiDung = ?', [MaNguoiDung]);
      if (carts && carts.length > 0) {
        const cartId = carts[0].MaGioHang;
        await query(`
          DELETE ct FROM ChiTietGioHangTuyChon ct
          JOIN ChiTietGioHang c ON ct.MaChiTietGioHang = c.MaChiTietGioHang
          WHERE c.MaGioHang = ?
        `, [cartId]);
        await query('DELETE FROM ChiTietGioHang WHERE MaGioHang = ?', [cartId]);
      }
      return true;
    }

    mockStore.cartItems = mockStore.cartItems.filter(i => i.MaNguoiDung !== MaNguoiDung);
    return true;
  }
}

module.exports = new CartService();
