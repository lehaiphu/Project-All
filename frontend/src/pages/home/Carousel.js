import React, { Component } from 'react';
import axios from 'axios';
import Slider from 'react-slick';
import Spinner from 'react-bootstrap/Spinner';
import Button from 'react-bootstrap/Button';
import { connect } from 'react-redux';
import { Link } from 'react-router-dom';


class Carousel extends Component {
  constructor(props) {
    super(props);

    this.state = {
      loading: true,
      currentCategory: 1,
      categories: [],
      products: [],
    };

    this.handleClick = this.handleClick.bind(this);
    this.handleWishlist = this.handleWishlist.bind(this);
    this.handleAddToCart = this.handleAddToCart.bind(this);
  }

  componentDidMount() {
    this.getCategories();
    this.getProducts(1);
  }

  getCategories() {
    axios
      .get('http://localhost:8000/api/product/categories')
      .then((response) => {
        this.setState({
          categories: response.data,
        });
      })
      .catch((error) => {
        console.log(error);
      });
  }

  handleWishlist(e) {
    if (!localStorage.getItem('token')) {
      this.props.showLogin();
    } else {
      axios
        .post(
          'http://localhost:8000/api/product/wishlist',
          { productId: e.target.id },
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem('token')}`,
            },
          }
        )
        .then((response) => {
          if (response.status === 200) {
            this.props.updateWishlistCount(response.data);
            this.props.showToast('Đã Thêm Vào Trang Yêu Thích!');
          }
        })
        .catch((error) => {
          this.props.showToast('Product is already in the wishlist!');
        });
    }
  }

  handleClick(e) {
    const id = e.target.id;

    if (
      e.target.className === 'add-to-cart-btn' ||
      e.target.className.includes('fa-shopping-cart')
    ) {
      this.handleAddToCart(e);
    } else if (
      e.target.className === 'quick-view'
    ) {
      this.props.showQuickView(id);
    } else {
      e.preventDefault();
      this.getProducts(id);
      this.setState({ currentCategory: id });
    }
  }

  handleAddToCart(e) {
    const id = e.target.id;
    console.log('Add To Cart Clicked', id);
    this.props.showQuickView(id);
  }
handleDelete(e) {
    const id = parseInt(e.target.id);

    if (this.state.userId) {
        // For logged-in users
        axios.delete(`http://127.0.0.1:8000/api/product/cart-list/${id}`, {
            headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
        }).then(response => {
            if (response.status === 200) {
                // Update the cart state after deletion
                let updatedCartList = this.state.cartList.filter(item => item.id !== id);
                let updatedSelectedList = this.state.selectedList.filter(item => item !== id);

                this.setState({
                    cartList: updatedCartList,
                    selectedList: updatedSelectedList
                });

                this.calcTotal(updatedSelectedList);

                // Update local storage if necessary
                if (localStorage.getItem('cartList')) {
                    let items = JSON.parse(localStorage.getItem('cartList'));
                    items = items.filter(item => item[0].stock_id !== response.data.stock_id);
                    localStorage.setItem('cartList', JSON.stringify(items));
                }

                // Optionally, fetch updated cart list
                this.getShoppingCartList(this.state.userId);
            }
        }).catch(error => {
            console.error('Error deleting product:', error);
        });
    } else {
        // For guest users
        let items = JSON.parse(localStorage.getItem('cartList'));
        items = items.filter((item, index) => index + 1 !== id);

        let updatedSelectedList = this.state.selectedList.filter(item => item !== id);

        this.setState({
            cartList: items,
            selectedList: updatedSelectedList
        });

        localStorage.setItem('cartList', JSON.stringify(items));

        this.calcTotal(updatedSelectedList);
    }
}

  getProducts(categoryId) {
    const query = this.props.id === 1 ? 'new' : 'top-selling';
    this.setState({ loading: true });
    axios
      .get(`http://localhost:8000/api/product/categories/${categoryId}/${query}`)
      .then((response) => {
        const uniqueProducts = Array.from(
          new Set(response.data.map((product) => product.id))
        ).map((id) => {
          return response.data.find((product) => product.id === id);
        });
  
        this.setState({
          products: uniqueProducts,
          loading: false,
        });
        console.log(response);
      })
      .catch((error) => {
        console.log(error);
        this.setState({ loading: false });
      });
  }
  

  render() {
    const settings = {
      slidesToShow: 3,
      slidesToScroll: 1,
      autoplay: true,
      infinite: true,
      dots: false,
      arrows: true,
      rows: 1,
      slidesPerRow: 1,
      responsive: [
        {
          breakpoint: 991,
          settings: {
            slidesToShow: 3,
            slidesToScroll: 1,
          },
        },
        {
          breakpoint: 768,
          settings: {
            slidesToShow: 2,
            slidesToScroll: 1,
          },
        },
        {
          breakpoint: 480,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1,
          },
        },
      ],
    };

    return (
      <div className="carousel-section" style={{ padding: '50px 0', backgroundColor: '#f9f9f9' }}>
        <div className="container" style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div className="section-title" style={{ marginBottom: '30px', textAlign: 'center' }}>
            <h3 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#333' }}>{this.props.title}</h3>
          </div>
          <div className="section-nav" style={{ marginBottom: '20px' }}>
            <ul className="section-tab-nav tab-nav" style={{ display: 'flex', justifyContent: 'center', listStyle: 'none', padding: 0, margin: 0 }}>
              {this.state.categories.map((category) => (
                <li
                  key={category.id}
                  className={category.id === this.state.currentCategory ? 'active' : ''}
                  style={{ marginRight: '15px', cursor: 'pointer' }}
                >
                  <a
                    id={category.id}
                    onClick={this.handleClick}
                    href="#"
                    style={{
                      fontSize: '1rem',
                      fontWeight: 'bold',
                      color: category.id === this.state.currentCategory ? '#007bff' : '#333',
                      textDecoration: 'none',
                    }}
                  >
                    {category.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {this.state.loading ? (
            <div className="spinner-container" style={{ textAlign: 'center' }}>
              <Spinner animation="border" />
            </div>
          ) : (
            <div id="product-container" className="col-md-12">
              <Slider {...settings}>
                {this.state.products.map((product) => (
                  <div key={product.id} className="product-card" style={{
                    padding: '15px',
                    backgroundColor: '#fff',
                    borderRadius: '8px',
                    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
                    transition: 'transform 0.3s ease',
                    overflow: 'hidden',
                  }}>
                    <div className="product-img" style={{ position: 'relative', borderRadius: '8px' }}>
                      <img
                        src={`../../img/${JSON.parse(product.photo)[0]}`}
                        alt={product.name}
                        style={{ width: '100%', height: 'auto', borderRadius: '8px' }}
                      />
                      <div className="product-label">
                        {new Date(product.sale_expires).getTime() > new Date().getTime() && (
                          <span className="sale" style={{ backgroundColor: '#28a745', color: '#fff', padding: '5px 10px', borderRadius: '5px', position: 'absolute', top: '10px', left: '10px' }}>
                            -{product.sale * 100}%
                          </span>
                        )}
                        {new Date(product.created_at).toDateString() === new Date().toDateString() && (
                          <span className="new" style={{ backgroundColor: '#17a2b8', color: '#fff', padding: '5px 10px', borderRadius: '5px', position: 'absolute', top: '10px', right: '10px' }}>
                            NEW
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="product-body" style={{ padding: '10px' }}>
                      <p className="product-category" style={{ fontSize: '0.875rem', color: '#777' }}>
                        {product.category.name}
                      </p>
                      <h3 className="product-name" style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>
                      <Link to={`/detailProduct/${product.id}`} style={{ textDecoration: 'none', color: '#333' }}>
                      {product.name}</Link>
                      </h3>
                      
                      {new Date(product.sale_expires).getTime() > new Date().getTime() ? (
                        <h4 className="product-price" style={{ fontSize: '1.125rem', color: '#333' }}>
                          ${product.price - product.price * product.sale}
                          <del className="product-old-price" style={{ color: '#999', marginLeft: '10px' }}>
                            {product.price} VND
                          </del>
                        </h4>
                      ) : (
                        <h4 className="product-price" style={{ fontSize: '1.125rem', color: '#333' }}>
                          {product.price} VND
                        </h4>
                      )}
                      <div className="product-rating" style={{ margin: '10px 0' }}>
                        {[...Array(5)].map((_, index) => (
                          <span
                            key={index}
                            style={{
                              color: product.review >= index + 1
                                ? '#ffc107'
                                : product.review > index && product.review < index + 1
                                ? '#ffc107'
                                : '#e4e5e9',
                              fontSize: '1rem',
                            }}
                          >
                            ★
                          </span>
                        ))}
                      </div>
                      {/* Mở ra là được */}
                      <div className="product-btns" style={{ display: 'flex', justifyContent: 'space-between' }}>
  <Button
    id={product.id}
    className="add-to-wishlist"
    onClick={this.handleWishlist}
    variant="outline-primary" // Sử dụng variant để thay đổi giao diện
    style={{
      borderRadius: '25px',
      fontWeight: 'bold',
      padding: '12px 24px',
      fontSize: '16px',
      transition: 'background-color 0.3s, box-shadow 0.3s',
      cursor: 'pointer',
      boxShadow: '0 4px 6px rgba(23, 162, 184, 0.3)',
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.backgroundColor = 'red'; // Màu nền khi hover
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.backgroundColor = 'transparent';
    }}
  >
    Yêu Thích
    <span className="tooltipp"></span>
  </Button>

  <Button
    id={product.id}
    className="add-to-cart-btn"
    onClick={this.handleAddToCart}
    variant="outline-warning" // Sử dụng variant để thay đổi giao diện
    style={{
      borderRadius: '25px',
      fontWeight: 'bold',
      padding: '12px 24px',
      fontSize: '16px',
      transition: 'background-color 0.3s, box-shadow 0.3s',
      cursor: 'pointer',
      boxShadow: '0 4px 6px rgba(253, 126, 20, 0.3)',
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.backgroundColor = 'red'; // Màu nền khi hover
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.backgroundColor = 'transparent';
    }}
  >
    Xem Sản Phẩm
  </Button>


</div>

                    </div>
                  </div>
                ))}
              </Slider>
            </div>
          )}
        </div>
      </div>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    productId: state.product_id,
    showModal: state.show_modal,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    showQuickView: (id) => dispatch({ type: 'QUICKVIEW_CONTROL', value: id }),
    showLogin: () => dispatch({ type: 'LOGIN_CONTROL', value: true }),
    updateWishlistCount: (count) => dispatch({ type: 'WISHLIST_COUNT', value: count }),
    showToast: (msg) => dispatch({ type: 'SHOW_TOAST', value: msg }),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Carousel);
