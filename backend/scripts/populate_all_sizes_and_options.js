const mysql = require('mysql2/promise');
require('dotenv').config({ path: __dirname + '/../.env' });

async function run() {
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST || '127.0.0.1',
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'food_drink_fnb'
  });

  console.log('--- 1. CẬP NHẬT ẢNH SẢN PHẨM CHUẨN XÁC ---');
  // Sửa các ảnh bị lệch món, đặc biệt món 13 (Trà sữa socola bạc hà không được để ảnh tô phở)
  const imageFixes = [
    { id: 13, name: 'Trà Sữa Socola Bạc Hà Mát Lạnh', url: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?w=500' },
    { id: 68, name: 'Bánh Mì Nướng Muối Ớt Chà Bông', url: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?w=500' },
    { id: 78, name: 'Bắp Rang Bơ Phô Mai Khổng Lồ', url: 'https://images.unsplash.com/photo-1578849278619-e73505e9610f?w=500' },
    { id: 80, name: 'Xúc Xích Phô Mai Bọc Ngô Mỹ', url: 'https://images.unsplash.com/photo-1627054234553-611388719273?w=500' },
    { id: 85, name: 'Donut Socola Hạnh Nhân Giòn', url: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=500' },
    { id: 98, name: 'Bánh Mì Chuối Hạnh Nhân Nướng Nóng', url: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=500' }
  ];

  for (const fix of imageFixes) {
    await conn.query('UPDATE SanPham SET HinhAnh = ? WHERE MaSanPham = ?', [fix.url, fix.id]);
    console.log(`Đã cập nhật ảnh chuẩn cho món #${fix.id} (${fix.name})`);
  }

  console.log('\n--- 2. CẬP NHẬT KÍCH THƯỚC (SIZES) CHO TOÀN BỘ 100 SẢN PHẨM ---');
  const [products] = await conn.query('SELECT MaSanPham, MaDanhMuc, TenSanPham FROM SanPham ORDER BY MaSanPham ASC');

  for (const p of products) {
    const [existingSizes] = await conn.query('SELECT * FROM KichThuocSanPham WHERE MaSanPham = ?', [p.MaSanPham]);
    
    // Nếu chưa có size, hoặc chỉ có 1 size đơn độc
    if (!existingSizes || existingSizes.length === 0) {
      if (p.MaDanhMuc === 1) {
        // Trà Sữa & Trái Cây: 3 size M, L, XL
        await conn.query('INSERT INTO KichThuocSanPham (MaSanPham, TenKichThuoc, GiaTangThem) VALUES (?, ?, ?)', [p.MaSanPham, 'Size Vừa (M)', 0]);
        await conn.query('INSERT INTO KichThuocSanPham (MaSanPham, TenKichThuoc, GiaTangThem) VALUES (?, ?, ?)', [p.MaSanPham, 'Size Lớn (L)', 8000]);
        await conn.query('INSERT INTO KichThuocSanPham (MaSanPham, TenKichThuoc, GiaTangThem) VALUES (?, ?, ?)', [p.MaSanPham, 'Size Khổng Lồ (XL)', 14000]);
      } else if (p.MaDanhMuc === 2) {
        // Cà phê: Cỡ Vừa (M), Cỡ Lớn (L)
        await conn.query('INSERT INTO KichThuocSanPham (MaSanPham, TenKichThuoc, GiaTangThem) VALUES (?, ?, ?)', [p.MaSanPham, 'Cỡ Vừa (M)', 0]);
        await conn.query('INSERT INTO KichThuocSanPham (MaSanPham, TenKichThuoc, GiaTangThem) VALUES (?, ?, ?)', [p.MaSanPham, 'Cỡ Lớn (L)', 7000]);
      } else if (p.MaDanhMuc === 3) {
        // Đồ ăn nhanh: Tiêu chuẩn, Phần lớn combo
        await conn.query('INSERT INTO KichThuocSanPham (MaSanPham, TenKichThuoc, GiaTangThem) VALUES (?, ?, ?)', [p.MaSanPham, 'Phần Tiêu Chuẩn', 0]);
        await conn.query('INSERT INTO KichThuocSanPham (MaSanPham, TenKichThuoc, GiaTangThem) VALUES (?, ?, ?)', [p.MaSanPham, 'Phần Lớn Kèm Sốt & Khoai', 15000]);
      } else if (p.MaDanhMuc === 4) {
        // Bánh ngọt: 1 phần, Combo 2 phần
        await conn.query('INSERT INTO KichThuocSanPham (MaSanPham, TenKichThuoc, GiaTangThem) VALUES (?, ?, ?)', [p.MaSanPham, '1 Phần Thưởng Thức', 0]);
        await conn.query('INSERT INTO KichThuocSanPham (MaSanPham, TenKichThuoc, GiaTangThem) VALUES (?, ?, ?)', [p.MaSanPham, 'Hộp 2 Phần Quà Tặng', 22000]);
      }
    } else if (existingSizes.length === 1 && (p.MaDanhMuc === 1 || p.MaDanhMuc === 2)) {
      // Bổ sung thêm size Lớn cho các món đang chỉ có 1 size
      await conn.query('INSERT INTO KichThuocSanPham (MaSanPham, TenKichThuoc, GiaTangThem) VALUES (?, ?, ?)', [p.MaSanPham, 'Size Lớn (L)', 8000]);
    }
  }

  console.log('\n--- 3. CẬP NHẬT NHÓM TÙY CHỌN & TOPPING CHO TOÀN BỘ 100 SẢN PHẨM ---');
  for (const p of products) {
    const [existingGroups] = await conn.query('SELECT * FROM NhomTuyChon WHERE MaSanPham = ?', [p.MaSanPham]);

    if (!existingGroups || existingGroups.length === 0) {
      if (p.MaDanhMuc === 1) {
        // Trà sữa & Trái cây: Đường, Đá, Topping
        const [gSugar] = await conn.query(
          'INSERT INTO NhomTuyChon (MaSanPham, TenNhom, BatBuocChon, SoLuongToiDa) VALUES (?, ?, 1, 1)',
          [p.MaSanPham, 'Lượng Đường']
        );
        const sugarGId = gSugar.insertId;
        await conn.query('INSERT INTO TuyChonChiTiet (MaNhomTuyChon, TenTuyChon, GiaTangThem) VALUES (?, ?, ?)', [sugarGId, '100% Đường chuẩn', 0]);
        await conn.query('INSERT INTO TuyChonChiTiet (MaNhomTuyChon, TenTuyChon, GiaTangThem) VALUES (?, ?, ?)', [sugarGId, '70% Đường vừa', 0]);
        await conn.query('INSERT INTO TuyChonChiTiet (MaNhomTuyChon, TenTuyChon, GiaTangThem) VALUES (?, ?, ?)', [sugarGId, '50% Ít ngọt', 0]);
        await conn.query('INSERT INTO TuyChonChiTiet (MaNhomTuyChon, TenTuyChon, GiaTangThem) VALUES (?, ?, ?)', [sugarGId, '0% Không đường', 0]);

        const [gIce] = await conn.query(
          'INSERT INTO NhomTuyChon (MaSanPham, TenNhom, BatBuocChon, SoLuongToiDa) VALUES (?, ?, 1, 1)',
          [p.MaSanPham, 'Lượng Đá']
        );
        const iceGId = gIce.insertId;
        await conn.query('INSERT INTO TuyChonChiTiet (MaNhomTuyChon, TenTuyChon, GiaTangThem) VALUES (?, ?, ?)', [iceGId, '100% Đá mát lạnh', 0]);
        await conn.query('INSERT INTO TuyChonChiTiet (MaNhomTuyChon, TenTuyChon, GiaTangThem) VALUES (?, ?, ?)', [iceGId, '50% Ít đá', 0]);
        await conn.query('INSERT INTO TuyChonChiTiet (MaNhomTuyChon, TenTuyChon, GiaTangThem) VALUES (?, ?, ?)', [iceGId, 'Không đá', 0]);

        const [gTop] = await conn.query(
          'INSERT INTO NhomTuyChon (MaSanPham, TenNhom, BatBuocChon, SoLuongToiDa) VALUES (?, ?, 0, 3)',
          [p.MaSanPham, 'Topping Thêm']
        );
        const topGId = gTop.insertId;
        await conn.query('INSERT INTO TuyChonChiTiet (MaNhomTuyChon, TenTuyChon, GiaTangThem) VALUES (?, ?, ?)', [topGId, 'Trân châu hoàng kim', 7000]);
        await conn.query('INSERT INTO TuyChonChiTiet (MaNhomTuyChon, TenTuyChon, GiaTangThem) VALUES (?, ?, ?)', [topGId, 'Trân châu đường đen', 7000]);
        await conn.query('INSERT INTO TuyChonChiTiet (MaNhomTuyChon, TenTuyChon, GiaTangThem) VALUES (?, ?, ?)', [topGId, 'Pudding trứng béo ngậy', 9000]);
        await conn.query('INSERT INTO TuyChonChiTiet (MaNhomTuyChon, TenTuyChon, GiaTangThem) VALUES (?, ?, ?)', [topGId, 'Thạch dừa giòn', 6000]);
        await conn.query('INSERT INTO TuyChonChiTiet (MaNhomTuyChon, TenTuyChon, GiaTangThem) VALUES (?, ?, ?)', [topGId, 'Kem phô mai Macchiato', 10000]);

      } else if (p.MaDanhMuc === 2) {
        // Cà phê: Mức ngọt, Đá/Nhiệt độ, Topping cà phê
        const [gSweet] = await conn.query(
          'INSERT INTO NhomTuyChon (MaSanPham, TenNhom, BatBuocChon, SoLuongToiDa) VALUES (?, ?, 1, 1)',
          [p.MaSanPham, 'Khẩu Vị & Mức Ngọt']
        );
        const sweetGId = gSweet.insertId;
        await conn.query('INSERT INTO TuyChonChiTiet (MaNhomTuyChon, TenTuyChon, GiaTangThem) VALUES (?, ?, ?)', [sweetGId, 'Chuẩn vị truyền thống', 0]);
        await conn.query('INSERT INTO TuyChonChiTiet (MaNhomTuyChon, TenTuyChon, GiaTangThem) VALUES (?, ?, ?)', [sweetGId, 'Ít ngọt (Nhiều cà phê)', 0]);
        await conn.query('INSERT INTO TuyChonChiTiet (MaNhomTuyChon, TenTuyChon, GiaTangThem) VALUES (?, ?, ?)', [sweetGId, 'Ngọt béo nhiều sữa', 3000]);

        const [gIce] = await conn.query(
          'INSERT INTO NhomTuyChon (MaSanPham, TenNhom, BatBuocChon, SoLuongToiDa) VALUES (?, ?, 1, 1)',
          [p.MaSanPham, 'Nhiệt Độ / Đá']
        );
        const iceGId = gIce.insertId;
        await conn.query('INSERT INTO TuyChonChiTiet (MaNhomTuyChon, TenTuyChon, GiaTangThem) VALUES (?, ?, ?)', [iceGId, 'Dùng đá sảng khoái', 0]);
        await conn.query('INSERT INTO TuyChonChiTiet (MaNhomTuyChon, TenTuyChon, GiaTangThem) VALUES (?, ?, ?)', [iceGId, 'Dùng nóng ấm cúng', 0]);

        const [gTop] = await conn.query(
          'INSERT INTO NhomTuyChon (MaSanPham, TenNhom, BatBuocChon, SoLuongToiDa) VALUES (?, ?, 0, 2)',
          [p.MaSanPham, 'Topping Cà Phê']
        );
        const topGId = gTop.insertId;
        await conn.query('INSERT INTO TuyChonChiTiet (MaNhomTuyChon, TenTuyChon, GiaTangThem) VALUES (?, ?, ?)', [topGId, 'Kem béo muối biển', 8000]);
        await conn.query('INSERT INTO TuyChonChiTiet (MaNhomTuyChon, TenTuyChon, GiaTangThem) VALUES (?, ?, ?)', [topGId, 'Thêm 1 Shot Espresso Đậm', 10000]);
        await conn.query('INSERT INTO TuyChonChiTiet (MaNhomTuyChon, TenTuyChon, GiaTangThem) VALUES (?, ?, ?)', [topGId, 'Sốt Caramel thơm lừng', 5000]);

      } else if (p.MaDanhMuc === 3) {
        // Đồ ăn nhanh: Độ cay, Sốt chấm, Món kèm
        const [gSpicy] = await conn.query(
          'INSERT INTO NhomTuyChon (MaSanPham, TenNhom, BatBuocChon, SoLuongToiDa) VALUES (?, ?, 1, 1)',
          [p.MaSanPham, 'Độ Cay']
        );
        const spicyGId = gSpicy.insertId;
        await conn.query('INSERT INTO TuyChonChiTiet (MaNhomTuyChon, TenTuyChon, GiaTangThem) VALUES (?, ?, ?)', [spicyGId, 'Không cay', 0]);
        await conn.query('INSERT INTO TuyChonChiTiet (MaNhomTuyChon, TenTuyChon, GiaTangThem) VALUES (?, ?, ?)', [spicyGId, 'Cay vừa thơm nức', 0]);
        await conn.query('INSERT INTO TuyChonChiTiet (MaNhomTuyChon, TenTuyChon, GiaTangThem) VALUES (?, ?, ?)', [spicyGId, 'Siêu cay đậm vị', 0]);

        const [gSauce] = await conn.query(
          'INSERT INTO NhomTuyChon (MaSanPham, TenNhom, BatBuocChon, SoLuongToiDa) VALUES (?, ?, 1, 1)',
          [p.MaSanPham, 'Sốt Chấm Kèm']
        );
        const sauceGId = gSauce.insertId;
        await conn.query('INSERT INTO TuyChonChiTiet (MaNhomTuyChon, TenTuyChon, GiaTangThem) VALUES (?, ?, ?)', [sauceGId, 'Tương cà & Mayonaise béo', 0]);
        await conn.query('INSERT INTO TuyChonChiTiet (MaNhomTuyChon, TenTuyChon, GiaTangThem) VALUES (?, ?, ?)', [sauceGId, 'Sốt phô mai cay hảo hạng', 7000]);
        await conn.query('INSERT INTO TuyChonChiTiet (MaNhomTuyChon, TenTuyChon, GiaTangThem) VALUES (?, ?, ?)', [sauceGId, 'Sốt BBQ khói Mỹ', 5000]);

        const [gExtra] = await conn.query(
          'INSERT INTO NhomTuyChon (MaSanPham, TenNhom, BatBuocChon, SoLuongToiDa) VALUES (?, ?, 0, 2)',
          [p.MaSanPham, 'Món Kèm Thêm']
        );
        const extraGId = gExtra.insertId;
        await conn.query('INSERT INTO TuyChonChiTiet (MaNhomTuyChon, TenTuyChon, GiaTangThem) VALUES (?, ?, ?)', [extraGId, 'Khoai tây chiên lắc phô mai', 15000]);
        await conn.query('INSERT INTO TuyChonChiTiet (MaNhomTuyChon, TenTuyChon, GiaTangThem) VALUES (?, ?, ?)', [extraGId, 'Phô mai viên kéo sợi (3 viên)', 18000]);

      } else if (p.MaDanhMuc === 4) {
        // Bánh & tráng miệng: Topping & Sốt rưới
        const [gCakeTop] = await conn.query(
          'INSERT INTO NhomTuyChon (MaSanPham, TenNhom, BatBuocChon, SoLuongToiDa) VALUES (?, ?, 0, 2)',
          [p.MaSanPham, 'Topping & Sốt Kèm Bánh']
        );
        const cakeTopGId = gCakeTop.insertId;
        await conn.query('INSERT INTO TuyChonChiTiet (MaNhomTuyChon, TenTuyChon, GiaTangThem) VALUES (?, ?, ?)', [cakeTopGId, 'Kem tươi Whipping béo ngậy', 8000]);
        await conn.query('INSERT INTO TuyChonChiTiet (MaNhomTuyChon, TenTuyChon, GiaTangThem) VALUES (?, ?, ?)', [cakeTopGId, 'Sốt Socola Bỉ rưới bánh', 6000]);
        await conn.query('INSERT INTO TuyChonChiTiet (MaNhomTuyChon, TenTuyChon, GiaTangThem) VALUES (?, ?, ?)', [cakeTopGId, 'Hạnh nhân lát nướng giòn', 5000]);
      }
    }
  }

  // Đảm bảo có ít nhất địa chỉ mẫu chuẩn cho tài khoản 'loc' (MaNguoiDung = 4 hoặc 3)
  const [users] = await conn.query('SELECT MaNguoiDung, HoVaTen, Email, SoDienThoai FROM NguoiDung');
  for (const u of users) {
    const [addr] = await conn.query('SELECT * FROM DiaChiGiaoHang WHERE MaNguoiDung = ?', [u.MaNguoiDung]);
    if (!addr || addr.length === 0) {
      await conn.query(
        `INSERT INTO DiaChiGiaoHang (MaNguoiDung, TenNguoiNhan, SoDienThoaiNhan, DiaChiChiTiet, PhuongXa, QuanHuyen, TinhThanhPho, LaDiaChiMacDinh)
         VALUES (?, ?, ?, ?, ?, ?, ?, 1)`,
        [u.MaNguoiDung, u.HoVaTen || 'Khách hàng', u.SoDienThoai || '0905123456', 'Số 254 Nguyễn Văn Linh', 'Thạc Gián', 'Thanh Khê', 'Đà Nẵng']
      );
      console.log(`Đã tạo địa chỉ mặc định mẫu cho người dùng #${u.MaNguoiDung} (${u.Email})`);
    }
  }

  const [totSizes] = await conn.query('SELECT COUNT(*) as c FROM KichThuocSanPham');
  const [totGroups] = await conn.query('SELECT COUNT(*) as c FROM NhomTuyChon');
  const [totOptions] = await conn.query('SELECT COUNT(*) as c FROM TuyChonChiTiet');
  const [totAddrs] = await conn.query('SELECT COUNT(*) as c FROM DiaChiGiaoHang');

  console.log('\n=== KẾT QUẢ ĐỒNG BỘ CSDL MYSQL HOÀN TẤT ===');
  console.log(`Tổng kích thước (KichThuocSanPham): ${totSizes[0].c}`);
  console.log(`Tổng nhóm tùy chọn (NhomTuyChon): ${totGroups[0].c}`);
  console.log(`Tổng chi tiết tùy chọn (TuyChonChiTiet): ${totOptions[0].c}`);
  console.log(`Tổng địa chỉ giao hàng (DiaChiGiaoHang): ${totAddrs[0].c}`);

  await conn.end();
}

run().catch(err => {
  console.error('Lỗi khi chạy script đồng bộ:', err);
  process.exit(1);
});
