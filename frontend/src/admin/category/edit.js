// EditCategory.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

const EditCategory = () => {
    const { id } = useParams(); // Lấy id từ URL
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [error, setError] = useState('');

    // Lấy thông tin danh mục hiện tại
    useEffect(() => {
        const fetchCategory = async () => {
            try {
                const response = await axios.get(`http://127.0.0.1:8000/api/product/categories/${id}`);
                setName(response.data.name);
            } catch (err) {
                console.error(err);
                // Tắt thông báo lỗi ở đây để không hiển thị khi không thể tải thông tin
                // setError('Không thể tải thông tin danh mục.'); 
            }
        };
        fetchCategory();
    }, [id]);

    // Xử lý gửi form
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(''); // Xóa lỗi trước khi gửi

        try {
            const response = await axios.put(`http://127.0.0.1:8000/api/product/categories/${id}`, {
                name,
            });
            console.log('Cập nhật thành công:', response.data);
            navigate('/admin/categories'); // Điều hướng đến trang danh sách danh mục
        } catch (err) {
            console.error(err);
            setError('Cập nhật không thành công.'); // Hiển thị thông báo khi cập nhật không thành công
        }
    };

    return (
        <div>
            <h2>Chỉnh sửa danh mục</h2>
            {error && <p style={{ color: 'red' }}>{error}</p>} {/* Chỉ hiển thị thông báo lỗi khi cập nhật không thành công */}
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="name">Tên danh mục:</label>
                    <input
                        type="text"
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </div>
                <button type="submit">Cập nhật</button>
            </form>
        </div>
    );
};

export default EditCategory;
