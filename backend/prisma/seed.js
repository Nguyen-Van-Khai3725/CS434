/**
 * Seed script for F&B database using Prisma Client
 */
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('--- Đang khởi tạo dữ liệu mẫu cho hệ thống F&B... ---');

  // 1. Roles
  const roles = [
    { MaVaiTro: 1, TenVaiTro: 'QuanTriVien', MoTa: 'Quản trị viên toàn quyền quản lý hệ thống, menu và nhân sự' },
    { MaVaiTro: 2, TenVaiTro: 'NhanVien', MoTa: 'Nhân viên trực tiếp nhận đơn, chuẩn bị món và giao hàng' },
    { MaVaiTro: 3, TenVaiTro: 'KhachHang', MoTa: 'Khách hàng đăng ký tài khoản đặt món ăn trực tuyến' }
  ];

  for (const r of roles) {
    await prisma.vaiTro.upsert({
      where: { TenVaiTro: r.TenVaiTro },
      update: {},
      create: r
    });
  }

  // 2. Users (Admin@123, Staff@123, Customer@123)
  const passwordHash = await bcrypt.hash('Admin@123', 10);

  const admin = await prisma.nguoiDung.upsert({
    where: { Email: 'admin@fnb.vn' },
    update: {},
    create: {
      MaVaiTro: 1,
      HoVaTen: 'Huỳnh Tấn Lộc (Admin)',
      Email: 'admin@fnb.vn',
      MatKhau: passwordHash,
      SoDienThoai: '0378052448',
      TrangThaiHoatDong: 1
    }
  });

  const staffUser = await prisma.nguoiDung.upsert({
    where: { Email: 'staff@fnb.vn' },
    update: {},
    create: {
      MaVaiTro: 2,
      HoVaTen: 'Trần Tiến Đạt (Staff)',
      Email: 'staff@fnb.vn',
      MatKhau: passwordHash,
      SoDienThoai: '0905123456',
      TrangThaiHoatDong: 1
    }
  });

  const customer = await prisma.nguoiDung.upsert({
    where: { Email: 'khachhang@fnb.vn' },
    update: {},
    create: {
      MaVaiTro: 3,
      HoVaTen: 'Nguyễn Văn Khách (User)',
      Email: 'khachhang@fnb.vn',
      MatKhau: passwordHash,
      SoDienThoai: '0912345678',
      TrangThaiHoatDong: 1
    }
  });

  // 3. Address
  await prisma.diaChiGiaoHang.createMany({
    data: [
      {
        MaNguoiDung: customer.MaNguoiDung,
        TenNguoiNhan: 'Nguyễn Văn Khách',
        SoDienThoaiNhan: '0912345678',
        DiaChiChiTiet: 'Số 254 Nguyễn Văn Linh',
        PhuongXa: 'Thạc Gián',
        QuanHuyen: 'Thanh Khê',
        TinhThanhPho: 'Đà Nẵng',
        LaDiaChiMacDinh: 1
      }
    ],
    skipDuplicates: true
  });

  // 4. Staff Info
  await prisma.nhanVien.upsert({
    where: { MaNguoiDung: staffUser.MaNguoiDung },
    update: {},
    create: {
      MaNguoiDung: staffUser.MaNguoiDung,
      ChucVu: 'Pha chế & Quản lý ca',
      LuongCoBan: 6500000.00,
      NgayVaoLam: new Date('2026-09-01')
    }
  });

  console.log('--- Khởi tạo dữ liệu mẫu thành công! ---');
}

main()
  .catch((e) => {
    console.error('Lỗi khởi tạo seed data:', e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

