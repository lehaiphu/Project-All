import React, { useState } from 'react';
import axios from 'axios';

const AddCategory = () => {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault(); // Ngăn chặn reload trang

    try {
      const response = await axios.post('http://127.0.0.1:8000/api/categories', {
        name: name,
      });
      setMessage('Danh mục đã được tạo thành công!');
      setName(''); // Reset input
      setError('');
    } catch (err) {
      setError('Đã xảy ra lỗi! Vui lòng thử lại.');
      setMessage('');
    }
  };

  return (
    <div>
      <h2>Thêm Danh Mục</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Tên Danh Mục:</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <button type="submit">Tạo Danh Mục</button>
      </form>
      {message && <p style={{ color: 'green' }}>{message}</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </div>
  );
};

export default AddCategory;
