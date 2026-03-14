'use client';

import { useState, useEffect } from 'react';
import { dummyUsers } from '@/lib/dummyData';
import LockUserModal from '@/components/admin/modals/LockUserModal';
import AddStaffModal from '@/components/admin/modals/AddStaffModal';
import "./users.css";
const STORAGE_KEY = 'admin_users_list';
const PAGE_KEY = 'admin_users_currentPage';
const SIZE_KEY = 'admin_users_pageSize';

export default function UsersPage() {

  const [users, setUsers] = useState<any[]>(dummyUsers);
  const [selectedUser, setSelectedUser] = useState<any>(null);

  const [showLockModal, setShowLockModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [isResetting, setIsResetting] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Load dữ liệu từ localStorage
  useEffect(() => {
    const savedUsers = localStorage.getItem(STORAGE_KEY);
    const savedPage = localStorage.getItem(PAGE_KEY);
    const savedSize = localStorage.getItem(SIZE_KEY);

    if (savedUsers) {
      try {
        setUsers(JSON.parse(savedUsers));
      } catch {
        setUsers(dummyUsers);
      }
    }

    if (savedPage) setCurrentPage(Number(savedPage));
    if (savedSize) setPageSize(Number(savedSize));
  }, []);

  // Save users
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
  }, [users]);

  // Save currentPage
  useEffect(() => {
    localStorage.setItem(PAGE_KEY, String(currentPage));
  }, [currentPage]);

  // Save pageSize
  useEffect(() => {
    localStorage.setItem(SIZE_KEY, String(pageSize));
  }, [pageSize]);

  const toggleLock = (id: string) => {
    setUsers(prev =>
      prev.map(u =>
        u.id === id ? { ...u, isActive: !u.isActive } : u
      )
    );

    setShowLockModal(false);
    setSelectedUser(null);
  };

  // Pagination
  const totalPages = Math.ceil(users.length / pageSize);
  const paginated = users.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  // Bảo vệ currentPage hợp lệ
  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(totalPages);
    }
    if (currentPage < 1) {
      setCurrentPage(1);
    }
  }, [users.length, totalPages, currentPage]);

  const handlePageSizeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newSize = Number(e.target.value);
    setPageSize(newSize);
    setCurrentPage(1);
  };

  const resetUsersData = () => {

    if (!window.confirm('Bạn có chắc muốn reset toàn bộ danh sách người dùng?'))
      return;

    setIsResetting(true);

    setTimeout(() => {
      setUsers(dummyUsers);
      setCurrentPage(1);
      setPageSize(10);

      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(PAGE_KEY);
      localStorage.removeItem(SIZE_KEY);

      setIsResetting(false);
    }, 300);
  };

  // Render pagination numbers
  const renderPageNumbers = () => {

    const pages: JSX.Element[] = [];
    const maxVisible = 7;

    if (totalPages <= maxVisible) {

      for (let p = 1; p <= totalPages; p++) {
        pages.push(
          <button
            key={p}
            onClick={() => setCurrentPage(p)}
            className={`px-4 py-2 border rounded font-medium min-w-[40px] ${
              currentPage === p
                ? 'bg-blue-600 text-white border-blue-600'
                : 'hover:bg-gray-100 border-gray-300'
            }`}
          >
            {p}
          </button>
        );
      }

    } else {

      let start = Math.max(1, currentPage - 3);
      let end = Math.min(totalPages, start + maxVisible - 1);

      if (start > 1) {
        pages.push(
          <button
            key={1}
            onClick={() => setCurrentPage(1)}
            className="px-4 py-2 border rounded border-gray-300"
          >
            1
          </button>
        );

        pages.push(<span key="start">...</span>);
      }

      for (let p = start; p <= end; p++) {
        pages.push(
          <button
            key={p}
            onClick={() => setCurrentPage(p)}
            className={`px-4 py-2 border rounded font-medium ${
              currentPage === p
                ? 'bg-blue-600 text-white border-blue-600'
                : 'hover:bg-gray-100 border-gray-300'
            }`}
          >
            {p}
          </button>
        );
      }

      if (end < totalPages) {
        pages.push(<span key="end">...</span>);

        pages.push(
          <button
            key={totalPages}
            onClick={() => setCurrentPage(totalPages)}
            className="px-4 py-2 border rounded border-gray-300"
          >
            {totalPages}
          </button>
        );
      }
    }

    return pages;
  };

  return (

    <div className="p-6 max-w-7xl mx-auto">

      <div className="flex justify-between items-center mb-6">

        <h1 className="text-3xl font-bold">Quản lý Người dùng</h1>

        <div className="flex gap-3">

          <button
            onClick={() => setShowAddModal(true)}
            className="butonadd"
          >
            + Thêm nhân viên
          </button>

          <button
            onClick={resetUsersData}
            disabled={isResetting}
            className="butonadd"
          >
            {isResetting ? 'Đang reset...' : 'Reset dữ liệu'}
          </button>

        </div>

      </div>

      <div className="bg-white rounded-xl overflow-hidden shadow border">

        <table className="w-full text-sm">

          <thead className="bg-gray-100">
            <tr>
              <th className="p-4 text-left">Họ tên</th>
              <th className="p-4 text-left">Email</th>
              <th className="p-4 text-left">Mật khẩu</th>
              <th className="p-4 text-left">Vai trò</th>
              <th className="p-4 text-center">Trạng thái</th>
              <th className="p-4 text-center">Thao tác</th>
            </tr>
          </thead>

          <tbody>

            {paginated.map(u => (

              <tr key={u.id} className="border-t hover:bg-gray-50">

                <td className="p-4">
                  {u.firstName} {u.lastName}
                </td>

                <td className="p-4">{u.email}</td>

                <td className="p-4 text-xs font-mono">
                  {u.password}
                </td>

                <td className="p-4">{u.role}</td>

                <td className="p-4 text-center">
                  <span
                    className={`px-3 py-1 rounded-full text-xs ${
                      u.isActive
                        ? 'bg-green-100 text-green-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {u.isActive ? 'Hoạt động' : 'Đã khóa'}
                  </span>
                </td>

                <td className="p-4 text-center">

                  <button
                    onClick={() => {
                      setSelectedUser(u);
                      setShowLockModal(true);
                    }}
                    className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs"
                  >
                    {u.isActive ? 'Khóa' : 'Mở khóa'}
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      {/* Pagination */}

      <div className="mt-6 flex justify-between items-center">

        <div>
          Trang {currentPage} / {totalPages}
        </div>

        <div className="flex gap-2">

          <button
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            className="px-3 py-1 border rounded"
          >
            ‹
          </button>

          {renderPageNumbers()}

          <button
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            className="px-3 py-1 border rounded"
          >
            ›
          </button>

        </div>

        <select
          value={pageSize}
          onChange={handlePageSizeChange}
          className="border px-2 py-1 rounded"
        >
          <option value={10}>10</option>
          <option value={20}>20</option>
          <option value={30}>30</option>
          <option value={50}>50</option>
        </select>

      </div>

      {showLockModal && selectedUser && (

        <LockUserModal
          user={selectedUser}
          onClose={() => {
            setShowLockModal(false);
            setSelectedUser(null);
          }}
          onConfirm={() => toggleLock(selectedUser.id)}
        />

      )}

      {showAddModal && (

        <AddStaffModal
          onClose={() => setShowAddModal(false)}
          onSave={(newStaff) => {

            setUsers(prev => [
              ...prev,
              {
                ...newStaff,
                id: Date.now().toString(),
                isActive: true
              }
            ]);

            setCurrentPage(1);
            setShowAddModal(false);

          }}
        />

      )}

    </div>

  );
}