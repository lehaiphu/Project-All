/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable eqeqeq */
/* eslint-disable array-callback-return */
import React, { Component } from 'react';
import axios from 'axios';
import { connect } from 'react-redux';
import { Link } from 'react-router-dom';
import Spinner from 'react-bootstrap/Spinner';
import Header from '../../layouts/Header';
import Footer from '../../layouts/Footer';
import { Button } from 'react-bootstrap';

class ShoppingCart extends Component {
    constructor(props) {
        super(props);

        this.state = {
            userId: '',
            loading: false,
            subtotal: 0,
            total: 0,
            cartList: [],
            selectedList: [],
        };

        this.handleChange = this.handleChange.bind(this);
        this.handleDelete = this.handleDelete.bind(this);
        this.handleCheckout = this.handleCheckout.bind(this);
    }

    componentDidMount() {
        if (localStorage.getItem('token')) {
            this.getAuth(localStorage.getItem('token'));
        } else if (localStorage.getItem('cartList')) {
            this.getGuestShoppingCartList(localStorage.getItem('cartList'));
        }
        this.props.showLogin();
    }

    componentDidUpdate(prevProps) {
        if (this.props.user && this.props.user !== 'guest') {
            if (this.props.user.id !== this.state.userId) {
                this.getAuth(localStorage.getItem('token'));
            }
        }

        if (this.props.user === 'guest' && this.state.userId !== '') {
            this.getGuestShoppingCartList(localStorage.getItem('cartList'));
        }
    }

    getAuth(token) {
        axios
            .get('http://127.0.0.1:8000/api/auth', {
                headers: { Authorization: `Bearer ${token}` },
            })
            .then((result) => {
                this.setState({ userId: result.data.user.id });

                if (localStorage.getItem('cartList')) {
                    this.saveToShoppingCart(localStorage.getItem('cartList'));
                } else {
                    this.getShoppingCartList(result.data.user.id);
                }
            })
            .catch((error) => {
                console.log(error);
                if (localStorage.getItem('cartList') !== null) {
                    this.getGuestShoppingCartList(localStorage.getItem('cartList'));
                }
            });
    }

    getShoppingCartList() {
        this.setState({ loading: true });

        axios
            .get('http://127.0.0.1:8000/api/product/cart-list/', {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
            })
            .then((response) => {
                let localCartList = null;
                if (localStorage.getItem('cartList') !== null) {
                    localCartList = localStorage.getItem('cartList');
                }

                this.setState({
                    cartList: [...response.data],
                    localCartList: localCartList,
                    loading: false,
                });

                this.props.updateCartCount(this.state.cartList.length);
            })
            .catch((error) => {
                console.log(error);
            });
    }

    getGuestShoppingCartList(localCartList) {
        this.setState({ userId: '', loading: true });
        axios
            .post('http://127.0.0.1:8000/api/product/cart-list/guest', {
                cartList: localCartList,
            })
            .then((response) => {
                this.setState({
                    loading: false,
                    cartList: [...response.data],
                });
                this.props.updateCartCount(this.state.cartList.length);
            });
    }

