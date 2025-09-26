import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductItem from './ProductItem';
import PropTypes from 'prop-types';
import Header from '../../layouts/Header';
import Footer from '../../layouts/Footer';

const ProductPage = ({ title }) => {
  const [products, setProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [categories, setCategories] = useState([]);
  const [currentCategory, setCurrentCategory] = useState(null);
  const [currentBrand, setCurrentBrand] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchProducts(currentPage);
  }, [currentPage, currentCategory, currentBrand]);

  const fetchProducts = async (page) => {
    setLoading(true);
    setError(null);
    try {
      let response;
      if (currentCategory !== null) {
        response = await axios.get(`http://127.0.0.1:8000/api/product/categories/${currentCategory}/new?page=${page}`);
      } else if (currentBrand !== null) {
        response = await axios.get(`http://127.0.0.1:8000/api/products/brand/${currentBrand}?page=${page}`);
      } else {
        response = await axios.get(`http://127.0.0.1:8000/api/products?page=${page}`);
      }

      if (response.data && response.data.data) {
        setProducts(response.data.data);
        setLastPage(response.data.last_page || 1);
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

  const fetchCategories = async () => {
    try {
      const response = await axios.get('http://127.0.0.1:8000/api/product/categories');
      setCategories(response.data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const handleClickCategory = (categoryId, event) => {
    event.preventDefault();
    setCurrentCategory(categoryId);
    setCurrentPage(1);
  };

  const handleClickBrand = (brand, event) => {
    event.preventDefault();
    setCurrentBrand(brand);
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleAddToWishlist = async (productId) => {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        console.log('User not authenticated');
        return;
      }

      const response = await axios.post(
        'http://127.0.0.1:8000/api/product/wishlist',
        { productId },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      console.log('Add to wishlist response:', response.data);
    } catch (error) {
      console.error('Error adding to wishlist:', error);
    }
  };

  return (
    <div>
      <Header />
      <div className="breadcrumb-section">
        <h3 className="title">{title}</h3>
        <ul className="category-nav">
          {categories.map((category) => (
            <li key={category.id} className={category.id === currentCategory ? 'active' : ''}>
              <a onClick={(event) => handleClickCategory(category.id, event)} href="#">{category.name}</a>
            </li>
          ))}
        </ul>
      </div>
      <div className="product-section">
        {loading ? (
          <p>Loading...</p>
        ) : error ? (
          <p>{error}</p>
        ) : (
          <div className="product-grid">
            {products.map((product) => (
              <div className="product-card" key={product.id}>
                <ProductItem product={product} onAddToWishlist={handleAddToWishlist} />
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="pagination">
        {Array.from({ length: lastPage }, (_, index) => (
          <button
            key={index}
            onClick={() => handlePageChange(index + 1)}
            className={currentPage === index + 1 ? 'active' : ''}
          >
            {index + 1}
          </button>
        ))}
      </div>
      <Footer />
      
      <style jsx>{`
        .breadcrumb-section {
          background-color: #f0f4f8;
          padding: 20px;
          text-align: center;
          border-bottom: 1px solid #e0e0e0;
        }

        .breadcrumb-section .title {
          font-size: 24px;
          font-weight: bold;
          margin-bottom: 15px;
        }

        .breadcrumb-section .category-nav {
          list-style: none;
          padding: 0;
        }

        .breadcrumb-section .category-nav li {
          display: inline;
          margin: 0 15px;
        }

        .breadcrumb-section .category-nav li.active a {
          font-weight: bold;
          color: #007bff;
        }

        .product-section {
          padding: 20px;
        }

        .product-grid {
          display: flex;
          justify-content: center; /* Căn giữa các sản phẩm */
          flex-wrap: wrap; /* Để sản phẩm tự động xuống dòng khi cần */
          gap: 20px; /* Khoảng cách giữa các sản phẩm */
        }

        .product-card {
          border: 1px solid #ddd;
          border-radius: 8px;
          padding: 10px;
          text-align: center;
          background-color: #ffffff;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
          transition: transform 0.2s, box-shadow 0.2s;
          width: 250px; /* Đặt chiều rộng cụ thể cho sản phẩm */
        }

        .product-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
        }

        .pagination {
          display: flex;
          justify-content: center;
          margin: 20px 0;
        }

        .pagination button {
          margin: 0 5px;
          padding: 10px 15px;
          border: none;
          background-color: #007bff;
          color: white;
          border-radius: 5px;
          cursor: pointer;
          transition: background-color 0.3s;
        }

        .pagination button.active {
          background-color: #0056b3;
        }

        .pagination button:hover:not(.active) {
          background-color: #0056b3;
        }
      `}</style>
    </div>
  );
};

ProductPage.propTypes = {
  title: PropTypes.string.isRequired,
};

export default ProductPage;
