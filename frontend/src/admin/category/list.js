import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { Button, Modal, Spinner, Alert } from 'react-bootstrap';

const CategoryList = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [categoryIdToDelete, setCategoryIdToDelete] = useState(null);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [searchTerm, setSearchTerm] = useState(''); // Trạng thái tìm kiếm

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    setLoading(true);
    setError(null);
    setSuccessMessage(null);
    try {
      const response = await axios.get('http://127.0.0.1:8000/api/product/categories');
      if (response.data) {
        setCategories(response.data);
      } else {
        throw new Error('Invalid response structure');
      }
    } catch (error) {
      setError('Error fetching categories: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const addCategory = async (e) => {
    e.preventDefault();
    if (!newCategoryName) return; // Ngăn không cho thêm danh mục trống
    try {
      const response = await axios.post('http://127.0.0.1:8000/api/categories', {
        name: newCategoryName,
      });
      setCategories([...categories, response.data]); // Thêm danh mục mới vào danh sách
      setSuccessMessage('Danh mục đã được tạo thành công!');
      setNewCategoryName(''); // Reset input
    } catch (err) {
      setError('Đã xảy ra lỗi! Vui lòng thử lại.');
      setSuccessMessage('');
    }
  };

  const deleteCategory = async (categoryId) => {
    try {
      await axios.delete(`http://127.0.0.1:8000/api/product/categories/${categoryId}`);
      setCategories(categories.filter(category => category.id !== categoryId));
      setSuccessMessage('Danh mục đã được xóa thành công.');
      handleCloseDeleteModal();
    } catch (error) {
      setError('Lỗi khi xóa danh mục: ' + error.message);
    }
  };

  const handleShowDeleteModal = (categoryId) => {
    setCategoryIdToDelete(categoryId);
    setShowDeleteModal(true);
  };

  const handleCloseDeleteModal = () => {
    setShowDeleteModal(false);
    setCategoryIdToDelete(null);
  };

  // Hàm lọc danh mục theo từ khóa tìm kiếm
  const filteredCategories = categories.filter(category =>
    category.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container mt-5">
      <h1 className="mb-4 text-center" style={{ color: '#333' }}>Danh sách danh mục</h1>
      <form onSubmit={addCategory} className="mb-4 d-flex justify-content-center">
        <input
          type="text"
          value={newCategoryName}
          onChange={(e) => setNewCategoryName(e.target.value)}
          placeholder="Tên danh mục"
          required
          className="form-control me-2"
        />
        <Button type="submit" className="btn btn-primary">Thêm danh mục</Button>
      </form>

      {/* Ô tìm kiếm */}
      <div className="mb-4 d-flex justify-content-center">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Tìm kiếm danh mục"
          className="form-control me-2"
        />
      </div>

      {loading && (
        <div className="text-center">
          <Spinner animation="border" />
        </div>
      )}
      {error && (
        <Alert variant="danger">
          {error}
        </Alert>
      )}
      {successMessage && (
        <Alert variant="success">
          {successMessage}
        </Alert>
      )}
      <div className="card">
        <div className="card-body">
          <div className="table-responsive">
            <table className="table table-bordered mb-0 text-center">
              <thead className="table-light">
                <tr>
                  <th>Tên danh mục</th>
                  <th>Hành động</th>
                </tr>
              </thead>
              <tbody>
                {filteredCategories.length > 0 ? (
                  filteredCategories.map((category) => (
                    <tr key={category.id}>
                      <td>{category.name}</td>
                      <td>
                        <Link to={`/admin/categories/edit/${category.id}`} className="btn btn-success me-2">
                          Sửa
                        </Link>
                        <Button variant="danger" onClick={() => handleShowDeleteModal(category.id)}>
                          Xóa
                        </Button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="2">Không có danh mục nào</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <Modal show={showDeleteModal} onHide={handleCloseDeleteModal}>
        <Modal.Header closeButton>
          <Modal.Title>Xác nhận Xóa danh mục</Modal.Title>
        </Modal.Header>
        <Modal.Body>Bạn có chắc chắn muốn xóa danh mục này?</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseDeleteModal}>
            Quay lại
          </Button>
          <Button variant="danger" onClick={() => deleteCategory(categoryIdToDelete)}>
            Xóa
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default CategoryList;
