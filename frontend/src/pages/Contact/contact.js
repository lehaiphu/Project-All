import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import Header from '../../layouts/Header';
import Footer from '../../layouts/Footer';
const ContactPage = () => {
  const navigate = useNavigate(); // Khởi tạo navigate
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: '',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });
    };

    const handleSubmit = async (e) => {
      e.preventDefault();
      try {
          const response = await fetch('http://127.0.0.1:8000/api/contacts', {
              method: 'POST',
              headers: {
                  'Content-Type': 'application/json',
                  'X-Requested-With': 'XMLHttpRequest',
                  'Accept': 'application/json',
              },
              body: JSON.stringify(formData),
          });

          if (!response.ok) {
              const errorData = await response.json();
              throw new Error(errorData.message || 'Server Error');
          }

          const data = await response.json();
          alert(data.message);
          setFormData({ name: '', email: '', subject: '', message: '' }); // Reset form
          
          // Navigate to the homepage
          navigate('/'); // Chuyển hướng về trang chính
      } catch (error) {
          console.error('Error:', error);
          alert('Something went wrong: ' + error.message);
      }
  };
  
    return (
        <div style={{ fontFamily: 'Arial, sans-serif', backgroundColor: '#f9f9f9' }}>
                <Header />
        <div style={styles.container}>
            <h2 style={styles.title}>Liên Hệ Chúng Tôi</h2>
            <form onSubmit={handleSubmit} style={styles.form}>
                <input 
                    type="text" 
                    name="name" 
                    placeholder="Tên" 
                    value={formData.name} 
                    onChange={handleChange} 
                    required 
                    style={styles.input} 
                />
                <input 
                    type="email" 
                    name="email" 
                    placeholder="Email" 
                    value={formData.email} 
                    onChange={handleChange} 
                    required 
                    style={styles.input} 
                />
                <input 
                    type="text" 
                    name="subject" 
                    placeholder="Chủ đề" 
                    value={formData.subject} 
                    onChange={handleChange} 
                    required 
                    style={styles.input} 
                />
                <textarea 
                    name="message" 
                    placeholder="Nội dung" 
                    value={formData.message} 
                    onChange={handleChange} 
                    required 
                    style={styles.textarea} 
                />
                <button type="submit" style={styles.button}>Gửi</button>
            </form>
        </div>
        <div style={{ fontFamily: 'Arial, sans-serif', backgroundColor: '#f9f9f9' }}>
                <Footer />
                </div>
        </div>
         
    );
};

const styles = {
    container: {
        maxWidth: '600px',
        margin: '0 auto',
        padding: '20px',
        backgroundColor: '#f9f9f9',
        borderRadius: '8px',
        boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)',
    },
    title: {
        textAlign: 'center',
        color: '#333',
        marginBottom: '20px',
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '15px',
    },
    input: {
        padding: '10px',
        border: '1px solid #ccc',
        borderRadius: '5px',
        fontSize: '16px',
        outline: 'none',
        transition: 'border 0.3s',
    },
    input: {
        padding: '10px',
        border: '1px solid #ccc',
        borderRadius: '5px',
        fontSize: '16px',
        outline: 'none',
        transition: 'border 0.3s',
    },
    textarea: {
        padding: '10px',
        border: '1px solid #ccc',
        borderRadius: '5px',
        fontSize: '16px',
        outline: 'none',
        resize: 'vertical',
        minHeight: '100px',
        transition: 'border 0.3s',
    },
    button: {
        padding: '10px',
        backgroundColor: '#28a745',
        border: 'none',
        borderRadius: '5px',
        color: '#fff',
        fontSize: '16px',
        cursor: 'pointer',
        transition: 'background-color 0.3s',
    },
};

// Hover effects for input fields and button
const handleFocus = (e) => {
    e.target.style.border = '1px solid #007bff';
};

const handleBlur = (e) => {
    e.target.style.border = '1px solid #ccc';
};

const handleButtonHover = (e) => {
    e.target.style.backgroundColor = '#218838';
};

const handleButtonLeave = (e) => {
    e.target.style.backgroundColor = '#28a745';
};

export default ContactPage;
