import React, { Component } from 'react';
import { connect } from 'react-redux';
import axios from 'axios';
import { Navigate } from 'react-router-dom';
import Footer from '../../layouts/Footer';
import Header from '../../layouts/Header';
import { Button, Card } from 'react-bootstrap';

class Checkout extends Component {
    state = {
        redirect: false,
        checkoutList: [],
        total: 0,
        
    };

    componentDidMount() {
        const selectedList = localStorage.getItem('selectedList');
        if (selectedList) {
            const token = localStorage.getItem('token');
            token ? this.getShoppingCartList() : this.getGuestShoppingCartList(localStorage.getItem('cartList'));
        } else {
            this.loadCheckoutList();
        }
    }

    componentDidUpdate(prevProps) {
        if (this.props.user && this.props.user !== 'guest' && prevProps.user.id !== this.props.user.id) {
            this.getUserDefaultAddress();
        }
    }

    loadCheckoutList = () => {
        const checkoutList = localStorage.getItem('checkoutList');
        if (!checkoutList) {
            this.setState({ redirect: true });
        } else {
            const list = JSON.parse(checkoutList);
            this.setState({ checkoutList: list }, () => this.calcTotal(list));
            const token = localStorage.getItem('token');
            if (token && !this.props.user) {
                this.getAuth(token);
            }
        }
    }

    getAuth = async (token) => {
        try {
            const result = await axios.get('http://127.0.0.1:8000/api/auth', {
                headers: { Authorization: `Bearer ${token}` }
            });
            this.props.addUser(result.data.user);
            if (result.data.user.address_id) {
                this.getUserDefaultAddress();
            }
        } catch (error) {
            console.error('Error fetching auth data', error);
        }
    }

    getShoppingCartList = async () => {
        try {
            const response = await axios.get('http://127.0.0.1:8000/api/product/cart-list/', {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            this.setState({ checkoutList: response.data }, () => {
                this.generateCheckoutList();
            });
        } catch (error) {
            console.error('Error fetching shopping cart list', error);
        }
    }

    getGuestShoppingCartList = async (localCartList) => {
        try {
            const response = await axios.post('http://127.0.0.1:8000/api/product/cart-list/guest', {
                cartList: localCartList,
            });
            this.setState({ checkoutList: response.data }, this.generateCheckoutList);
        } catch (error) {
            console.error('Error fetching guest shopping cart list', error);
        }
    }

    generateCheckoutList = () => {
        let checkoutList = this.state.checkoutList;
        const selectedList = JSON.parse(localStorage.getItem('selectedList'));

        if (localStorage.getItem('token')) {
            checkoutList = checkoutList.filter(item => selectedList.includes(item.id));
        } else {
            checkoutList = checkoutList.filter((item, index) => selectedList.includes(index + 1));
        }

        localStorage.setItem('checkoutList', JSON.stringify(checkoutList));
        localStorage.removeItem('selectedList');

        this.setState({ checkoutList }, () => this.calcTotal(checkoutList));
    }

    calcTotal = (list) => {
        const subtotal = list.reduce((sum, item) => sum + (item.stock.product.price * item.quantity), 0);
        this.setState({ total: subtotal });
    }

    handlePayment = async () => {
        try {
            const { data } = await axios.post('http://127.0.0.1:8000/api/vnpayment', {
                amount: this.state.total,
                bankCode: 'NCB',
            });
    
            if (data) {
                if (data.code === '00' && data.paymentUrl) {
                    window.location.href = data.paymentUrl;
                } else {
                    console.error('Không tìm thấy URL thanh toán trong phản hồi:', data);
                }
            } else {
                console.error('Phản hồi từ server không hợp lệ:', data);
            }
        } catch (error) {
            console.error('Lỗi trong quá trình thanh toán:', error);
        }
    };

    render() {
        if (this.state.redirect) {
            return <Navigate to="/" />;
        }

        return (
            <div style={{ fontFamily: 'Arial, sans-serif', backgroundColor: '#f9f9f9' }}>
                <Header />
                <div style={{ padding: '20px', maxWidth: '900px', margin: 'auto', background: '#fff', borderRadius: '8px', boxShadow: '0 0 10px rgba(0, 0, 0, 0.1)' }}>
                    <h2 style={{ textAlign: 'center', marginBottom: '20px', color: '#333' }}>Checkout</h2>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <h3 style={{ marginBottom: '20px' }}>Order Summary</h3>
                        <div style={{ padding: '10px', background: '#f1f1f1', borderRadius: '5px' }}>
                            {this.state.checkoutList.map(item => {
                                const productPhoto = JSON.parse(item.stock.product.photo)[0]; // Lấy đường dẫn hình ảnh
                                return (
                                    <Card key={item.id} style={{ marginBottom: '15px', display: 'flex', flexDirection: 'row', alignItems: 'center', transition: '0.3s', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
                                        <img 
                                            src={require(`../../assets/img/${productPhoto}`)} 
                                            alt={item.stock.product.name} 
                                            style={{ width: 'auto', height: '150px', objectFit: 'cover', borderRadius: '5px' }} 
                                        />
                                        <div style={{ flex: 1, paddingLeft: '15px' }}>
                                            <span style={{ fontWeight: 'bold', fontSize: '18px' }}>{item.stock.product.name} x {item.quantity}</span>
                                            <div style={{ fontSize: '20px', color: '#555', marginTop: '5px' }}>{item.stock.product.price}₫</div>
                                        </div>
                                    </Card>
                                );
                            })}
                            <div style={{ borderTop: '2px solid #ddd', marginTop: '10px', paddingTop: '10px' }}>
                                <strong style={{ fontSize: '22px' }}>Total: {this.state.total}₫</strong>
                            </div>
                            <Button onClick={this.handlePayment} style={{ marginTop: '20px', width: '100%', background: 'red', border: 'none', fontSize: '18px', padding: '12px', borderRadius: '5px', transition: '0.3s' }}>Proceed to Payment</Button>
                        </div>
                    </div>
                </div>
                <Footer />
            </div>
        );
    }
}

const mapStateToProps = state => ({
    user: state.user,
});

const mapDispatchToProps = dispatch => ({
    addUser: user => dispatch({ type: 'ADD_USER', payload: user }),
});

export default connect(mapStateToProps, mapDispatchToProps)(Checkout);
