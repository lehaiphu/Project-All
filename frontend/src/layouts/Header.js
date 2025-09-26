import React, { Component } from "react";
import { Link, useNavigate } from "react-router-dom"; 
import { connect } from "react-redux";
import axios from "axios";
import Authentfication from "../pages/auth/Authentification";

class Header extends Component {
  constructor(props) {
    super(props);
    this.state = {
      cartItemCount: 0,
      wishlistCount: 0,
      searchQuery: "", // State cho tìm kiếm
    };
  }

  componentDidMount() {
    if (localStorage.getItem("token")) {
      this.getShoppingCartCount();
      this.getWishlistCount();
    } else if (localStorage.getItem("cartList")) {
      this.props.updateCartCount(
        JSON.parse(localStorage.getItem("cartList")).length
      );
    }
  }

  componentDidUpdate() {
    if (this.props.cartCount !== this.state.cartItemCount) {
      if (localStorage.getItem("token")) {
        this.getShoppingCartCount();
      } else if (localStorage.getItem("cartList")) {
        this.props.updateCartCount(
          JSON.parse(localStorage.getItem("cartList")).length
        );
      }
    }

    if (this.props.wishlistCount !== this.state.wishlistCount) {
      if (localStorage.getItem("token")) {
        this.getWishlistCount();
      }
    }
  }

