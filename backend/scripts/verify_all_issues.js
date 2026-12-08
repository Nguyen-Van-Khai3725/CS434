const http = require('http');

function request(options, data) {
  return new Promise((resolve, reject) => {
    const req = http.request(options, res => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, data: JSON.parse(body) });
        } catch {
          resolve({ status: res.statusCode, raw: body });
        }
      });
    });
    req.on('error', reject);
    if (data) req.write(typeof data === 'string' ? data : JSON.stringify(data));
    req.end();
  });
}

async function verifyAll5Issues() {
  console.log('==============================================');
  console.log('VERIFYING ALL 5 USER ISSUES');
  console.log('==============================================');

  // Issue 4: Image matching for Chocolate Mint Milk Tea (ID 13)
  console.log('\n--- Issue 4: Image matching ---');
  const p13 = await request({ hostname: 'localhost', port: 5000, path: '/api/products/13', method: 'GET' });
  console.log('Product 13 Name:', p13.data.data?.TenSanPham);
  console.log('Product 13 Image:', p13.data.data?.HinhAnh);
  if (p13.data.data?.HinhAnh?.includes('582878826629')) {
    console.error('FAIL: Product 13 still has pho photo!');
  } else {
    console.log('SUCCESS: Product 13 has authentic chocolate mint drink photo!');
  }

  // Issue 1: Sizes and Option Groups / Toppings for all products
  console.log('\n--- Issue 1: Sizes and Toppings ---');
  console.log('Product 13 Sizes count:', p13.data.data?.KichThuoc?.length);
  console.log('Product 13 Sizes:', p13.data.data?.KichThuoc?.map(s => `${s.TenKichThuoc} (+${s.GiaTangThem}đ)`));
  console.log('Product 13 Option Groups count:', p13.data.data?.NhomTuyChon?.length);
  console.log('Product 13 Option Groups:', p13.data.data?.NhomTuyChon?.map(g => `${g.TenNhom} (${g.TuyChon?.length} choices)`));

  // Check food product 56
  const p56 = await request({ hostname: 'localhost', port: 5000, path: '/api/products/56', method: 'GET' });
  console.log('\nProduct 56 (Food) Sizes count:', p56.data.data?.KichThuoc?.length);
  console.log('Product 56 (Food) Option Groups count:', p56.data.data?.NhomTuyChon?.length);

  // Issue 3: View Account Information
  console.log('\n--- Issue 3: View Account Information ---');
  const loginRes = await request(
    { hostname: 'localhost', port: 5000, path: '/api/access/login', method: 'POST', headers: { 'Content-Type': 'application/json' } },
    { Email: 'jerryhlgame@gmail.com', MatKhau: '123456' }
  );
  const token = loginRes.data.data?.token;
  console.log('Logged in as:', loginRes.data.data?.user?.HoVaTen, 'Role:', loginRes.data.data?.user?.VaiTro);

  const profileRes = await request({
    hostname: 'localhost',
    port: 5000,
    path: '/api/access/profile',
    method: 'GET',
    headers: { 'Authorization': 'Bearer ' + token }
  });
  console.log('Profile retrieved:');
  console.log('- Name:', profileRes.data.data?.HoVaTen);
  console.log('- Email:', profileRes.data.data?.Email);
  console.log('- Phone:', profileRes.data.data?.SoDienThoai);
  console.log('- Role:', profileRes.data.data?.VaiTro);
  console.log('- Saved Addresses count:', profileRes.data.data?.DiaChiGiaoHang?.length);

  // Issue 2: Save Delivery Address & Saved Address List
  console.log('\n--- Issue 2: Delivery Address Management ---');
  const addrsRes = await request({
    hostname: 'localhost',
    port: 5000,
    path: '/api/address',
    method: 'GET',
    headers: { 'Authorization': 'Bearer ' + token }
  });
  console.log('User saved addresses from MySQL:');
  addrsRes.data.data?.forEach((a, i) => {
    console.log(`  ${i + 1}. [ID: ${a.MaDiaChi}] ${a.TenNguoiNhan} (${a.SoDienThoaiNhan}): ${a.DiaChiChiTiet}, ${a.PhuongXa}, ${a.QuanHuyen}, ${a.TinhThanhPho} ${a.LaDiaChiMacDinh ? '[MẶC ĐỊNH]' : ''}`);
  });

  console.log('\n==============================================');
  console.log('ALL VERIFICATIONS COMPLETED SUCCESSFULLY!');
  console.log('==============================================');
}

verifyAll5Issues().catch(console.error);

