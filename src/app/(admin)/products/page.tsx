'use client';

import { useState, useEffect } from 'react';
import { dummyProducts } from '@/lib/dummyData';
import ProductForm from '@/components/admin/ProductForm';
import './products.css';

export default function ProductsPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);

  // Search inputs
  const [nameInput, setNameInput] = useState('');
  const [priceInput, setPriceInput] = useState('');
  const [stockInput, setStockInput] = useState('');
  const [categoryInput, setCategoryInput] = useState('');
  const [search, setSearch] = useState({ name: '', price: '', stock: '', category: '' });

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  useEffect(() => {
    const savedProducts = localStorage.getItem("products");
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    } else {
      setProducts(dummyProducts);
    }
  }, []);

  useEffect(() => {
    if (products.length > 0) {
      localStorage.setItem("products", JSON.stringify(products));
    }
  }, [products]);

  const handleDelete = (id: number | string) => {
    if (!confirm("Bạn có chắc muốn xóa sản phẩm này?")) return;
    const updated = products.filter(p => p.id !== id);
    setProducts(updated);
  };

  const handleAddProduct = () => {
    setEditingProduct(null);
    setShowForm(true);
  };

  const handleEditProduct = (product: any) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  const handleSaveProduct = (newProduct: any) => {
    if (editingProduct) {
      const updated = products.map(p =>
        p.id === editingProduct.id ? { ...newProduct, id: editingProduct.id } : p
      );
      setProducts(updated);
    } else {
      const newData = [...products, { ...newProduct, id: Date.now() }];
      setProducts(newData);
    }
    setShowForm(false);
  };

  const handleSearch = () => {
    setSearch({ name: nameInput, price: priceInput, stock: stockInput, category: categoryInput });
    setCurrentPage(1); // reset về trang 1 khi search
  };

  const filteredProducts = products.filter(product => {
    const matchName = !search.name || product.name.toLowerCase().includes(search.name.toLowerCase());
    const matchPrice = !search.price || product.price.toString().includes(search.price);
    const matchStock = !search.stock || product.stock.toString().includes(search.stock);
    const matchCategory = !search.category || product.category === search.category;
    return matchName && matchPrice && matchStock && matchCategory;
  });

  // Pagination logic
  const totalPages = Math.ceil(filteredProducts.length / pageSize);
  const paginatedProducts = filteredProducts.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const handlePageSizeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setPageSize(Number(e.target.value));
    setCurrentPage(1);
  };

  return (
    <div className="products-page">
      {/* HEADER */}
      <div className="products-header">
        <h1>Quản lý Sản phẩm</h1>
        <button className="add-btn" onClick={handleAddProduct}>
          + Thêm sản phẩm
        </button>
      </div>

      {/* SEARCH BAR */}
      <div className="search-bar">
        <input
          type="text"
          placeholder="Tên sản phẩm"
          value={nameInput}
          onChange={(e) => setNameInput(e.target.value)}
        />
        <input
          type="number"
          placeholder="Giá"
          value={priceInput}
          onChange={(e) => setPriceInput(e.target.value)}
        />
        <input
          type="number"
          placeholder="Tồn kho"
          value={stockInput}
          onChange={(e) => setStockInput(e.target.value)}
        />
        <select value={categoryInput} onChange={(e) => setCategoryInput(e.target.value)}>
          <option value="">Tất cả danh mục</option>
          <option value="Thực phẩm">Thực phẩm</option>
          <option value="Phụ kiện">Phụ kiện</option>
        </select>
        <button className="search-btn" onClick={handleSearch}>
          Tìm kiếm
        </button>
      </div>

      {/* TABLE */}
      <div className="table-wrapper">
        <table className="products-table">
          <thead>
            <tr >
              <th>Ảnh</th>
              <th>Sản phẩm</th>
              <th>Giá</th>
              <th>Tồn kho</th>
              <th>Danh mục</th>
              <th style={{ textAlign: "center" }}>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {paginatedProducts.map(product => (
              <tr key={product.id}>
                <td>
                  <img
                    src={product.image || "/no-image.png"}
                    className="product-image"
                    alt={product.name}
                  />
                </td>
                <td className="product-name">{product.name}</td>
                <td className="product-price">{product.price.toLocaleString()}đ</td>
                <td className="product-stock">{product.stock}</td>
                <td>
                  <span className="product-category">
                    {product.category || "Chưa phân loại"}
                  </span>
                </td>
                <td>
                  <div className="action-buttons">
                    <button className="edit-btn" onClick={() => handleEditProduct(product)}>Sửa</button>
                    <button className="delete-btn" onClick={() => handleDelete(product.id)}>Xóa</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      <div className="pagination">
        <div className="pagination-info">
          Trang <strong>{currentPage}</strong> / <strong>{totalPages}</strong>
          &nbsp;·&nbsp; Tổng <strong>{filteredProducts.length}</strong> sản phẩm
        </div>

        <div className="pagination-controls">
          <button onClick={() => setCurrentPage(1)} disabled={currentPage === 1}>««</button>
          <button onClick={() => setCurrentPage(p => p - 1)} disabled={currentPage === 1}>‹</button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={currentPage === page ? 'active' : ''}
            >
              {page}
            </button>
          ))}

          <button onClick={() => setCurrentPage(p => p + 1)} disabled={currentPage === totalPages}>›</button>
          <button onClick={() => setCurrentPage(totalPages)} disabled={currentPage === totalPages}>»»</button>
        </div>

        <div className="pagination-size">
          <label>Bản ghi/trang:</label>
          <select value={pageSize} onChange={handlePageSizeChange}>
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={30}>30</option>
            <option value={40}>40</option>
            <option value={50}>50</option>
          </select>
        </div>
      </div>

      {/* MODAL */}
      {showForm && (
        <div className="modal-overlay" onClick={() => setShowForm(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <ProductForm
              product={editingProduct}
              onClose={() => setShowForm(false)}
              onSave={handleSaveProduct}
            />
          </div>
        </div>
      )}
    </div>
  );
}