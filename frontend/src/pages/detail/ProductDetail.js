import React, { Component } from "react";
import axios from "axios";
import { Spinner } from "react-bootstrap";
import { useParams } from "react-router-dom";
import Slider from "react-slick";
import Modal from "react-bootstrap/Modal";
import Header from "../../layouts/Header";
import Footer from "../../layouts/Footer";

function withRouter(Component) {
    function ComponentWithRouterProps(props) {
        const params = useParams();
        return <Component {...props} params={params} />;
    }
    return ComponentWithRouterProps;
}

class ProductDetail extends Component {
    constructor(props) {
        super(props);
        this.state = {
            loading: true,
            cartLoading: false,
            productId: "",
            product: {},
            stocks: [],
            selectedSize: "",
            selectedColor: "",
            quantity: 1,
            cartButtonInit: true,
            settings: {
                dots: true,
                arrows: false,
                infinite: true,
                speed: 300,
                slidesToShow: 1,
                slidesToScroll: 1,
            },
            reviews: [],
            reviewData: {
                name: "",
                email: "",
                review: "",
                rating: 1,
            },
            reviewLoading: false,
        };

        this.handleMouseLeave = this.handleMouseLeave.bind(this);
        this.handleWishlist = this.handleWishlist.bind(this);
        this.handleSizeChange = this.handleSizeChange.bind(this);
        this.handleColorChange = this.handleColorChange.bind(this);
        this.handleAddToCart = this.handleAddToCart.bind(this);
        this.handleReviewInputChange = this.handleReviewInputChange.bind(this);
        this.handleReviewSubmit = this.handleReviewSubmit.bind(this);
        this.handleQuantityChange = this.handleQuantityChange.bind(this);
    }

    getProduct(id) {
        this.setState({ loading: true });
        axios
            .get(`http://127.0.0.1:8000/api/products/${id}`)
            .then((response) => {
                this.setState({
                    productId: id,
                    product: response.data,
                    stocks: [...response.data.stocks],
                    loading: false,
                });
                this.getReviews(id);
            })
            .catch((error) => {
                this.setState({ loading: false });
                console.error("API call failed:", error);
            });
    }

    getReviews(productId) {
        axios
            .get(`http://127.0.0.1:8000/api/products/${productId}/reviews`)
            .then((response) => {
                this.setState({ reviews: response.data });
            })
            .catch((error) => {
                console.error("Error fetching reviews:", error);
            });
    }

    handleMouseLeave() {
        this.setState({ cartButtonInit: true });
    }

    handleWishlist(e) {
        e.preventDefault();
        if (!localStorage.getItem("token")) {
            this.props.showLogin();
        } else {
            axios
                .post(
                    "http://127.0.0.1:8000/api/product/wishlist",
                    { productId: e.target.id },
                    {
                        headers: {
                            Authorization: `Bearer ${localStorage.getItem("token")}`,
                        },
                    }
                )
                .then((response) => {
                    if (response.status === 200) {
                        this.props.updateWishlistCount(response.data);
                        alert("Đã thêm vào danh sách yêu thích!");
                    }
                })
                .catch((error) => {
                    alert("Đã thêm vào danh sách yêu thích!");
                });
        }
    }

    handleSizeChange(event) {
        this.setState({ selectedSize: event.target.value });
    }

    handleColorChange(event) {
        this.setState({ selectedColor: event.target.value });
    }

    handleQuantityChange(event) {
        this.setState({ quantity: event.target.value });
    }

    handleAddToCart() {
        const { selectedSize, selectedColor, quantity, stocks } = this.state;
        let stock = stocks.find((item) => item.size === selectedSize && item.color === selectedColor);

        this.setState({ cartLoading: true, cartButtonInit: false });

        if (localStorage.getItem("token")) {
            axios
                .post(
                    "http://127.0.0.1:8000/api/product/cart-list",
                    { stockId: stock.id, quantity: quantity },
                    {
                        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
                    }
                )
                .then((response) => {
                    this.setState({ cartLoading: false, cartButtonInit: false });
                    alert("Thêm vào giỏ hàng thành công!");
                })
                .catch((error) => {
                    console.error("Error adding to cart:", error);
                    this.setState({ cartLoading: false, cartButtonInit: true });
                    alert("Không thể thêm sản phẩm vào giỏ hàng.");
                });
        } else {
            // Handle local cart logic here...
        }
    }

