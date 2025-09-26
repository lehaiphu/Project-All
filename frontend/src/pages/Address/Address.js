import React, { useState } from 'react';
import axios from 'axios';
import { Form, Button, Container, Row, Col, Card } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import 'bootstrap/dist/css/bootstrap.min.css';
import Footer from '../../layouts/Footer';
import Header from '../../layouts/Header';

const DiaChiForm = () => {
    const [formData, setFormData] = useState({
        firstname: '',
        lastname: '',
        address: '',
        city: '',
        country: '',
        zip: '',
        telephone: '',
    });

    const navigate = useNavigate(); // Khai báo useNavigate

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://127.0.0.1:8000/api/diachi', formData);
            alert(response.data.message);
        } catch (error) {
            console.error('Error:', error);
            alert('Đã xảy ra lỗi. Vui lòng thử lại.');
        }
    };

    return (
      <div style={{ fontFamily: 'Arial, sans-serif', backgroundColor: '#f9f9f9' }}>
            <Header />
            <Container className="mt-5">
                <Row className="justify-content-center">
                    <Col md={6}>
                        <Card>
                            <Card.Header className="text-center">
                                <h3>Vui Lòng Nhập Địa Chỉ</h3>
                            </Card.Header>
                            <Card.Body>
                                <Form onSubmit={handleSubmit}>
                                    {Object.keys(formData).map((key) => (
                                        <Form.Group key={key} controlId={key}>
                                            <Form.Label>{key.charAt(0).toUpperCase() + key.slice(1)}</Form.Label>
                                            <Form.Control
                                                type="text"
                                                name={key}
                                                value={formData[key]}
                                                onChange={handleChange}
                                                required
                                            />
                                        </Form.Group>
                                    ))}
                                    <Button variant="primary" type="submit" className="w-100">
                                        Tiếp Tục Thanh Toán
                                    </Button>
                                </Form>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
            <Footer />
      </div>
    );
};

export default DiaChiForm;
