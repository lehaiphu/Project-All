import React, { Component } from 'react';
import axios from 'axios';
import { connect } from 'react-redux';
import { Link } from 'react-router-dom';
import Spinner from 'react-bootstrap/Spinner';
import Footer from '../../layouts/Footer';
import Header from '../../layouts/Header';
import { Pagination } from 'react-bootstrap';

class Wishlist extends Component {
  constructor(props) {
    super(props);
    this.state = {
      userId: '',
      currentPage: 1,
      perPage: 0,
      total: 0,
      loading: true,
      wishlist: [],
      successMessage: '',
    };
    this.handleDelete = this.handleDelete.bind(this);
  }

  componentDidMount() {
    if (localStorage.getItem('token')) {
      this.getWishlist(1);
    } else {
      this.props.showLogin();
    }
  }

  getWishlist(pageNumber) {
    this.setState({ loading: true });
    axios
      .get(`http://127.0.0.1:8000/api/product/wishlist?page=${pageNumber}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      })
      .then((result) => {
        if (result.data.data.length > 0) {
          this.setState({
            currentPage: result.data.current_page,
            perPage: result.data.per_page,
            total: result.data.total,
            wishlist: [...result.data.data],
            loading: false,
            successMessage: '',
          });
          this.props.updateWishlistCount(result.data.total);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  }

  handleDelete(e) {
    let id = e.target.id;
    const confirmDelete = window.confirm("Bạn có chắc chắn muốn xóa sản phẩm này khỏi danh sách yêu thích?");
    if (confirmDelete) {
      axios
        .delete(`http://127.0.0.1:8000/api/product/wishlist/${id}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
        })
        .then((response) => {
          if (response.status === 200) {
            this.setState({ successMessage: 'Xóa sản phẩm khỏi danh sách yêu thích thành công!' });
            this.getWishlist(this.state.currentPage);
          }
        });
    }
  }

  render() {
    const imageStyle = {
      height: '250px',
      width: '250px',
      marginRight: '15px',
    };

    const itemStyle = {
      display: 'flex',
      alignItems: 'center',
      marginBottom: '15px',
      padding: '15px',
      border: '1px solid #ddd',
      borderRadius: '5px',
      backgroundColor: '#f9f9f9',
      transition: '0.3s',
    };

    const detailsStyle = {
      flex: 1,
    };

    const actionsStyle = {
      marginLeft: 'auto',
    };

    return (
      <div>
        <Header />
        <React.Fragment>
          {/* BREADCRUMB */}
          <div id="breadcrumb" className="section">
            <div className="container">
              <div className="row">
                <div className="col-md-12">
                  <h3 className="breadcrumb-header">Danh Sách Yêu Thích</h3>
                  <ul className="breadcrumb-tree">
                    <li>
                      <Link to="/">Trang Chủ</Link>
                    </li>
                    <li className="active">Danh Sách Yêu Thích</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          {/* /BREADCRUMB */}

          {/* SECTION */}
          <div className="section">
            <div className="container">
              <div className="row">
                {localStorage.getItem('token') ? (
                  this.state.loading ? (
                    <div className="spinner-container">
                      <Spinner animation="border" />
                    </div>
                  ) : this.state.wishlist.length > 0 ? (
                    <div className="wishlist-horizontal">
                      {this.state.wishlist.map((item) => (
                        <div key={item.id} style={itemStyle}>
                          <div className="wishlist-horizontal-image">
                            <img
                              style={imageStyle}
                              src={`../img/${JSON.parse(item.product.photo)[0]}`}
                              alt={item.product.name}
                            />
                          </div>
                          <div style={detailsStyle}>
                            <h2 className="product-name">
                              <Link to={`/products/${item.product.id}`}>
                                {item.product.name}
                              </Link>
                            </h2>
                            <p className="product-price">
                              ${item.product.price}
                            </p>
                            <p className="product-stock">
                              {item.stock ? 'Có sẵn' : 'Hết hàng'}
                            </p>
                          </div>
                          <div style={actionsStyle}>
                            <button
                              id={item.id}
                              className="delete-btn"
                              onClick={this.handleDelete}
                              style={{ backgroundColor: 'red', color: 'white', border: 'none', borderRadius: '5px', padding: '10px 15px', cursor: 'pointer' }}
                            >
                              Xóa
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="empty-wishlist">
                      <h3>Danh sách yêu thích của bạn trống!</h3>
                    </div>
                  )
                ) : (
                  <div className="login-prompt">
                    <h3>
                      Vui lòng đăng nhập để có thể thêm hoặc xem sản phẩm trong danh sách yêu thích của bạn!
                    </h3>
                  </div>
                )}
              </div>

              {/* Success Message */}
              {this.state.successMessage && (
                <div className="success-message" style={{ color: 'green', margin: '20px 0', fontWeight: 'bold' }}>
                  <p>{this.state.successMessage}</p>
                </div>
              )}

              {/* Pagination */}
              {this.state.wishlist.length > 0 && this.state.total > this.state.perPage && (
                <div className="pagination-container">
                  <Pagination
                    activePage={this.state.currentPage}
                    itemsCountPerPage={this.state.perPage}
                    totalItemsCount={this.state.total}
                    pageRangeDisplayed={5}
                    onChange={(pageNumber) => this.getWishlist(pageNumber)}
                    itemClass="page-item"
                    linkClass="page-link"
                    firstPageText="Đầu"
                    lastPageText="Cuối"
                  />
                </div>
              )}
            </div>
          </div>
          {/* /SECTION */}
        </React.Fragment>
        <Footer />
      </div>
    );
  }
}

const mapStateToProps = (state) => ({
  user: state.user_data,
});

const mapDispatchToProps = (dispatch) => ({
  showLogin: () => dispatch({ type: 'LOGIN_CONTROL', value: true }),
  showQuickView: (id) => dispatch({ type: 'QUICKVIEW_CONTROL', value: id }),
  updateWishlistCount: (count) => dispatch({ type: 'WISHLIST_COUNT', value: count }),
});

export default connect(mapStateToProps, mapDispatchToProps)(Wishlist);
