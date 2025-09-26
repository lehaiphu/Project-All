import React, { Component } from 'react';
import Slider from 'react-slick';
import axios from 'axios';

class WidgetColumn extends Component {
    constructor(props) {
        super(props);
        
        this.state = {
            products: []
        };
    }

    componentDidMount() {
        this.getProducts();
    }

    getProducts() {
        axios.get(`http://127.0.0.1:8000/api/product/categories/1/top-selling`)
            .then((response) => {
                this.setState({
                    products: response.data // Store products in state
                });
            })
            .catch((error) => {
                console.log(error);
            });
    }

    render() {
        const { products } = this.state;

        // Slider settings
        const settings = {
            infinite: true,
            autoplay: true,
            speed: 300,
            dots: true,
            arrows: false,    
        };

        return (
            <div>
                <div className="products-widget-slick" data-nav="#slick-nav-1">
                    <Slider {...settings}>
                        {products.length > 0 ? (
                            products.map((product) => (
                                <div key={product.id} className="product-widget">
                                    <div className="product-img">
                                    <img src={require(`../../assets/img/${JSON.parse(product.photo)[0]}`)} alt={product.name} />
                                    </div>
                                    <div className="product-body">
                                        <p className="product-category">{product.category_name}</p>
                                        <h3 className="product-name">{product.name}</h3>
                                        <h4 className="product-price">${product.price}</h4>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div>No products to display.</div>
                        )}
                    </Slider>
                </div>
            </div>
        );
    }
}

class Widgets extends Component {
    render() {
        return (
            <div className="section">
                <div className="container">
                    <div className="row">
                        <div className="col-md-4 col-xs-6">
                            <WidgetColumn />
                        </div>					
                        
                        <div className="col-md-4 col-xs-6">
                            <WidgetColumn />
                        </div>

                        <div className="col-md-4 col-xs-6">
                            <WidgetColumn />	
                        </div>
                    </div>
                </div>
            </div>
        );
    }
}

export default Widgets;
