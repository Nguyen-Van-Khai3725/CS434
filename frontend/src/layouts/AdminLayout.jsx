import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Utensils,
  FolderTree,
  Users,
  CalendarCheck,
  CircleDollarSign,
  ArrowLeft,
  ShieldCheck
} from 'lucide-react';

export default function AdminLayout({ children, onSwitchRole }) {
  const location = useLocation();

  const navItems = [
    { label: 'Thống kê tổng quan', path: '/admin', icon: LayoutDashboard },
    { label: 'Quản lý danh mục', path: '/admin/categories', icon: FolderTree },
    { label: 'Quản lý sản phẩm', path: '/admin/products', icon: Utensils },
    { label: 'Nhân sự & Chấm công', path: '/admin/staff', icon: Users },
    { label: 'Bảng lương nhân viên', path: '/admin/payroll', icon: CircleDollarSign },
  ];

  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col shrink-0">
        <div className="p-6 border-b border-slate-800 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-500 text-white flex items-center justify-center font-bold">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-white font-bold text-sm tracking-wide">F&B Admin Portal</h1>
            <span className="text-[11px] text-slate-400">Hệ Thống Quản Trị</span>
          </div>
        </div>

        <nav className="p-4 space-y-1.5 flex-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Return to Customer Portal */}
        <div className="p-4 border-t border-slate-800">
          <button
            onClick={() => onSwitchRole('KhachHang')}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Về Cổng Khách Hàng
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-16 bg-white border-b border-gray-200 px-6 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span>Trang quản trị</span>
            <span>/</span>
            <span className="font-semibold text-gray-900 capitalize">
              {location.pathname.replace('/admin', '') || 'Tổng quan'}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1 rounded-full font-bold">
              Quyền: Quản Trị Viên (Admin)
            </span>
            <div className="w-8 h-8 rounded-full bg-emerald-600 text-white font-bold flex items-center justify-center text-xs">
              AD
            </div>
          </div>
        </header>

        <main className="flex-1 p-6 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