    saveToShoppingCart(localCartList) {
        axios
            .post('http://127.0.0.1:8000/api/product/cart-list', {
                localCartList: localCartList,
            }, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
            })
            .then((response) => {
                this.getShoppingCartList(this.state.userId);
            })
            .catch((error) => {
                console.log(error);
            });
    }

    handleDelete(e) {
        const id = parseInt(e.target.id);

        if (this.state.userId) {
            // For logged-in users
            axios
                .delete(`http://127.0.0.1:8000/api/product/cart-list/${id}`, {
                    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
                })
                .then((response) => {
                    if (response.status === 200) {
                        // Check if response data is not undefined
                        const { stock_id, user_id } = response.data || {};

                        // Update the cart state after deletion
                        let updatedCartList = this.state.cartList.filter(item => item.id !== id);
                        let updatedSelectedList = this.state.selectedList.filter(item => item !== id);

                        this.setState({
                            cartList: updatedCartList,
                            selectedList: updatedSelectedList,
                        });

                        this.calcTotal(updatedSelectedList);

                        // Update local storage if necessary
                        if (localStorage.getItem('cartList')) {
                            let items = JSON.parse(localStorage.getItem('cartList'));
                            items = items.filter(item => item[0].stock_id !== stock_id && item[0].userId !== user_id);
                            localStorage.setItem('cartList', JSON.stringify(items));
                        }

                        // Fetch updated cart list
                        this.getShoppingCartList(this.state.userId);

                        // Optionally, show success message and reload the page
                        alert('Product deleted successfully');
                        window.location.reload();  // Forces the page to reload
                    }
                })
                .catch((error) => {
                    console.error('Error deleting product:', error);
                });
        } else {
            // For guest users
            let items = JSON.parse(localStorage.getItem('cartList'));
            items = items.filter((item, index) => index + 1 !== id);

            let updatedSelectedList = this.state.selectedList.filter(item => item !== id);

            this.setState({
                cartList: items,
                selectedList: updatedSelectedList,
            });

            localStorage.setItem('cartList', JSON.stringify(items));

            this.calcTotal(updatedSelectedList);

            // Optionally, show success message and reload the page
            alert('Product deleted successfully');
            window.location.reload();  // Forces the page to reload
        }
    }

    handleChange(e) {
        if (e.target.type === 'checkbox') {
            let list = this.state.selectedList;
            let id = parseInt(e.target.id);

            if (id === 0) {
                if (list.length === 0 || list.length < this.state.cartList.length) {
                    list = this.state.cartList.map(item => item.id);
                } else {
                    list = [];
                }
            } else if (this.state.selectedList.includes(id)) {
                list = list.filter(item => item !== id);
            } else {
                list = [...list, id];
            }

            this.setState({
                selectedList: list,
            });

            this.calcTotal(list);
        } else {
            let item = this.state.cartList.find(item => item.id === parseInt(e.target.id));
            let quantity = item.quantity;

            if (e.target.className === 'qty-up') {
                quantity += 1;
            } else if (e.target.className === 'qty-down') {
                quantity -= 1;
            } else if (e.target.type === 'number') {
                quantity = parseInt(e.target.value);
            }

            let list = this.state.cartList;
            list = list.map(item => {
                if (item.id === parseInt(e.target.id)) {
                    if (quantity > 0) {
                        if (item.stock.quantity >= quantity) {
                            item.quantity = quantity;
                        } else {
                            item.quantity = item.stock.quantity;
                        }
                    } else {
                        item.quantity = 1;
                    }
                }
                return item;
            });

            this.setState({ cartList: list });

            axios
                .put(`http://127.0.0.1:8000/api/product/cart-list/${e.target.id}`, {
                    quantity: quantity,
                })
                .then((response) => {
                    if (response.status === 200) {
                        this.calcTotal(this.state.selectedList);
                    }
                });
        }
    }

    calcTotal(list) {
        let subtotal = 0;
        let shipping = 0;

        this.state.cartList.forEach(item => {
            if (list.includes(item.id)) {
                subtotal += (item.stock.product.price * item.quantity);
            }
        });

        this.setState({
            subtotal: subtotal,
            total: (subtotal + shipping),
        });
    }

    handleCheckout(e) {
        const id = parseInt(e.target.id);

        let selectCheckout = [];

        if (id !== 0) {
            selectCheckout = [id];
        } else {
            selectCheckout = this.state.selectedList;
        }

        localStorage.setItem('selectedList', JSON.stringify(selectCheckout));
    }

    render() {
        return (
            <div>
                <Header />
                <React.Fragment>
                    {/* <!-- BREADCRUMB --> */}
                    <div id="breadcrumb" className="section" style={{ backgroundColor: '#f8f9fa' }}>
                        <div className="container">
                            <div className="row">
                                <div className="col-md-12">
                                    {/* <ul className="breadcrumb">
                                        <Button Link to="/" style={{ color: '#333', fontWeight: 'bold', fontSize: '1.2rem' }}>
                                            Home
                                        </Button>
                                    </ul> */}
                                </div>
                            </div>
                        </div>
                    </div>
    
                    {/* <!-- CONTENT --> */}
                    <div id="content" className="section" style={{ backgroundColor: '#f4f4f9', padding: '40px 0' }}>
                        <div className="container">
                            <div className="row">
                                <div className="col-md-8">
                                    <div className="shopping-cart" style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '10px', boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)' }}>
                                        <div className="box-header" style={{ marginBottom: '20px' }}>
                                            <h2 className="title" style={{ fontWeight: '600', color: '#333' }}>Giỏ hàng của bạn</h2>
                                        </div>
                                        <div className="box-body">
                                            {this.state.loading && (
                                                <div className="loading-spinner">
                                                    <Spinner animation="border" />
                                                </div>
                                            )}
                                            {this.state.cartList.length === 0 && !this.state.loading && (
                                                <p style={{ fontStyle: 'italic', color: '#999' }}>Giỏ hàng hiện tại trống.</p>
                                            )}
                                            {this.state.cartList.length > 0 && !this.state.loading && (
                                                <table className="table table-cart" style={{ width: '100%', marginBottom: '30px' }}>
                                                    <thead style={{ backgroundColor: '#f1f1f1' }}>
                                                        <tr>
                                                            <th><input type="checkbox" id="0" onChange={this.handleChange} /></th>
                                                            <th>Sản phẩm</th>
                                                            <th>Giá</th>
                                                            <th>Số lượng</th>
                                                            <th>Tổng cộng</th>
                                                            <th>Hành động</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {this.state.cartList.map((item) => (
                                                            <tr key={item.id} className="cart-row" style={{ borderBottom: '1px solid #eaeaea' }}>
                                                                <td>
                                                                    <input
                                                                        type="checkbox"
                                                                        id={item.id}
                                                                        checked={this.state.selectedList.includes(item.id)}
                                                                        onChange={this.handleChange}
                                                                    />
                                                                </td>
                                                                <td>
                                                                    <img
                                                                        height="100"
                                                                        width="100"
                                                                        className="product-img"
                                                                        src={`../img/${JSON.parse(item.stock.product.photo)[0]}`}
                                                                        alt={JSON.parse(item.stock.product.photo)[0]}
                                                                        style={{ borderRadius: '8px' }}
                                                                    />
                                                                </td>
                                                                <td style={{ color: '#333', fontWeight: 'bold' }}>${item.stock.product.price}</td>
                                                                <td>
                                                                    <button
                                                                        className="qty-down"
                                                                        id={item.id}
                                                                        onClick={this.handleChange}
                                                                    >
                                                                        -
                                                                    </button>
                                                                    <input
                                                                        type="number"
                                                                        id={item.id}
                                                                        value={item.quantity}
                                                                        onChange={this.handleChange}
                                                                        style={{ width: '60px', textAlign: 'center', margin: '0 10px' }}
                                                                    />
                                                                    <button
                                                                        className="qty-up"
                                                                        id={item.id}
                                                                        onClick={this.handleChange}
                                                                    >
                                                                        +
                                                                    </button>
                                                                </td>
                                                                <td style={{ color: '#333', fontWeight: 'bold' }}>${item.stock.product.price * item.quantity}</td>
                                                                <td>
                                                                    <button
                                                                        className="btn btn-danger"
                                                                        id={item.id}
                                                                        onClick={this.handleDelete}
                                                                        style={{ backgroundColor: '#e74c3c', borderColor: '#e74c3c' }}
                                                                    >
                                                                        Xóa
                                                                    </button>
                                                                </td>
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>
                                            )}
                                        </div>
                                    </div>
                                </div>
    
                                {/* Phần tổng cộng và thanh toán bên phải */}
                                <div className="col-md-4">
                                    {this.state.cartList.length > 0 && (
                                        <div className="box-footer" style={{ backgroundColor: '#fff', padding: '20px', borderRadius: '10px', boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)' }}>
                                            <div className="cart-totals" style={{ marginBottom: '20px', fontSize: '1.1rem', fontWeight: '600', color: '#333' }}>
                                                <div className="subtotal" style={{ marginBottom: '10px' }}>
                                                    <span>Tổng phụ:</span>
                                                    <span>${this.state.subtotal}</span>
                                                </div>
                                                <div className="shipping" style={{ marginBottom: '10px' }}>
                                                    <span>Vận chuyển:</span>
                                                    <span>${0}</span>
                                                </div>
                                                <div className="total" style={{ color: '#e74c3c' }}>
                                                    <span>Tổng cộng:</span>
                                                    <span>${this.state.total}</span>
                                                </div>
                                            </div>
                                            <div className="checkout-buttons" style={{ textAlign: 'center' }}>
                                            <div className="checkout-buttons" style={{ textAlign: 'center' }}>
                                                <Link
                                                    to="/checkout"
                                                    id="0"
                                                    className="btn btn-primary"
                                                    onClick={this.handleCheckout}
                                                    style={{ padding: '10px 30px', borderRadius: '30px', backgroundColor: '#333', color: '#fff', fontSize: '1.2rem' }}
                                                >
                                                    Thanh toán
                                                </Link>
                                            </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* <!-- /CONTENT --> */}
                </React.Fragment>
                <Footer />
                <style jsx>{`
                    .cart-row:hover {
                        background-color: #f4f4f4;
                        transition: background-color 0.3s ease;
                    }
    
                    .product-img:hover {
                        transform: scale(1.1);
                        transition: transform 0.4s ease;
                    }
    
                    .btn:hover {
                        background-color: #000;
                        color: #fff;
                    }
    
                    .qty-down, .qty-up {
                        background-color: #ddd;
                        border: none;
                        padding: 5px 10px;
                        cursor: pointer;
                        transition: background-color 0.3s ease;
                    }
    
                    .qty-down:hover, .qty-up:hover {
                        background-color: #ccc;
                    }
                `}</style>
            </div>
        );
    }
    
    
}

const mapDispatchToProps = (dispatch) => ({
    showLogin: () => dispatch({ type: 'SHOW_LOGIN' }),
    updateCartCount: (count) => dispatch({ type: 'UPDATE_CART_COUNT', payload: count }),
});

export default connect(null, mapDispatchToProps)(ShoppingCart);
