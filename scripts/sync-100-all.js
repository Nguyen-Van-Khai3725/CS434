const fs = require('fs');
const path = require('path');
const products100 = require('./build-100-products.js');

const drinkOptionGroups = [
  {
    MaNhomTuyChon: 1,
    TenNhom: 'Mức Độ Ngọt (Đường)',
    BatBuocChon: 1,
    SoLuongToiDa: 1,
    Options: [
      { MaTuyChon: 1, TenTuyChon: '100% Đường chuẩn vị', GiaTangThem: 0 },
      { MaTuyChon: 2, TenTuyChon: '70% Ngọt vừa thanh', GiaTangThem: 0 },
      { MaTuyChon: 3, TenTuyChon: '50% Ít ngọt heathy', GiaTangThem: 0 },
      { MaTuyChon: 4, TenTuyChon: '0% Không đường', GiaTangThem: 0 }
    ]
  },
  {
    MaNhomTuyChon: 2,
    TenNhom: 'Lượng Đá Mát Lạnh',
    BatBuocChon: 1,
    SoLuongToiDa: 1,
    Options: [
      { MaTuyChon: 5, TenTuyChon: '100% Đá mát lạnh', GiaTangThem: 0 },
      { MaTuyChon: 6, TenTuyChon: '50% Ít đá', GiaTangThem: 0 },
      { MaTuyChon: 7, TenTuyChon: 'Không đá (Uống lạnh)', GiaTangThem: 0 },
      { MaTuyChon: 8, TenTuyChon: 'Uống nóng (Ấm)', GiaTangThem: 0 }
    ]
  },
  {
    MaNhomTuyChon: 3,
    TenNhom: 'Topping Cao Cấp Thêm',
    BatBuocChon: 0,
    SoLuongToiDa: 3,
    Options: [
      { MaTuyChon: 9, TenTuyChon: 'Trân châu hoàng kim', GiaTangThem: 7000 },
      { MaTuyChon: 10, TenTuyChon: 'Pudding trứng béo ngậy', GiaTangThem: 9000 },
      { MaTuyChon: 11, TenTuyChon: 'Thạch dừa giòn sần sật', GiaTangThem: 6000 },
      { MaTuyChon: 12, TenTuyChon: 'Kem Cheese phô mai mặn', GiaTangThem: 12000 },
      { MaTuyChon: 13, TenTuyChon: 'Đào miếng giòn thêm (2 miếng)', GiaTangThem: 10000 }
    ]
  }
];

const standardDrinkSizes = [
  { MaKichThuoc: 1, TenKichThuoc: 'Size Vừa (M) 500ml', GiaTangThem: 0 },
  { MaKichThuoc: 2, TenKichThuoc: 'Size Lớn (L) 700ml', GiaTangThem: 8000 }
];

const snackOptionGroups = [
  {
    MaNhomTuyChon: 4,
    TenNhom: 'Nước Sốt & Bột Lắc',
    BatBuocChon: 0,
    SoLuongToiDa: 2,
    Options: [
      { MaTuyChon: 14, TenTuyChon: 'Sốt Mayonnaise béo ngậy', GiaTangThem: 5000 },
      { MaTuyChon: 15, TenTuyChon: 'Sốt tương cay Hàn Quốc', GiaTangThem: 7000 },
      { MaTuyChon: 16, TenTuyChon: 'Bột phô mai lắc thêm', GiaTangThem: 6000 }
    ]
  }
];

const snackSizes = [
  { MaKichThuoc: 3, TenKichThuoc: 'Phần Tiêu Chuẩn', GiaTangThem: 0 },
  { MaKichThuoc: 4, TenKichThuoc: 'Phần Lớn Siêu Nhiều', GiaTangThem: 15000 }
];

const dessertSizes = [
  { MaKichThuoc: 5, TenKichThuoc: '1 Phần Thưởng Thức', GiaTangThem: 0 },
  { MaKichThuoc: 6, TenKichThuoc: 'Hộp Quà Tặng 2 Phần', GiaTangThem: 25000 }
];

// Enrich 100 products
const fullProducts = products100.map(p => {
  let sizes = [];
  let optionGroups = [];

  if (p.MaDanhMuc === 1 || p.MaDanhMuc === 2) {
    sizes = standardDrinkSizes;
    optionGroups = drinkOptionGroups;
  } else if (p.MaDanhMuc === 3) {
    sizes = snackSizes;
    optionGroups = snackOptionGroups;
  } else {
    sizes = dessertSizes;
    optionGroups = [];
  }

  return {
    ...p,
    ConHang: 1,
    Sizes: sizes,
    OptionGroups: optionGroups
  };
});

console.log(`Enriched ${fullProducts.length} products.`);