    handleReviewInputChange(event) {
        const { name, value } = event.target;
        this.setState((prevState) => ({
            reviewData: { ...prevState.reviewData, [name]: value },
        }));
    }

    handleReviewSubmit(e) {
        e.preventDefault();

        this.setState({ reviewLoading: true });

        axios
            .post(`http://127.0.0.1:8000/api/products/${this.state.productId}/reviews`, this.state.reviewData)
            .then((response) => {
                this.setState((prevState) => ({
                    reviews: [...prevState.reviews, response.data],
                    reviewData: { name: "", email: "", review: "", rating: 1 },
                    reviewLoading: false,
                }));

                alert("Đánh giá sản phẩm thành công!");
            })
            .catch((error) => {
                console.error("Error submitting review:", error);
                this.setState({ reviewLoading: false });
                alert("Không thể gửi đánh giá.");
            });
    }

    componentDidMount() {
        const { productId } = this.props.params;
        this.getProduct(productId);
    }

    componentDidUpdate(prevProps) {
        const { productId } = this.props.params;
        if (productId !== prevProps.params.productId) {
            this.getProduct(productId);
        }
    }

    render() {
        const {
            loading,
            product,
            settings,
            quantity,
            cartLoading,
            stocks,
            selectedSize,
            selectedColor,
            cartButtonInit,
            reviews,
            reviewData,
            reviewLoading,
        } = this.state;

        if (loading) {
            return <Spinner animation="border" />;
        }

        return (
            <div style={{ fontFamily: 'Arial, sans-serif', backgroundColor: '#f9f9f9' }}>
                <Header />
                <Modal.Body style={{ padding: '20px', borderRadius: '10px', backgroundColor: '#fff', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}>
                    <style>
                        {`
                            .product-name {
                                font-size: 24px;
                                font-weight: bold;
                            }
                            .product-price {
                                color: #d9534f;
                                font-size: 20px;
                                margin: 10px 0;
                            }
                            .product-old-price {
                                color: #888;
                                text-decoration: line-through;
                            }
                            .btn {
                                border-radius: 5px;
                                padding: 10px 20px;
                                border: none;
                                cursor: pointer;
                                font-size: 16px;
                            }
                            .btn-primary {
                                background-color: #007bff;
                                color: white;
                            }
                            .btn-primary:hover {
                                background-color: #0056b3;
                            }
                            .btn-secondary {
                                background-color: #6c757d;
                                color: white;
                            }
                            .btn-secondary:hover {
                                background-color: #5a6268;
                            }
                            .btn-success {
                                background-color: #28a745;
                                color: white;
                            }
                            .btn-success:hover {
                                background-color: #218838;
                            }
                            .reviews {
                                margin-top: 20px;
                                border-top: 1px solid #ddd;
                                padding-top: 10px;
                            }
                            .review {
                                margin-bottom: 15px;
                                padding: 10px;
                                border: 1px solid #ddd;
                                border-radius: 5px;
                                background-color: #f9f9f9;
                            }
                        `}
                    </style>
                    <div className="section">
                        <div className="container">
                            <div className="row">
                                <div className="col-md-6">
                                    <div id="product-main-img">
                                        <div id="product-imgs">
                                            <Slider {...settings}>
                                                {JSON.parse(product.photo).map((photo, index) => (
                                                    <div key={index} className="product-preview">
                                                        <img src={`../img/${photo}`} alt={photo} style={{ width: '100%', height: 'auto', borderRadius: '10px' }} />
                                                    </div>
                                                ))}
                                            </Slider>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="product-details">
                                        <h2 className="product-name">{product.name}</h2>
                                        <h3 className="product-price">
                                            {product.price} VND <span className="product-old-price">{product.old_price} VND</span>
                                        </h3>
                                        <p>{product.description}</p>
                                        <div className="product-options">
                                            <div>
                                                <label>
                                                    Kích thước:
                                                    <select value={selectedSize} onChange={this.handleSizeChange} style={{ marginLeft: '10px', borderRadius: '5px', padding: '5px' }}>
                                                        <option value="">Chọn kích thước</option>
                                                        {stocks.map((stock, index) => (
                                                            <option key={index} value={stock.size}>{stock.size}</option>
                                                        ))}
                                                    </select>
                                                </label>
                                            </div>
                                            <div>
                                                <label>
                                                    Màu sắc:
                                                    <select value={selectedColor} onChange={this.handleColorChange} style={{ marginLeft: '10px', borderRadius: '5px', padding: '5px' }}>
                                                        <option value="">Chọn màu</option>
                                                        {stocks.map((stock, index) => (
                                                            <option key={index} value={stock.color}>{stock.color}</option>
                                                        ))}
                                                    </select>
                                                </label>
                                            </div>
                                            <div>
                                                <label>
                                                    Số lượng:
                                                    <input
                                                        type="number"
                                                        value={quantity}
                                                        onChange={this.handleQuantityChange}
                                                        min="1"
                                                        style={{ width: '60px', marginLeft: '10px', borderRadius: '5px', padding: '5px' }}
                                                    />
                                                </label>
                                            </div>
                                            <button
                                                className="btn btn-primary"
                                                onClick={this.handleAddToCart}
                                                disabled={cartLoading}
                                                style={{ marginTop: '10px' }}
                                            >
                                                {cartLoading ? <Spinner animation="border" size="sm" /> : 'Thêm vào giỏ hàng'}
                                            </button>
                                            <button
                                                className="btn btn-secondary"
                                                id={product.id}
                                                onClick={this.handleWishlist}
                                                style={{ marginTop: '10px', marginLeft: '10px' }}
                                            >
                                                Thêm vào yêu thích
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div style={{ marginTop: '20px' }}>
                        <h3>Đánh giá sản phẩm</h3>
                        <form onSubmit={this.handleReviewSubmit}>
                            <input
                                type="text"
                                name="name"
                                value={reviewData.name}
                                onChange={this.handleReviewInputChange}
                                placeholder="Tên của bạn"
                                required
                                style={{ marginBottom: '10px', width: '100%', borderRadius: '5px', padding: '10px' }}
                            />
                            <input
                                type="email"
                                name="email"
                                value={reviewData.email}
                                onChange={this.handleReviewInputChange}
                                placeholder="Email của bạn"
                                required
                                style={{ marginBottom: '10px', width: '100%', borderRadius: '5px', padding: '10px' }}
                            />
                            <textarea
                                name="review"
                                value={reviewData.review}
                                onChange={this.handleReviewInputChange}
                                placeholder="Nội dung đánh giá"
                                required
                                style={{ marginBottom: '10px', width: '100%', borderRadius: '5px', padding: '10px', height: '100px' }}
                            />
                            <select
                                name="rating"
                                value={reviewData.rating}
                                onChange={this.handleReviewInputChange}
                                style={{ marginBottom: '10px', borderRadius: '5px', padding: '5px' }}
                            >
                                <option value="1">1 Sao</option>
                                <option value="2">2 Sao</option>
                                <option value="3">3 Sao</option>
                                <option value="4">4 Sao</option>
                                <option value="5">5 Sao</option>
                            </select>
                            <button
                                type="submit"
                                className="btn btn-success"
                                disabled={reviewLoading}
                            >
                                {reviewLoading ? <Spinner animation="border" size="sm" /> : 'Gửi đánh giá'}
                            </button>
                        </form>
                        {/* <div className="reviews">
                            {reviews.map((review) => (
                                <div key={review.id} className="review">
                                    <h4>{review.name}</h4>
                                    <div className="product-rating">
                                        {[...Array(review.rating)].map((_, i) => (
                                            <i key={i} className="fa fa-star" style={{ color: '#f1c40f', marginRight: '2px' }}></i>
                                        ))}
                                    </div>
                                 
                                </div>
                            ))}
                        </div> */}
                    </div>
                </Modal.Body>
                <Footer />
            </div>
        );
    }
}

export default withRouter(ProductDetail);
