import React, { Component } from 'react';
import axios from 'axios';

class NewsLetter extends Component { 
    constructor() {
        super();
        this.handleSubmit = this.handleSubmit.bind(this);
        this.handleChange = this.handleChange.bind(this);
        this.state = {
            email: '',
            carBrand: '',
            responseMessage: '',
        };
    }

    handleChange(event) {
        const { name, value } = event.target;
        this.setState({ [name]: value });
    }

    handleSubmit(event) {
        event.preventDefault();

        axios.post('http://127.0.0.1:8000/api/consultation', {
            email: this.state.email,
            carBrand: this.state.carBrand
        }).then(response => {
            this.setState({ responseMessage: response.data.message });
        }).catch(error => {
            console.error("There was an error submitting the form!", error);
        });
    }
    
    render() {    
        const containerStyle = {
            background: `url('your-background-image.jpg') no-repeat center center fixed`,
            backgroundSize: 'cover',
            padding: '50px 0',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
        };

        const formStyle = {
            maxWidth: '800px',
            background: 'rgba(255, 255, 255, 0.8)',
            padding: '20px',
            borderRadius: '8px',
            boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
            textAlign: 'center',
        };

        const inputStyle = {
            width: 'calc(100% - 20px)',
            padding: '10px',
            margin: '10px 0',
            borderRadius: '4px',
            border: '1px solid #ddd',
            boxSizing: 'border-box',
        };

        const buttonStyle = {
            padding: '10px 20px',
            backgroundColor: '#007bff',
            border: 'none',
            borderRadius: '4px',
            color: 'white',
            fontSize: '16px',
            cursor: 'pointer',
            transition: 'background-color 0.3s',
        };

        const buttonHoverStyle = {
            ...buttonStyle,
            backgroundColor: '#0056b3',
        };

        const socialLinksStyle = {
            listStyle: 'none',
            padding: 0,
            display: 'flex',
            justifyContent: 'center',
            marginTop: '20px',
        };

        const socialLinkStyle = {
            margin: '0 10px',
        };

        const socialIconStyle = {
            color: '#333',
            fontSize: '24px',
            textDecoration: 'none',
            transition: 'color 0.3s',
        };

        const socialIconHoverStyle = {
            ...socialIconStyle,
            color: '#007bff',
        };

        return(
            <div style={containerStyle}>
                <div style={formStyle}>
                    <p>Hãy nhập email của bạn và chọn loại xe để đăng ký tư vấn từ <strong>SuperCar</strong></p>
                    <form onSubmit={this.handleSubmit}> 
                        <input
                            style={inputStyle}
                            name="email"
                            type="email"
                            placeholder="Nhập Email của bạn"
                            value={this.state.email}
                            onChange={this.handleChange}
                            required
                        />
                        <select
                            style={inputStyle}
                            name="carBrand"
                            value={this.state.carBrand}
                            onChange={this.handleChange}
                            required
                        >
                            <option value="">Chọn loại xe</option>
                            <option value="Audi">Audi</option>
                            <option value="Lamborghini">Lamborghini</option>
                            <option value="BMW">BMW</option>
                            <option value="Ferrari">Ferrari</option>
                        </select>
                        <button
                            style={buttonStyle}
                            onMouseOver={(e) => e.target.style.backgroundColor = buttonHoverStyle.backgroundColor}
                            onMouseOut={(e) => e.target.style.backgroundColor = buttonStyle.backgroundColor}
                            type="submit"
                        >
                            Đăng Ký Tư Vấn
                        </button>
                    </form>
                    <h5><b>{this.state.responseMessage}</b></h5>
                    <ul style={socialLinksStyle}>
                        <li style={socialLinkStyle}>
                            <a href="#" style={socialIconStyle} onMouseOver={(e) => e.target.style.color = socialIconHoverStyle.color} onMouseOut={(e) => e.target.style.color = socialIconStyle.color}><i className="fa fa-facebook"></i></a>
                        </li>
                        <li style={socialLinkStyle}>
                            <a href="#" style={socialIconStyle} onMouseOver={(e) => e.target.style.color = socialIconHoverStyle.color} onMouseOut={(e) => e.target.style.color = socialIconStyle.color}><i className="fa fa-twitter"></i></a>
                        </li>
                        <li style={socialLinkStyle}>
                            <a href="#" style={socialIconStyle} onMouseOver={(e) => e.target.style.color = socialIconHoverStyle.color} onMouseOut={(e) => e.target.style.color = socialIconStyle.color}><i className="fa fa-instagram"></i></a>
                        </li>
                        <li style={socialLinkStyle}>
                            <a href="#" style={socialIconStyle} onMouseOver={(e) => e.target.style.color = socialIconHoverStyle.color} onMouseOut={(e) => e.target.style.color = socialIconStyle.color}><i className="fa fa-pinterest"></i></a>
                        </li>
                    </ul>
                </div>
            </div>
        );
    }
}

export default NewsLetter;
