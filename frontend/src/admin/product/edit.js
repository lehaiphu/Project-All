import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

const EditProduct = () => {
    const { id } = useParams(); // Get product ID from URL
    const navigate = useNavigate();

    const [product, setProduct] = useState({
        name: '',
        description: '',
        price: '',
        category_id: '',
        brand: '',
        details: '',
    });
    const [categories, setCategories] = useState([]);
    const [errorMessages, setErrorMessages] = useState({});
    
    const fetchProduct = async () => {
        try {
            const response = await axios.get(`http://127.0.0.1:8000/api/products/${id}`);
            setProduct(response.data);
        } catch (error) {
            console.error('Error fetching product:', error);
        }
    };

    const fetchCategories = async () => {
        try {
            const response = await axios.get('http://127.0.0.1:8000/api/product/categories');
            setCategories(response.data);
        } catch (error) {
            console.error('Error fetching categories:', error);
        }
    };

    useEffect(() => {
        fetchProduct();
        fetchCategories();
    }, [id]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setProduct((prevProduct) => ({
            ...prevProduct,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append('name', product.name);
        formData.append('description', product.description);
        formData.append('price', product.price);
        formData.append('category_id', product.category_id);
        formData.append('brand', product.brand);
        formData.append('details', product.details);

        try {
            await axios.post(`http://127.0.0.1:8000/api/products/${id}`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    Authorization: `Bearer ${localStorage.getItem('token')}`,
                },
            });
            alert('Product updated successfully!');
            navigate('/admin/products');
        } catch (error) {
            if (error.response && error.response.status === 422) {
                setErrorMessages(error.response.data.errors);
            } else {
                console.error('Error updating product:', error);
            }
        }
    };

    return (
        <div style={styles.container}>
            <h2 style={styles.title}>Edit Product</h2>
            <form onSubmit={handleSubmit} style={styles.form}>
                <label style={styles.label}>Name:</label>
                <input
                    type="text"
                    name="name"
                    value={product.name}
                    onChange={handleInputChange}
                    style={styles.input}
                />
                {errorMessages.name && <p style={styles.error}>{errorMessages.name}</p>}

                <label style={styles.label}>Description:</label>
                <textarea
                    name="description"
                    value={product.description}
                    onChange={handleInputChange}
                    style={styles.textarea}
                />
                {errorMessages.description && <p style={styles.error}>{errorMessages.description}</p>}

                <label style={styles.label}>Price:</label>
                <input
                    type="number"
                    name="price"
                    value={product.price}
                    onChange={handleInputChange}
                    style={styles.input}
                />
                {errorMessages.price && <p style={styles.error}>{errorMessages.price}</p>}

                <label style={styles.label}>Category:</label>
                <select
                    name="category_id"
                    value={product.category_id}
                    onChange={handleInputChange}
                    style={styles.select}
                >
                    <option value="">Select Category</option>
                    {categories.map((category) => (
                        <option key={category.id} value={category.id}>
                            {category.name}
                        </option>
                    ))}
                </select>
                {errorMessages.category_id && <p style={styles.error}>{errorMessages.category_id}</p>}

                <label style={styles.label}>Brand:</label>
                <input
                    type="text"
                    name="brand"
                    value={product.brand}
                    onChange={handleInputChange}
                    style={styles.input}
                />
                {errorMessages.brand && <p style={styles.error}>{errorMessages.brand}</p>}

                <label style={styles.label}>Details:</label>
                <textarea
                    name="details"
                    value={product.details}
                    onChange={handleInputChange}
                    style={styles.textarea}
                />
                {errorMessages.details && <p style={styles.error}>{errorMessages.details}</p>}

                <button type="submit" style={styles.button}>Update Product</button>
            </form>
        </div>
    );
};

const styles = {
    container: {
        maxWidth: '600px',
        margin: '0 auto',
        padding: '20px',
        border: '1px solid #ddd',
        borderRadius: '8px',
        backgroundColor: '#f9f9f9',
    },
    title: {
        textAlign: 'center',
        color: '#333',
        marginBottom: '20px',
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
    },
    label: {
        fontWeight: 'bold',
        marginBottom: '5px',
    },
    input: {
        padding: '10px',
        marginBottom: '15px',
        border: '1px solid #ddd',
        borderRadius: '4px',
    },
    textarea: {
        padding: '10px',
        marginBottom: '15px',
        border: '1px solid #ddd',
        borderRadius: '4px',
    },
    select: {
        padding: '10px',
        marginBottom: '15px',
        border: '1px solid #ddd',
        borderRadius: '4px',
    },
    button: {
        padding: '10px',
        backgroundColor: '#4CAF50',
        color: '#fff',
        fontWeight: 'bold',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
    },
    error: {
        color: 'red',
        fontSize: '0.9em',
        marginTop: '-10px',
        marginBottom: '10px',
    },
};

export default EditProduct;
