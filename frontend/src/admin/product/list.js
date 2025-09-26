import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { Button, Modal, Pagination, Form } from 'react-bootstrap';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [productIdToDelete, setProductIdToDelete] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchProducts(currentPage);
  }, [currentPage]);

  useEffect(() => {
    if (searchTerm) {
      fetchProducts(1);
    } else {
      fetchProducts(currentPage);
    }
  }, [searchTerm]);

  const fetchProducts = async (page) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`http://127.0.0.1:8000/api/products?page=${page}&search=${searchTerm}`);
      if (response.data && response.data.data) {
        setProducts(response.data.data);
        setTotalPages(response.data.last_page);
      } else {
        throw new Error('Invalid response structure');
      }
    } catch (error) {
      setError('Error fetching products: ' + error.message);
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const deleteProduct = async (productId) => {
    const token = localStorage.getItem('token');
    try {
      await axios.delete(`http://127.0.0.1:8000/api/product/${productId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProducts(products.filter((product) => product.id !== productId));
      handleCloseDeleteModal();
    } catch (error) {
      console.error('Error deleting product:', error);
    }
  };

  const handleShowDeleteModal = (productId) => {
    setProductIdToDelete(productId);
    setShowDeleteModal(true);
  };

  const handleCloseDeleteModal = () => {
    setShowDeleteModal(false);
    setProductIdToDelete(null);
  };

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="product-list-page">
      <h1>Product List</h1>
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="container">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <Form inline className="d-flex">
            <Form.Control
              type="text"
              placeholder="Tìm kiếm sản phẩm..."
              value={searchTerm}
              onChange={handleSearchChange}
              className="me-2"
            />
          </Form>
          <Link to="/admin/product/create" className="btn btn-outline-success">
            Add Product
          </Link>
        </div>
        
        <div className="row">
          <div className="col-12">
            <div className="card card-body">
              <div className="table-responsive">
                <table className="table table-bordered mb-0 text-center">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Description</th>
                      <th>Price</th>
                      <th>Image</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProducts.length > 0 ? (
                      filteredProducts.map((product) => (
                        <tr key={product.id}>
                          <td>{product.name}</td>
                          <td>{product.description}</td>
                          <td>{product.price}</td>
                          <td>
                            <img width="50px" src={`../../img/${JSON.parse(product.photo)[0]}`} alt={JSON.parse(product.photo)[0]} />
                          </td>
                          <td>
                            <Link to={`/admin/product/edit/${product.id}`} className='btn btn-outline-primary me-2'>
                              Edit
                            </Link>
                            <Button variant="outline-danger" onClick={() => handleShowDeleteModal(product.id)}>
                              Delete
                            </Button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="5">No products found</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        <div className="d-flex justify-content-center my-4">
          <Pagination>
            {[...Array(totalPages)].map((_, index) => (
              <Pagination.Item
                key={index}
                active={index + 1 === currentPage}
                onClick={() => handlePageChange(index + 1)}
              >
                {index + 1}
              </Pagination.Item>
            ))}
          </Pagination>
        </div>

        <div className="d-flex justify-content-center mb-4">
          <Button variant="outline-secondary" onClick={() => navigate('/admin')}>
            Back to Dashboard
          </Button>
        </div>

        <Modal show={showDeleteModal} onHide={handleCloseDeleteModal}>
          <Modal.Header closeButton>
            <Modal.Title>Confirm Delete Product</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <p>Bạn có chắc chắn muốn xóa sản phẩm này không?</p>
            <p className="text-danger">Hành động này không thể hoàn tác!</p>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="outline-secondary" onClick={handleCloseDeleteModal}>
              Hủy
            </Button>
            <Button variant="outline-danger" onClick={() => deleteProduct(productIdToDelete)}>
              Xóa
            </Button>
          </Modal.Footer>
        </Modal>
      </div>
    </div>
  );
};

export default ProductList;
