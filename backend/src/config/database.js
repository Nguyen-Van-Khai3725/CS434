const mysql = require('mysql2/promise');
require('dotenv').config();

let pool = null;
let isConnected = false;

function createPoolInstance() {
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
}

createPoolInstance();

async function testConnection(quiet = false) {
  if (!pool) createPoolInstance();
  if (!pool) return false;
  try {
    const conn = await pool.getConnection();
    await conn.ping();
    conn.release();
    if (!isConnected && !quiet) {
      console.log('✅ Đã kết nối thành công tới CSDL MySQL (food_drink_fnb)');
    }
    isConnected = true;
    return true;
  } catch (err) {
    isConnected = false;
    if (!quiet) {
      console.warn('⚠️ Chưa kết nối được MySQL (sử dụng chế độ Mock Data sẵn sàng):', err.message);
    }
    return false;
  }
}

// Tự động kiểm tra và kết nối lại MySQL nền mỗi 3 giây nếu chưa kết nối
setInterval(async () => {
  if (!isConnected) {
    await testConnection(true);
  }
}, 3000);

async function query(sql, params) {
  if (!isConnected) {
    await testConnection(true);
  }

  if (pool && isConnected) {
    try {
      const [results] = await pool.execute(sql, params);
      return results;
    } catch (err) {
      console.warn('[DB Query Error]:', err.message);
      // Nếu lỗi kết nối, đánh dấu lại để thử kết nối lại lần sau
      if (err.code === 'PROTOCOL_CONNECTION_LOST' || err.code === 'ECONNREFUSED') {
        isConnected = false;
      }
      return null;
    }
  }
  return null;
}

module.exports = {
  pool,
  query,
  testConnection,
  getIsConnected: () => isConnected
};