// 1. UPDATE frontend/src/services/api.js
const frontendApiPath = path.join(__dirname, '../frontend/src/services/api.js');
const apiContent = `import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 4000
});

// Interceptor to inject JWT token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('fnb_token');
  if (token) {
    config.headers.Authorization = \`Bearer \${token}\`;
  }
  return config;
});

// Standard Option Groups for Drinks
export const drinkOptionGroups = ${JSON.stringify(drinkOptionGroups, null, 2)};

export const standardDrinkSizes = ${JSON.stringify(standardDrinkSizes, null, 2)};

export const snackOptionGroups = ${JSON.stringify(snackOptionGroups, null, 2)};

export const initialMockState = {
  categories: [
    {
      MaDanhMuc: 1,
      TenDanhMuc: 'Trà Sữa & Trà Trái Cây',
      MoTa: 'Trà sữa đậm vị thơm ngon, thạch giòn béo ngậy và trà thanh mát giải nhiệt',
      HinhAnh: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?w=500'
    },
    {
      MaDanhMuc: 2,
      TenDanhMuc: 'Cà Phê Truyền Thống & Hiện Đại',
      MoTa: 'Hạt cà phê Robusta và Arabica rang xay nguyên chất đậm đà gu Việt',
      HinhAnh: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500'
    },
    {
      MaDanhMuc: 3,
      TenDanhMuc: 'Thức Ăn Nhanh & Món Ăn Vặt',
      MoTa: 'Gà rán giòn rụm, khoai tây chiên lắc phô mai, xúc xích lốc xoáy thơm nức',
      HinhAnh: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=500'
    },
    {
      MaDanhMuc: 4,
      TenDanhMuc: 'Bánh Ngọt & Tráng Miệng',
      MoTa: 'Bánh ngọt mềm mịn, pudding béo thơm hảo hạng kết hợp hoàn hảo cùng đồ uống',
      HinhAnh: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500'
    }
  ],
  products: ${JSON.stringify(fullProducts, null, 4)}
};

export default api;
`;

fs.writeFileSync(frontendApiPath, apiContent, 'utf8');
console.log('✅ Updated frontend/src/services/api.js with 100 products!');

// 2. UPDATE backend/src/common/mockData.js
const mockDataPath = path.join(__dirname, '../backend/src/common/mockData.js');
let mockDataContent = fs.readFileSync(mockDataPath, 'utf8');

const productsStartIdx = mockDataContent.indexOf('  products: [');
const sizesStartIdx = mockDataContent.indexOf('  sizes: [');

if (productsStartIdx !== -1 && sizesStartIdx !== -1) {
  const productsJson = JSON.stringify(fullProducts, null, 4)
    .split('\n')
    .map(line => '  ' + line)
    .join('\n');

  const newMockContent = 
    mockDataContent.substring(0, productsStartIdx) +
    `  products: ${productsJson.trim()},\n` +
    mockDataContent.substring(sizesStartIdx);

  fs.writeFileSync(mockDataPath, newMockContent, 'utf8');
  console.log('✅ Updated backend/src/common/mockData.js with 100 products!');
} else {
  console.error('❌ Could not find products/sizes indices in mockData.js');
}

// 3. UPDATE scripts/init-db.sql
const initSqlPath = path.join(__dirname, 'init-db.sql');
let sqlContent = fs.readFileSync(initSqlPath, 'utf8');

const sqlProductsStart = sqlContent.indexOf('-- 8. Thêm Sản Phẩm');
const sqlSizesStart = sqlContent.indexOf('-- 9. Thêm Kích Thước Sản Phẩm (Size)');

if (sqlProductsStart !== -1 && sqlSizesStart !== -1) {
  const sqlValues = fullProducts.map(p => {
    const desc = (p.MoTa || '').replace(/'/g, "''");
    const name = (p.TenSanPham || '').replace(/'/g, "''");
    return `(${p.MaSanPham}, ${p.MaDanhMuc}, '${name}', '${desc}', ${p.GiaGoc}.00, '${p.HinhAnh}', 1)`;
  }).join(',\n');

  const newSqlBlock = `-- 8. Thêm Sản Phẩm (100 Món Ăn & Thức Uống Đầy Đủ)
INSERT INTO \`SanPham\` (\`MaSanPham\`, \`MaDanhMuc\`, \`TenSanPham\`, \`MoTa\`, \`GiaGoc\`, \`HinhAnh\`, \`ConHang\`) VALUES
${sqlValues};\n\n`;

  const newSqlContent = 
    sqlContent.substring(0, sqlProductsStart) +
    newSqlBlock +
    sqlContent.substring(sqlSizesStart);

  fs.writeFileSync(initSqlPath, newSqlContent, 'utf8');
  console.log('✅ Updated scripts/init-db.sql with 100 products!');
} else {
  console.error('❌ Could not find SQL insert markers in init-db.sql');
}

