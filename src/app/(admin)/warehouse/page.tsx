'use client';
import { useState, useEffect } from 'react';
import { dummyOrders } from '@/lib/dummyData';
import './warehouse.css';

export default function WarehousePage() {

const [orders, setOrders] = useState(
dummyOrders.filter(o => o.status === 'confirmed')
);

const [shippingCode, setShippingCode] = useState<{ [key: string]: string }>(() => {
const saved = localStorage.getItem('warehouse_shippingCode');
return saved ? JSON.parse(saved) : {};
});

const [workerId, setWorkerId] = useState<{ [key: string]: string }>(() => {
const saved = localStorage.getItem('warehouse_workerId');
return saved ? JSON.parse(saved) : {};
});

/* ===== TRẠNG THÁI ĐÃ GIAO ===== */

const [delivered, setDelivered] = useState<{ [key: string]: boolean }>(() => {
const saved = localStorage.getItem('warehouse_delivered');
return saved ? JSON.parse(saved) : {};
});

/* ===== PAGINATION ===== */

const [currentPage, setCurrentPage] = useState(() => {
const saved = localStorage.getItem('warehouse_currentPage');
return saved ? Number(saved) : 1;
});

const [pageSize, setPageSize] = useState(() => {
const saved = localStorage.getItem('warehouse_pageSize');
return saved ? Number(saved) : 10;
});

/* ===== SAVE LOCAL STORAGE ===== */

useEffect(() => {
localStorage.setItem('warehouse_shippingCode', JSON.stringify(shippingCode));
}, [shippingCode]);

useEffect(() => {
localStorage.setItem('warehouse_workerId', JSON.stringify(workerId));
}, [workerId]);

useEffect(() => {
localStorage.setItem('warehouse_delivered', JSON.stringify(delivered));
}, [delivered]);

useEffect(() => {
localStorage.setItem('warehouse_currentPage', String(currentPage));
}, [currentPage]);

useEffect(() => {
localStorage.setItem('warehouse_pageSize', String(pageSize));
}, [pageSize]);

/* ===== GIAO ĐƠN ===== */

const markDelivered = (id: string) => {
setDelivered(prev => ({
...prev,
[id]: true
}));


alert(
  `Đơn ${id} đã giao cho ĐVVC!\n` +
  `Mã vận đơn: ${shippingCode[id]}\n` +
  `Nhân viên: ${workerId[id] || 'Chưa nhập'}`
);


};

const isReady = (id: string) => !!shippingCode[id] && !!workerId[id];

/* ===== PAGINATION LOGIC ===== */

const totalPages = Math.ceil(orders.length / pageSize);

const paginated = orders.slice(
(currentPage - 1) * pageSize,
currentPage * pageSize
);

useEffect(() => {
if (currentPage > totalPages && totalPages > 0) {
setCurrentPage(totalPages);
}
}, [orders.length, totalPages, currentPage]);

const handlePageSizeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
const newSize = Number(e.target.value);
setPageSize(newSize);
setCurrentPage(1);
};

return (


<div className="p-6">

  <h1 className="text-3xl font-bold mb-6">
    Nhận phiếu xuất kho & Giao ĐVVC
  </h1>

  <div className="grid gap-6">

    {paginated.map(o => (

      <div
        key={o.id}
        className="bg-white rounded-3xl p-6 shadow flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
      >

        <div className="flex-1">

          <div className="font-mono text-xl font-semibold mb-1">
            Đơn hàng: {o.id}
          </div>

          <div className="text-gray-600">
            Khách: {o.customer} – {o.totalAmount.toLocaleString('vi-VN')}đ
          </div>

        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 w-full md:w-auto">

          <input
            type="text"
            placeholder="Nhập mã vận đơn"
            value={shippingCode[o.id] || ''}
            onChange={e =>
              setShippingCode(prev => ({
                ...prev,
                [o.id]: e.target.value.trim()
              }))
            }
            className="border border-gray-300 rounded-2xl px-5 py-3 w-full sm:w-56 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200"
          />

          <input
            type="text"
            placeholder="Nhân viên kho"
            value={workerId[o.id] || ''}
            onChange={e =>
              setWorkerId(prev => ({
                ...prev,
                [o.id]: e.target.value.trim()
              }))
            }
            className="border border-gray-300 rounded-2xl px-5 py-3 w-full sm:w-44 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200"
          />

          <button
            onClick={() => markDelivered(o.id)}
            disabled={!isReady(o.id) || delivered[o.id]}
            className={`px-8 py-3 rounded-2xl font-medium text-white min-w-[180px] text-center transition-colors
            ${
              delivered[o.id]
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-emerald-600 hover:bg-emerald-700'
            }`}
          >
            {delivered[o.id]
              ? 'Đã giao cho ĐVVC'
              : 'Giao cho ĐVVC'}
          </button>

        </div>

      </div>

    ))}

  </div>

  {orders.length === 0 && (
    <div className="text-center py-12 text-gray-500">
      Hiện tại không có đơn hàng nào chờ giao.
    </div>
  )}

  {/* ===== PAGINATION ===== */}

  {orders.length > 0 && (

    <div className="pagination mt-8 flex flex-col sm:flex-row justify-between items-center gap-4">

      <div className="pagination-info text-gray-600">
        Trang <strong>{currentPage}</strong> / <strong>{totalPages}</strong>
        &nbsp;·&nbsp;
        Tổng <strong>{orders.length}</strong> đơn hàng
      </div>

      <div className="pagination-controls flex items-center gap-2 flex-wrap">

        <button
          onClick={() => setCurrentPage(1)}
          disabled={currentPage === 1}
          className="px-3 py-2 border rounded disabled:opacity-40"
        >
          ««
        </button>

        <button
          onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
          disabled={currentPage === 1}
          className="px-3 py-2 border rounded disabled:opacity-40"
        >
          ‹
        </button>

        {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (

          <button
            key={page}
            onClick={() => setCurrentPage(page)}
            className={`px-4 py-2 border rounded font-medium ${
              currentPage === page
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            {page}
          </button>

        ))}

        <button
          onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
          disabled={currentPage === totalPages}
          className="px-3 py-2 border rounded disabled:opacity-40"
        >
          ›
        </button>

        <button
          onClick={() => setCurrentPage(totalPages)}
          disabled={currentPage === totalPages}
          className="px-3 py-2 border rounded disabled:opacity-40"
        >
          »»
        </button>

      </div>

      <div className="pagination-size flex items-center gap-3">

        <label className="text-gray-600">
          Bản ghi/trang:
        </label>

        <select
          value={pageSize}
          onChange={handlePageSizeChange}
          className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-blue-600"
        >
          <option value={10}>10</option>
          <option value={20}>20</option>
          <option value={30}>30</option>
          <option value={40}>40</option>
          <option value={50}>50</option>
        </select>

      </div>

    </div>

  )}

</div>


);
}
