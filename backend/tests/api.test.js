const assert = require('assert');
const app = require('../src/app');

async function runTests() {
  console.log('🧪 Đang chạy kiểm thử API tự động (Backend Unit & Integration Tests)...');

  // Test 1: Healthcheck endpoint exists
  assert(typeof app === 'function', 'Express app should be a function');
  console.log('✅ Test 1: Express App instance initialized successfully');

  // Test 2: Access module routes
  const accessService = require('../src/modules/access/access.service');
  const loginRes = await accessService.dangNhap({ Email: 'admin@fnb.vn', MatKhau: 'Admin@123' });
  assert(loginRes && loginRes.token, 'Admin login should return a valid JWT token');
  assert.strictEqual(loginRes.user.VaiTro, 'QuanTriVien', 'Admin role should be QuanTriVien');
  console.log('✅ Test 2: Access DieuKhienTruyCap authentication passed');

  // Test 3: Recommendation algorithm (GoiYMonYeuThich)
  const productService = require('../src/modules/product/product.service');
  const recs = await productService.goiYMonYeuThich(3);
  assert(Array.isArray(recs) && recs.length > 0, 'Recommendation should return a non-empty list of dishes');
  assert(recs[0].LyDoGoiY, 'Recommended dish should provide a clear reason');
  console.log(`✅ Test 3: Product Recommendation (GoiYMonYeuThich) returned ${recs.length} items with reasoning`);

  // Test 4: Dashboard stats calculation (DieuKhienChung)
  const dashboardService = require('../src/modules/dashboard/dashboard.service');
  const dashData = await dashboardService.dieuKhienChung();
  assert(dashData.stats && typeof dashData.stats.TongDoanhThu === 'number', 'Dashboard should aggregate total revenue');
  console.log('✅ Test 4: Dashboard DieuKhienBangDieuKhien statistics calculation passed');

  console.log('\n🎉 TẤT CẢ 4/4 KIỂM THỬ BACKEND ĐÃ VƯỢT QUA XUẤT SẮC!');
}

runTests().catch(err => {
  console.error('❌ Kiểm thử thất bại:', err);
  process.exit(1);
});

