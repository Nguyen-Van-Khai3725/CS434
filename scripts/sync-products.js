const fs = require('fs');
const path = require('path');

// 1. Parse frontend/src/services/api.js
let frontendApiCode = fs.readFileSync(path.join(__dirname, '../frontend/src/services/api.js'), 'utf8');

// Strip ES modules to parse in CJS
frontendApiCode = frontendApiCode.replace(/import axios[^\n]+/, '');
frontendApiCode = frontendApiCode.replace(/const API_BASE_URL[^\n]+/, '');
frontendApiCode = frontendApiCode.replace(/const api = [^;]+;/, '');
frontendApiCode = frontendApiCode.replace(/api\.interceptors[\s\S]*?\n\n/, '');
frontendApiCode = frontendApiCode.replace('export const initialMockState', 'const initialMockState');
frontendApiCode = frontendApiCode.replace('export default api;', '');
frontendApiCode += '\nmodule.exports = { initialMockState, standardDrinkSizes, drinkOptionGroups, snackOptionGroups };';

const tempFile = path.join(__dirname, 'temp_sync_eval.js');
fs.writeFileSync(tempFile, frontendApiCode, 'utf8');
const { initialMockState, standardDrinkSizes, drinkOptionGroups, snackOptionGroups } = require(tempFile);
fs.unlinkSync(tempFile);

const products = initialMockState.products.map(p => ({
  MaSanPham: p.MaSanPham,
  MaDanhMuc: p.MaDanhMuc,
  TenSanPham: p.TenSanPham,
  MoTa: p.MoTa,
  GiaGoc: p.GiaGoc,
  HinhAnh: p.HinhAnh,
  ConHang: 1,
  Rating: p.Rating || 4.8,
  LuotDat: p.LuotDat || 100,
  ...(p.badge ? { badge: p.badge } : {}),
  ...(p.LyDoGoiY ? { LyDoGoiY: p.LyDoGoiY } : {}),
  Sizes: p.Sizes || [],
  OptionGroups: p.OptionGroups || []
}));

console.log(`Parsed ${products.length} products from frontend/src/services/api.js`);

// 2. Read backend/src/common/mockData.js
const mockDataPath = path.join(__dirname, '../backend/src/common/mockData.js');
let mockDataContent = fs.readFileSync(mockDataPath, 'utf8');

// Replace mockStore.products in mockData.js
// Find products: [ ... ]
const productsStartIdx = mockDataContent.indexOf('  products: [');
const sizesStartIdx = mockDataContent.indexOf('  sizes: [');

if (productsStartIdx !== -1 && sizesStartIdx !== -1) {
  const productsJson = JSON.stringify(products, null, 4)
    .split('\n')
    .map(line => '  ' + line)
    .join('\n');

  const newMockContent = 
    mockDataContent.substring(0, productsStartIdx) +
    `  products: ${productsJson.trim()},\n` +
    mockDataContent.substring(sizesStartIdx);

  fs.writeFileSync(mockDataPath, newMockContent, 'utf8');
  console.log('Successfully updated backend/src/common/mockData.js with 50 products!');
} else {
  console.error('Could not find products/sizes indices in mockData.js');
}

// 3. Update scripts/init-db.sql
const initSqlPath = path.join(__dirname, 'init-db.sql');
let sqlContent = fs.readFileSync(initSqlPath, 'utf8');

const sqlProductsStart = sqlContent.indexOf('-- 8. Thêm Sản Phẩm\nINSERT INTO `SanPham`');
const sqlSizesStart = sqlContent.indexOf('-- 9. Thêm Kích Thước Sản Phẩm (Size)');

if (sqlProductsStart !== -1 && sqlSizesStart !== -1) {
  const sqlValues = products.map(p => {
    const desc = (p.MoTa || '').replace(/'/g, "''");
    const name = (p.TenSanPham || '').replace(/'/g, "''");
    return `(${p.MaSanPham}, ${p.MaDanhMuc}, '${name}', '${desc}', ${p.GiaGoc}.00, '${p.HinhAnh}', 1)`;
  }).join(',\n');

  const newSqlBlock = `-- 8. Thêm Sản Phẩm (50 Món Ăn - Thức Uống Đầy Đủ)
INSERT INTO \`SanPham\` (\`MaSanPham\`, \`MaDanhMuc\`, \`TenSanPham\`, \`MoTa\`, \`GiaGoc\`, \`HinhAnh\`, \`ConHang\`) VALUES
${sqlValues};\n\n`;

  const newSqlContent = 
    sqlContent.substring(0, sqlProductsStart) +
    newSqlBlock +
    sqlContent.substring(sqlSizesStart);

  fs.writeFileSync(initSqlPath, newSqlContent, 'utf8');
  console.log('Successfully updated scripts/init-db.sql with 50 products!');
} else {
  console.error('Could not find SQL insert markers in init-db.sql');
}

