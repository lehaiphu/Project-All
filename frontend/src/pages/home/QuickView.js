import React, { useState, useEffect } from 'react'
import axios from 'axios'
import Modal from 'react-bootstrap/Modal'
import Button from 'react-bootstrap/Button'
import Slider from 'react-slick'
import Spinner from 'react-bootstrap/Spinner'
import { connect } from 'react-redux'
import { Link } from 'react-router-dom'


function QuickView(props) {
    
    const [userId, setUserId] = useState('')
    const [loading, setloading] = useState(true)
    const [cartLoading, setCartLoading] = useState(false)
    const [cartButtonInit, setCartButtonInit] = useState(true)
    const [productId, setProductId] = useState('')
    const [product, setProduct] = useState('')
    const [stocks, setStocks] = useState([])
    const [selectedSize, setSelectedSize] = useState('')
    const [selectedColor, setSelectedColor] = useState('')
    const [cartCount, setCartCount] = useState('')
    const [quantity, setQuantity] = useState(1)
    const [avaibleQuantity, setAvaibleQuantity] = useState('')
    const [settings] = useState({
        dots: false,
        arrows: false,
        infinite: true,
        speed: 300,
        slidesToShow: 1,
        slidesToScroll: 1
    })
 
    const handleClose = () => {
        props.updateCartCount(cartCount)
        props.hideQuickView()
    }

    function getProduct(id) {
        setloading(true)
        axios.get(`http://127.0.0.1:8000/api/products/${id}`).then((
            response
        ) => {
            setProductId(id)
            setProduct(response.data)
            setStocks([...response.data.stocks])
            setloading(false)
        })
    }

    function handleClick() {

        setCartLoading(true)
        setCartButtonInit(false)

        let stock = stocks.filter(item => (item.size == selectedSize && item.color == selectedColor))
        stock = stock[0]

        if(localStorage.getItem('token')) {
            axios.post('http://127.0.0.1:8000/api/product/cart-list', {
                stockId: stock.id,
                quantity: quantity
            }, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}`}
            }).then(response => {
                setCartCount(response.data)
                setCartLoading(false)
            })

        } else {
            let cartItem = [
                {
                    'stock_id': stock.id,
                    'quantity': quantity
                }
            ]
            
            let items = []
            
            if(localStorage.getItem('cartList')) {
                items = JSON.parse(localStorage.getItem('cartList'))

                items.map(item => {
                    if (item[0].stock_id == stock.id) {
                        if (avaibleQuantity > (item[0].quantity + quantity))
                            item[0].quantity += quantity
                        else
                            item[0].quantity = avaibleQuantity
                            
                        cartItem = '';
                    } 
                })
            }
            
            if(cartItem)
                items.unshift(cartItem) 
            setCartCount(items.length)
            localStorage.setItem('cartList', JSON.stringify(items))
            setCartLoading(false)
        }
    }

    function handleChange(e) {

        const value = e.target.value
        
        if (e.target.className === 'input-select') {
            var found = false
            stocks.map( (stock) => {
                if (stock.size == value && !found) {
                    setSelectedSize(value)
                    setAvaibleQuantity(stock.quantity)
                    found = true
                }
                if (stock.color == value) {
                    setSelectedColor(value)
                    setAvaibleQuantity(stock.quantity)
                }
                
            })
        }

        if (e.target.className === 'qty-up') {
            if( quantity < avaibleQuantity)
                setQuantity(parseInt(quantity) + 1)
        } else if(e.target.className === 'qty-down') {
            if( quantity > 1)
                setQuantity(parseInt(quantity) - 1)
        }

        if(e.target.type == 'number') {
            if (avaibleQuantity >= value )
                setQuantity(value)
            else if (value < 1)
                setQuantity(1)
        }
    }

    function handleMouseLeave() {
        setCartButtonInit(true)
    }

    function handleWishlist(e) {

        e.preventDefault()

		if(!localStorage.getItem('token')) {
			this.props.showLogin()
		} else {
			axios.post('http://127.0.0.1:8000/api/product/wishlist', {
				productId: e.target.id
			}, {
				headers: { Authorization: `Bearer ${localStorage.getItem('token')}`}
			}).then(response => {
				if(response.status === 200) {
					props.updateWishlistCount(response.data)
					props.showToast('Đã Thêm Vào Trang Yêu Thích!')
				} 
			}).catch(error => {
				props.showToast('Product is already in the wishlist!')
			})
		}
	}

    useEffect(() => {

        if(props.productId > 0 ) {
            if(productId != props.productId) {
                setProduct('')
                setStocks([])
                setSelectedSize('')
                setSelectedColor('')
                setAvaibleQuantity('')
            }
            
            getProduct(props.productId)
        }
        

    }, [props.productId])


    return (
        <React.Fragment>
        <Modal size="lg" show={props.showModal} onHide={handleClose}>
                
                <Modal.Header closeButton>
                    <Modal.Title>
                        { product && product.name}
                    </Modal.Title>
                </Modal.Header>
                <Modal.Body>
                {loading ? <div className="spinner-container"><Spinner animation="border" /></div> :
                product && <React.Fragment>
                        <div>
                            <div id="product-img-container" className="col-md-6">
                            {/* <!-- Product thumb imgs --> */}
                            <div id="product-imgs">
                            <Slider {...settings}>
                                    {JSON.parse(product.photo).map( (photo, index) => (
                                        <div key={index} className="product-preview">
                                          <img src={require(`../../assets/img/${JSON.parse(product.photo)[0]}`)} alt={product.name} 
                                          style={{ width: '300px', height: 'auto'}}/>
                                        </div>
                                    ))}
                            </Slider>
                            </div>
                            {/* <!-- /Product thumb imgs -->*/}
                            </div>
                            <div id="product-detail-container" className="col-md-6">
                            {/*<!-- Product details -->*/}
  
                                <div className="product-details">
                                    <h2 className="product-name">{product.name}</h2>
                                    <div>
                                        <div className="product-rating">
                                            <i className={ product.review >= 1 ? "fa fa-star" : (product.review > 0 && product.review < 1) ? "fa fa-star-half-o" : "fa fa-star-o"}></i>
                                            <i className={ product.review >= 2 ? "fa fa-star" : (product.review > 1 && product.review < 2) ? "fa fa-star-half-o" : "fa fa-star-o"}></i>
                                            <i className={ product.review >= 3 ? "fa fa-star" : (product.review > 2 && product.review < 3) ? "fa fa-star-half-o" : "fa fa-star-o"}></i>
                                            <i className={ product.review >= 4 ? "fa fa-star" : (product.review > 3 && product.review < 4) ? "fa fa-star-half-o" : "fa fa-star-o"}></i>
                                            <i className={ product.review == 5 ? "fa fa-star" : (product.review > 4 && product.review < 5) ? "fa fa-star-half-o" : "fa fa-star-o"}></i>
                                        </div>
                                        <a className="review-link" href="">{product.num_reviews} Review(s) | Add your review</a>
                                    </div>
                                    <div>
                                        {
                                            (new Date(product.sale_expires).getTime() > new Date().getTime()) ? 
                                            <h3 className="product-price">{product.price - (product.price * product.sale)}VND <del className="product-old-price">{product.price} VND</del></h3>
                                            :
                                            <h3 className="product-price">{product.price} VND</h3>
                                        }                                        
                                        <span className="product-available">{avaibleQuantity ? 'In' : 'Out of'} Stock</span>
                                    </div>
                                    <sub>{(avaibleQuantity ? 'Only ' : 'There are ')} {avaibleQuantity} item(s) </sub>   
                                    <p>{product.description}</p>

                                    <div className="product-options" >
                                        <label>
                                            Size
                                            <select className="input-select" onChange={handleChange}>
                                                { stocks.length && [...new Set(stocks.map(stock => stock.size))].map((stockSize,index) => (
                                                    <React.Fragment key={index}>
                                                        { (selectedSize == '' && index == 0) && setSelectedSize(stockSize)}
                                                        <option value={stockSize}>{stockSize}</option>
                                                    </React.Fragment>
                                                ))}
                                            </select>
                                        </label>
                                        <label>
                                            Color
                                            <select className="input-select" onChange={handleChange}>
                                                { stocks.length && stocks.map( (stock, index) => (
                                                    <React.Fragment key={stock.id}>
                                                        { (selectedColor === '' && index == 0) && setSelectedColor(stock.color)}
                                                        { (avaibleQuantity === '' && index == 0) && setAvaibleQuantity(stock.quantity)}
                                                        { selectedSize === stock.size && <option value={stock.color}>{stock.color}</option>}
                                                    </React.Fragment>
                                                ))}
                                            </select>
                                        </label>
                                    </div>

                                    <div className="add-to-cart">
                                        <div className="qty-label">
                                            Qty
                                            <div className="input-number">
                                                <input type="number" disabled={!avaibleQuantity} value={avaibleQuantity ? quantity : 0} onChange={handleChange} />
                                                <span className="qty-up" onClick={handleChange} >+</span>
                                                <span className="qty-down" onClick={handleChange} >-</span>
                                            </div>
                                        </div>
                                        <button
  onClick={handleClick}
  disabled={!avaibleQuantity}
  style={{
    backgroundColor: avaibleQuantity ? '#28a745' : '#ccc', // Màu xanh khi có hàng, xám khi hết hàng
    color: '#fff',
    border: 'none',
    borderRadius: '30px', // Bo tròn góc để tạo cảm giác mềm mại
    padding: '0.5rem 1rem', // Kích thước nhỏ hơn
    fontSize: '0.9rem', // Kích thước chữ nhỏ hơn
    cursor: avaibleQuantity ? 'pointer' : 'not-allowed', // Đổi con trỏ khi không có hàng
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'background-color 0.3s, transform 0.2s',
    boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.1)',
    fontWeight: 'bold',
    
  }}
  onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'} // Phóng to nút khi hover
  onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'} // Quay lại kích thước cũ
>
  {cartLoading ? (
    <>
      <Spinner
        as="span"
        animation="border"
        size="sm"
        role="status"
        aria-hidden="true"
        style={{ marginRight: '0.5rem' }}
      />
      Đang thêm...
    </>
  ) : (
    <>
      <span style={{ marginRight: '0.5rem' }}>🛒</span>
      {cartButtonInit ? 'Thêm vào giỏ' : 'Đã thêm'}
    </>
  )}
</button>




                                    </div>

                                    <ul className="product-btns">
                                        <li><a id={product.id} onClick={handleWishlist} href="#"><i id={product.id} onClick={handleWishlist} className="fa fa-heart-o"></i> Yêu Thích</a></li>
                                    </ul>

                                    <ul className="product-links">
                                        <li>Category:</li>
                                        <li><a href="#">{product.category.name}</a></li>
                                    </ul>

                                    <ul className="product-links">
                                        <li>Share:</li>
                                        <li><a href="#"><i className="fa fa-facebook"></i></a></li>
                                        <li><a href="#"><i className="fa fa-twitter"></i></a></li>
                                        <li><a href="#"><i className="fa fa-google-plus"></i></a></li>
                                        <li><a href="#"><i className="fa fa-envelope"></i></a></li>
                                    </ul>
                                    <Link to={`/detailProduct/${props.productId}`}>
    <Button
        bsPrefix="qv"
        style={{
            backgroundColor: '#3498db', // Màu nền nút
            color: '#fff', // Màu chữ
            border: 'none', // Bỏ đường viền
            padding: '10px 20px', // Khoảng cách trong
            borderRadius: '5px', // Góc bo tròn
            fontSize: '16px', // Kích thước chữ
            cursor: 'pointer',
            transition: 'all 0.3s ease', // Hiệu ứng chuyển đổi
        }}
        onMouseEnter={(e) => {
            e.target.style.backgroundColor = '#2980b9'; // Màu nền khi hover
            e.target.style.transform = 'scale(1.05)'; // Phóng to nhẹ
        }}
        onMouseLeave={(e) => {
            e.target.style.backgroundColor = '#3498db'; // Trở về màu gốc
            e.target.style.transform = 'scale(1)'; // Trở về kích thước gốc
        }}
    >
        <span>View More</span>
    </Button>
</Link>

                                </div>
                                {/* <!-- /Product details --> */}
                                </div>
                            </div>
                            
                    </React.Fragment>}
                </Modal.Body>
        </Modal>
        </React.Fragment>
    )
}

const mapStateToProps = state => {
    return {
        productId: state.product_id,
        showModal: state.show_modal
    }
}

const mapDispatchToProps = dispatch => {
    return {
        updateCartCount: ( (count) => dispatch({type: 'CART_COUNT', value: count})),
        updateWishlistCount: ( (count) => dispatch({type: 'WISHLIST_COUNT', value: count})),
        showToast: ( (msg) => dispatch({type: 'SHOW_TOAST', value: msg})),
        hideQuickView: ( () => dispatch({type: 'MODAL_CONTROL', value: false}))
    }
}

export default connect(mapStateToProps, mapDispatchToProps)(QuickView)