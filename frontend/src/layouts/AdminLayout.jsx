import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Utensils,
  FolderTree,
  Users,
  CircleDollarSign,
  LogOut,
  ShieldCheck,
  Eye,
  ShoppingBag,
  Bell
} from 'lucide-react';

export default function AdminLayout({
  children,
  currentUser,
  onLogout,
  activeAdminTab,
  setActiveAdminTab
}) {
  const location = useLocation();

  const navTabs = [
    { id: 'overview', label: 'Thống Kê Tổng Quan', icon: LayoutDashboard },
    { id: 'products', label: 'Quản Lý Món Ăn', icon: Utensils },
    { id: 'categories', label: 'Quản Lý Danh Mục', icon: FolderTree },
    { id: 'orders', label: 'Tất Cả Đơn Đặt Hàng', icon: ShoppingBag },
    { id: 'payroll', label: 'Nhân Sự & Bảng Lương', icon: CircleDollarSign },
  ];

  return (
    <div className="min-h-screen flex bg-slate-100/80">
      
      {/* Dark Sidebar */}
      <aside className="w-72 bg-slate-900 text-slate-300 flex flex-col shrink-0 border-r border-slate-800 shadow-xl">
        
        {/* Brand */}
        <div className="p-6 border-b border-slate-800/80 flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 text-white flex items-center justify-center font-black shadow-lg shadow-emerald-500/20">
            <ShieldCheck className="w-5 h-5 stroke-[2.3]" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h1 className="text-white font-black text-base tracking-tight">Admin Suite</h1>
              <span className="text-[10px] font-black uppercase px-1.5 py-0.5 rounded-md bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                ROOT
              </span>
            </div>
            <span className="text-[11px] text-slate-400 font-medium">F&B Store CS403C</span>
          </div>
        </div>

        {/* Current Admin User Identity Card */}
        <div className="p-4 mx-4 my-4 rounded-2xl bg-slate-800/60 border border-slate-700/60 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-white flex items-center justify-center font-bold text-xs shadow-md">
            AD
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-xs font-bold text-white truncate">
              {currentUser?.name || 'Huỳnh Tấn Lộc (Admin)'}
            </div>
            <span className="inline-block text-[10px] text-emerald-400 font-semibold truncate">
              {currentUser?.email || 'admin@fnb.vn'}
            </span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="px-4 space-y-1.5 flex-1">
          <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider px-3 mb-2">
            Phân Hệ Quản Trị
          </div>
          {navTabs.map((item) => {
            const Icon = item.icon;
            const isActive = activeAdminTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveAdminTab(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-2xl text-xs font-bold transition-all text-left ${
                  isActive
                    ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg shadow-emerald-600/25'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <Icon className="w-4 h-4 stroke-[2.2]" />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Footer actions */}
        <div className="p-4 border-t border-slate-800/80 space-y-2">
          <Link
            to="/"
            className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700/80 text-xs font-bold text-slate-300 hover:text-white transition-colors"
          >
            <Eye className="w-4 h-4 text-amber-400" />
            Xem Giao Diện Khách Hàng
          </Link>

          <button
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-xs font-bold text-rose-400 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Đăng Xuất Admin
          </button>
        </div>

      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        
        {/* Topbar */}
        <header className="h-20 bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-8 flex items-center justify-between shrink-0">
          <div>
            <h2 className="text-xl font-black text-slate-900 tracking-tight">
              {navTabs.find(t => t.id === activeAdminTab)?.label || 'Bảng Quản Trị'}
            </h2>
            <p className="text-xs text-slate-400 font-medium mt-0.5">
              Hệ thống vận hành cơ sở dữ liệu MySQL 8.0 & 21 Bảng dữ liệu chuẩn 3NF
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="px-3.5 py-1.5 rounded-full text-xs font-black bg-emerald-50 text-emerald-700 border border-emerald-200 shadow-xs flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Quyền: Quản Trị Viên (Admin)
            </span>

            <div className="w-10 h-10 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-slate-200 transition-colors cursor-pointer">
              <Bell className="w-4 h-4" />
            </div>
          </div>
        </header>

        {/* Dynamic Admin Body */}
        <main className="flex-1 p-8 overflow-y-auto">
          {children}
        </main>
      </div>

    </div>
  );
}
