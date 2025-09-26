import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

// Tạo Context
const AuthContext = createContext();

// Custom hook để sử dụng AuthContext
export const useAuth = () => {
    return useContext(AuthContext);
};

// Provider để cung cấp thông tin xác thực cho các component con
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null); // Trạng thái người dùng
    const [token, setToken] = useState(() => localStorage.getItem('token')); // Lấy token từ localStorage

    // Hook useEffect để lấy thông tin người dùng khi token thay đổi
    useEffect(() => {
        if (token) {
            const fetchUserData = async () => {
                try {
                    const response = await axios.get('http://127.0.0.1:8000/api/auth', {
                        headers: {
                            Authorization: `Bearer ${token}`, // Gửi token trong header
                        },
                    });
                    setUser(response.data); // Cập nhật thông tin người dùng
                } catch (error) {
                    console.error('Failed to fetch user data:', error);
                    logout(); // Nếu có lỗi trong việc lấy dữ liệu, đăng xuất
                }
            };
            fetchUserData();
        } else {
            setUser(null); // Nếu không có token, thiết lập người dùng là null
        }
    }, [token]);

    // Hàm để đăng nhập
    const login = (userData, authToken) => {
        setUser(userData); // Cập nhật trạng thái người dùng
        setToken(authToken); // Cập nhật token
        localStorage.setItem('token', authToken); // Lưu token vào localStorage
    };

    // Hàm để đăng xuất
    const logout = () => {
        setUser(null); // Xóa thông tin người dùng
        setToken(null); // Xóa token
        localStorage.removeItem('token'); // Xóa token khỏi localStorage
    };

    // Trả về giá trị context để sử dụng trong các component con
    return (
        <AuthContext.Provider value={{ user, login, logout, token }}>
            {children}
        </AuthContext.Provider>
    );
};
