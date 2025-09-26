import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const response = await axios.post('http://127.0.0.1:8000/api/login', { email, password });
      const { token, user } = response.data; // Giả sử bạn nhận được token và user từ API

      // Lưu token vào localStorage
      localStorage.setItem('token', token);

      // Kiểm tra vai trò người dùng
      const { role_id } = user;
      if (role_id === 1) {
        navigate('/admin'); // Điều hướng đến trang admin
        console.log('Đăng nhập thành công', response.data);
      } else {
        setError('Bạn không có quyền truy cập.');
      }
    } catch (err) {
      setError('Email hoặc mật khẩu không đúng.');
    }
  };

  return (
    <div style={styles.adminLoginContainer}>
      <div style={styles.adminLoginForm}>
        <h2 style={styles.header}>Đăng nhập Admin</h2>
        <form onSubmit={handleSubmit}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Email:</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={styles.formControl}
            />
          </div>
          <div style={styles.formGroup}>
            <label style={styles.label}>Mật khẩu:</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={styles.formControl}
            />
          </div>
          {error && <p style={styles.errorMessage}>{error}</p>}
          <button type="submit" style={styles.btnSubmit}>Đăng nhập</button>
        </form>
      </div>
    </div>
  );
};

// Đối tượng chứa các kiểu CSS
const styles = {
  adminLoginContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    backgroundColor: '#f7f9fc',
  },
  adminLoginForm: {
    backgroundColor: 'white',
    padding: '2rem',
    borderRadius: '10px',
    boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)',
    width: '400px',
  },
  header: {
    textAlign: 'center',
    color: '#333',
    marginBottom: '1.5rem',
  },
  formGroup: {
    marginBottom: '1rem',
  },
  label: {
    display: 'block',
    marginBottom: '0.5rem',
    color: '#555',
  },
  formControl: {
    width: '100%',
    padding: '0.5rem',
    border: '1px solid #ccc',
    borderRadius: '5px',
    transition: 'border-color 0.3s',
  },
  errorMessage: {
    color: 'red',
    textAlign: 'center',
    marginTop: '1rem',
  },
  btnSubmit: {
    width: '100%',
    padding: '0.5rem',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    transition: 'background-color 0.3s',
  },
};

export default AdminLogin;
