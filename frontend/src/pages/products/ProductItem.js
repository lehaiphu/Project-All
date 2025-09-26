import React, { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import Spinner from 'react-bootstrap/Spinner';
import { Link } from 'react-router-dom';

const ProductItem = ({ product, onAddToWishlist, onAddToCart }) => {
  const [showQuickView, setShowQuickView] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(''); // State for message
  const [tooltip, setTooltip] = useState(''); // State for tooltip text

  const handleAddToWishlist = () => {
    if (typeof onAddToWishlist === 'function') {
      onAddToWishlist(product.id);
      showMessage('Đã thêm vào yêu thích!'); // Show success message
    } else {
      console.error('onAddToWishlist is not a function');
    }
  };

  const handleAddToCart = () => {
    if (typeof onAddToCart === 'function') {
      onAddToCart(product.id);
      showMessage('Đã thêm vào giỏ hàng!'); // Show success message
    } else {
      console.error('onAddToCart is not a function');
    }
  };

  const showMessage = (msg) => {
    setMessage(msg);
    setTimeout(() => {
      setMessage('');
    }, 3000); // Clear message after 3 seconds
  };

  const handleQuickViewOpen = () => setShowQuickView(true);
  const handleQuickViewClose = () => setShowQuickView(false);

  return (
    <div className="product" style={{ marginBottom: '60px' }}>
      <div className="product-img">
        <img src={require(`../../assets/img/${JSON.parse(product.photo)[0]}`)} alt={product.name} />
        <div className="product-label">
          {(new Date(product.sale_expires).getTime() > new Date().getTime()) && <span className="sale">-{product.sale}%</span>}
          {(new Date(product.created_at).toDateString() === new Date().toDateString()) && <span className="new">NEW</span>}
        </div>
      </div>
      <div className="product-body">
        <p className="product-category">{product.category.name}</p>
        <h3 className="product-name"><a href="#">{product.name}</a></h3>
        {
          (new Date(product.sale_expires).getTime() > new Date().getTime()) ? (
            <h4 className="product-price">{product.price - (product.price * product.sale)} VND
              <del className="product-old-price">{product.price} VND</del>
            </h4>
          ) : (
            <h4 className="product-price">{product.price} VND</h4>
          )
        }
        <div className="product-rating">
          {[...Array(5)].map((_, i) => (
            <i key={i} className={product.review >= i + 1 ? "fa fa-star" : (product.review > i && product.review < i + 1) ? "fa fa-star-half-o" : "fa fa-star-o"}></i>
          ))}
        </div>
        <div className="product-btns" style={{ display: 'flex', justifyContent: 'space-between' }}>
          <button
            className="btn"
            onMouseEnter={() => setTooltip('Yêu Thích')}
            onMouseLeave={() => setTooltip('')}
            onClick={handleAddToWishlist}
            style={{
              padding: '10px 15px',
              borderRadius: '5px',
              backgroundColor: '#f8f9fa',
              border: '1px solid #ddd',
              transition: 'all 0.3s',
              cursor: 'pointer',
              fontWeight: 'bold',
              color: '#333',
              display: 'flex',
              alignItems: 'center',
              marginRight: '10px' // Khoảng cách giữa hai nút
            }}
          >
            <i className="fa fa-heart-o" style={{ marginRight: '5px' }}></i>
            <span className="tooltipp">{tooltip}</span>
          </button>
          <Link to={`/detailProduct/${product.id}`}>
            <button
              className="btn"
              onMouseEnter={() => setTooltip('Xem')}
              onMouseLeave={() => setTooltip('')}
              style={{
                padding: '10px 15px',
                borderRadius: '5px',
                backgroundColor: '#f8f9fa',
                border: '1px solid #ddd',
                transition: 'all 0.3s',
                cursor: 'pointer',
                fontWeight: 'bold',
                color: '#333',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <i className="fa fa-eye" style={{ marginRight: '5px' }}></i>
              <span className="tooltipp">{tooltip}</span>
            </button>
          </Link>
        </div>
      </div>

      {/* Quick View Modal */}
      <Modal show={showQuickView} onHide={handleQuickViewClose} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>{product.name}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {loading ? (
            <Spinner animation="border" />
          ) : (
            <div>
              <img src={require(`../../assets/img/${JSON.parse(product.photo)[0]}`)} alt={product.name} style={{ width: '100%', height: 'auto' }} />
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <p>Category: {product.category.name}</p>
              <h4>Price: {new Date(product.sale_expires).getTime() > new Date().getTime() ? (
                <>
                  {product.price - (product.price * product.sale)} <del>${product.price} VND</del>
                </>
              ) : (
                `$${product.price}`
              )}</h4>
              <div className="product-rating">
                {[...Array(5)].map((_, i) => (
                  <i key={i} className={product.review >= i + 1 ? "fa fa-star" : (product.review > i && product.review < i + 1) ? "fa fa-star-half-o" : "fa fa-star-o"}></i>
                ))}
              </div>
              <Button variant="primary" onClick={handleAddToCart}>
                Thêm Giỏ Hàng
              </Button>
            </div>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleQuickViewClose}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Message Display */}
      {message && (
        <div style={{
          position: 'absolute',
          top: '10px',
          left: '50%',
          transform: 'translateX(-50%)',
          backgroundColor: '#28a745',
          color: 'white',
          padding: '10px',
          borderRadius: '5px',
          zIndex: 1000,
        }}>
          {message}
        </div>
      )}
    </div>
  );
};

export default ProductItem;
