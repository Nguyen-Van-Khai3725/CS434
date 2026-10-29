const mysql = require('mysql2/promise');
require('dotenv').config();

let pool = null;
let isConnected = false;

try {
  pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '3306'),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD !== undefined ? process.env.DB_PASSWORD : '',
    database: process.env.DB_NAME || 'food_drink_fnb',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    charset: 'utf8mb4'
  });
} catch (err) {
  console.warn('[DB Warning] Không thể khởi tạo kết nối MySQL pool:', err.message);
}

async function testConnection() {
  if (!pool) return false;
  try {
    const conn = await pool.getConnection();
    await conn.ping();
    conn.release();
    isConnected = true;
    console.log('✅ Đã kết nối thành công tới CSDL MySQL (food_drink_fnb)');
    return true;
  } catch (err) {
    isConnected = false;
    console.warn('⚠️ Chưa kết nối được MySQL (sử dụng chế độ Mock Data sẵn sàng):', err.message);
    return false;
  }
}

async function query(sql, params) {
  if (pool && isConnected) {
    const [results] = await pool.execute(sql, params);
    return results;
  }
  return null;
}

module.exports = {
  pool,
  query,
  testConnection,
  getIsConnected: () => isConnected
};

