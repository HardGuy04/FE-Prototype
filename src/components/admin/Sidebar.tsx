'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Package, Users, ShoppingCart, Warehouse } from 'lucide-react';
import './Sidebar.css';

const menu = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Quản lý Sản phẩm', href: '/products', icon: Package },
  { name: 'Quản lý Người dùng', href: '/users', icon: Users },
  { name: 'Quản lý Đơn hàng', href: '/orders', icon: ShoppingCart },
  { name: 'Nhân viên Kho', href: '/warehouse', icon: Warehouse },
];

export default function Sidebar() {

  const pathname = usePathname();

  return (
    <aside className="sidebar">

      <div className="sidebar-logo">
        GymStore
      </div>

      <nav className="sidebar-menu">

        {menu.map((item) => {

          const Icon = item.icon;
          const isActive = pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`sidebar-item ${isActive ? "active" : ""}`}
            >
              <Icon size={20}/>
              <span>{item.name}</span>
            </Link>
          );

        })}

      </nav>

    </aside>
  );
}