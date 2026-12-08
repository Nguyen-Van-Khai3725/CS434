import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { spawn } from 'child_process';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Plugin tự động khởi động máy chủ Backend (cổng 5000) khi chạy Vite nếu Backend chưa bật
function autoBackendPlugin() {
  let backendSpawned = false;
  return {
    name: 'auto-backend-plugin',
    configureServer() {
      if (backendSpawned) return;
      backendSpawned = true;
      const checkReq = http.get('http://127.0.0.1:5000/api/health', (res) => {
        // Backend đang hoạt động sẵn sàng
      });
      checkReq.on('error', () => {
        console.log('\n🚀 [Auto-Backend] Phát hiện Backend (cổng 5000) chưa chạy. Đang tự động khởi động Backend...');
        const backendPath = path.resolve(__dirname, '../backend');
        const child = spawn('node', ['src/server.js'], {
          cwd: backendPath,
          stdio: 'inherit',
          shell: true
        });
        child.on('error', (e) => console.error('Lỗi tự động khởi động Backend:', e));
        process.on('exit', () => child.kill());
      });
    }
  };
}

export default defineConfig({
  plugins: [react(), autoBackendPlugin()],
  server: {
    port: 3000,
    host: true,
    headers: {
      'Cache-Control': 'no-store, no-cache, must-revalidate',
      'Pragma': 'no-cache',
      'Expires': '0'
    },
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:5000',
        changeOrigin: true,
        secure: false
      },
      '/uploads': {
        target: 'http://127.0.0.1:5000',
        changeOrigin: true,
        secure: false
      }
    }
  },
  build: {
    target: 'esnext',
    minify: 'esbuild',
    cssMinify: true,
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          'vendor-icons': ['lucide-react'],
          'vendor-axios': ['axios']
        }
      }
    },
    chunkSizeWarningLimit: 1000
  }
});