  getShoppingCartCount() {
    axios
      .get("http://localhost:8000/api/product/cart-list/count", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      })
      .then((result) => {
        let localCartList = localStorage.getItem("cartList");
        let stockList = [];

        if (localCartList) {
          localCartList = JSON.parse(localCartList);
          stockList = localCartList
            .filter((list) => Array.isArray(list) && list[0] && list[0].stock_id)
            .map((list) => list[0].stock_id);
        }

        let cartList = stockList;

        if (Array.isArray(result.data)) {
          cartList = [...stockList, ...result.data];
        } else {
          cartList = stockList;
        }

        let uniqueCartList = [...new Set(cartList)];

        this.setState({ cartItemCount: uniqueCartList.length });
        this.props.updateCartCount(uniqueCartList.length);
      });
  }

  getWishlistCount() {
    axios
      .get("http://localhost:8000/api/product/wishlist/count", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      })
      .then((result) => {
        this.setState({ wishlistCount: result.data });
        this.props.updateWishlistCount(result.data);
      });
  }

  handleSearch = (event) => {
    event.preventDefault();
    const { searchQuery } = this.state;

    // Kiểm tra nếu searchQuery không trống
    if (searchQuery.trim()) {
      this.props.navigate(`/product?search=${encodeURIComponent(searchQuery)}`);
    } else {
      alert("Vui lòng nhập từ khóa tìm kiếm!");
    }
  };

  openMapAndGoHome = () => {
    window.open('https://maps.app.goo.gl/1MwbMvjYKYZea1JTA', '_blank');
    this.props.navigate('/');
  };

  render() {
    return (
      <header style={{ backgroundColor: "#333", padding: "20px 0" }}>
        <div className="container">
          <div className="top-header" style={{ display: "flex", justifyContent: "space-between", color: "#fff", fontSize: "14px" }}>
            <ul className="header-links" style={{ listStyle: "none", display: "flex", paddingLeft: 0 }}>
              <li style={{ marginRight: "15px" }}>
                <a href="#" className="moving-text" style={{ color: "#fff", textDecoration: "none" }}>
                  <i className="fa fa-car"></i> Hãy lựa chọn sở thích của bạn cùng mới chúng tôi
                </a>
              </li>
            </ul>
            <ul className="header-links" style={{ listStyle: "none", display: "flex", paddingLeft: 0 }}>
              <li style={{ marginRight: "15px" }}>
                <a href="#" style={{ color: "#fff", textDecoration: "none" }}>
                  <i className=""></i>
                </a>
              </li>
              <Authentfication />
            </ul>
          </div>
        </div>

        <div className="main-header" style={{ padding: "20px 0", backgroundColor: "#222" }}>
          <div className="container">
            <div className="header-content" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div className="header-logo">
                <Link to="/" className="logo">
                  <img src="../img/logoo.gif" alt="Logo" style={{ maxHeight: "40px" }} />
                </Link>
              </div>

              <nav className="header-nav" style={{ display: "flex", flexGrow: 1, justifyContent: "center" }}>
                <ul style={{ display: "flex", listStyle: "none", padding: 0, margin: 0, alignItems: "center" }}>
                  <li style={{ margin: "0 20px" }}>
                    <Link to="/" style={{ color: "#fff", textDecoration: "none", fontSize: "16px" }}>Trang Chủ</Link>
                  </li>
                  <li style={{ margin: "0 20px" }}>
                    <Link to="/about" style={{ color: "#fff", textDecoration: "none", fontSize: "16px" }}>Giới Thiệu</Link>
                  </li>
                  <li style={{ margin: "0 20px" }}>
                    <Link to="/product" style={{ color: "#fff", textDecoration: "none", fontSize: "16px" }}>Sản Phẩm</Link>
                  </li>
                  <li style={{ margin: "0 20px" }}>
                    <Link to="" style={{ color: "#fff", textDecoration: "none", fontSize: "16px" }} onClick={this.openMapAndGoHome}>Trụ Sở</Link>
                  </li>
                  <li style={{ margin: "0 20px" }}>
                    <Link to="/contact" style={{ color: "#fff", textDecoration: "none", fontSize: "16px" }}>Liên Hệ</Link>
                  </li>
                </ul>
              </nav>

              <div className="header-search" style={{ flexGrow: 1, marginLeft: "20px" }}>
                <form
                  style={{
                    display: "flex",
                    borderRadius: "10px",
                    overflow: "hidden",
                    backgroundColor: "#f8f8f8",
                    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)"
                  }}
                  onSubmit={this.handleSearch}
                >
                  <input
                    className="input"
                    placeholder="Tìm kiếm..."
                    value={this.state.searchQuery}
                    onChange={(e) => this.setState({ searchQuery: e.target.value })}
                    style={{
                      flex: 1,
                      padding: "12px 18px",
                      border: "1px solid #ccc",
                      backgroundColor: "#fff",
                      color: "#333",
                      fontSize: "16px",
                      outline: "none",
                      borderLeft: "none",
                    }}
                  />
                  <button
                    type="submit"
                    style={{
                      padding: "12px 30px",
                      backgroundColor: "#ff4500",
                      border: "1px solid #ff4500",
                      color: "#fff",
                      fontSize: "16px",
                      cursor: "pointer",
                      borderRadius: "0",
                      transition: "background-color 0.3s, border-color 0.3s",
                    }}
                  >
                    Tìm
                  </button>
                </form>
              </div>

              {/* <div className="header-icons" style={{ display: "flex", alignItems: "center", marginLeft: "20px" }}>
                <Link to="/wishlist" style={{ color: "#fff", textDecoration: "none", marginRight: "15px" }}>
                  <i className="fa fa-heart"></i> {this.state.wishlistCount}
                </Link>
                <Link to="/shopping-cart" style={{ color: "#fff", textDecoration: "none" }}>
                  <i className="fa fa-shopping-cart"></i> {this.state.cartItemCount}
                </Link>
              </div> */}
            </div>
          </div>
        </div>
      </header>
    );
  }
}

const mapDispatchToProps = (dispatch) => {
  return {
    updateCartCount: (count) => dispatch({ type: 'UPDATE_CART_COUNT', payload: count }),
    updateWishlistCount: (count) => dispatch({ type: 'UPDATE_WISHLIST_COUNT', payload: count }),
  };
};

const HeaderWithNavigate = (props) => {
  const navigate = useNavigate();
  return <Header {...props} navigate={navigate} />;
};

export default connect(null, mapDispatchToProps)(HeaderWithNavigate);
