require('dotenv').config();
const app = require('./app');
const { testConnection } = require('./config/database');

const PORT = process.env.PORT || 5000;

async function bootstrap() {
  await testConnection();

  app.listen(PORT, () => {
    console.log(`=======================================================`);
    console.log(`🚀 Máy chủ Backend F&B đang hoạt động tại cổng ${PORT}`);
    console.log(`👉 API Endpoint: http://localhost:${PORT}/api`);
    console.log(`👉 API Healthcheck: http://localhost:${PORT}/api/health`);
    console.log(`=======================================================`);
  });
}

bootstrap().catch(err => {
  console.error('Lỗi khởi động máy chủ Backend:', err);
});

