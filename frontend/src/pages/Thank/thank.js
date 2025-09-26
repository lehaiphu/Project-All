import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import confetti from 'canvas-confetti'; // Import thư viện pháo hoa
import Header from '../../layouts/Header';
import Footer from '../../layouts/Footer';
const Thank = ({ orderDetails, addUser }) => {
  const navigate = useNavigate();

  useEffect(() => {
    // Gọi API để lưu thông tin đơn hàng
    const saveOrder = async () => {
      try {
        const { items, note, userId } = orderDetails; // Lấy thông tin từ orderDetails

        // Tạo mảng chứa thông tin đơn hàng
        const orderData = items.map(item => ({
          user_id: userId,            // Thêm user_id
          stock_id: item.stock_id,    // Thêm stock_id
          quantity: item.quantity,     // Thêm quantity
          note: note || null,          // Thêm note (nếu có)
          status: 'pending',           // Thêm status
        }));

        // Gửi yêu cầu lưu thông tin đơn hàng
        const response = await axios.post('http://127.0.0.1:8000/api/product/orders', {
          items: orderData, // Gửi thông tin đơn hàng đã tạo
        }, {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`, // Nếu cần token
            'Content-Type': 'application/json',
          },
        });

        console.log('Order saved successfully:', response.data);

        // Lấy thông tin người dùng sau khi lưu đơn hàng thành công
        const token = localStorage.getItem('token');
        if (token) {
          getAuth(token);
        }

      } catch (error) {
        console.error('Error saving order:', error);
      }
    };

    saveOrder();

    // Tạo hiệu ứng pháo hoa khi trang hiển thị
    fireConfetti();

    // Tự động điều hướng về trang chủ sau 10 giây
    const timer = setTimeout(() => {
      navigate('/');
    }, 10000);

    return () => clearTimeout(timer);
  }, [navigate, orderDetails]);

  // Phương thức để lấy thông tin người dùng
  const getAuth = (token) => {
    axios.get('http://127.0.0.1:8000/api/auth', {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(result => {
      addUser(result.data.user); // Thêm thông tin người dùng vào Redux hoặc state
    })
    .catch(error => {
      console.error('Error fetching user data:', error);
    });
  };

  // Hàm để kích hoạt pháo hoa
  const fireConfetti = () => {
    const duration = 10 * 1000; // Thời gian bắn pháo hoa (5 giây)
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      // Pháo hoa ngẫu nhiên từ trái sang phải
      confetti(Object.assign({}, defaults, { particleCount, origin: { x: Math.random(), y: Math.random() - 0.2 } }));
    }, 250);
  };

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', backgroundColor: '#f9f9f9' }}>
                <Header />
    <div style={styles.container}>
      <div style={styles.card}>
        <img
          src="../img/tks.gif" // Thay đường dẫn hình ảnh của bạn
          alt="Order Success"
          style={styles.image}
        />
        <h1 style={styles.title}>Cảm ơn bạn đã đặt hàng!</h1>
        <p style={styles.message}>
          Chúng tôi đã nhận được đơn hàng của bạn và sẽ xử lý trong thời gian sớm nhất.
        </p>
        <p style={styles.redirectMessage}>Bạn sẽ được chuyển về trang chủ trong 10 giây...</p>
      </div>
    </div>
    <div style={{ fontFamily: 'Arial, sans-serif', backgroundColor: '#f9f9f9' }}>
                <Footer />
                </div>
    </div>
    
  );
};

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    backgroundColor: '#f0f0f0', // Màu nền nhẹ nhàng cho trang
    padding: '20px',
  },
  card: {
    backgroundColor: '#ffffff',
    padding: '20px',
    borderRadius: '8px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)', // Tạo cảm giác nổi cho khung
    textAlign: 'center',
    maxWidth: '400px',
    width: '100%',
  },
  image: {
    width: '80%', // Kích thước nhỏ hơn cho hình ảnh
    height: 'auto',
    marginBottom: '15px',
    borderRadius: '5px',
  },
  title: {
    fontSize: '1.8rem',
    fontWeight: '600',
    color: '#333',
    marginBottom: '10px',
  },
  message: {
    fontSize: '1rem',
    color: '#666',
    marginBottom: '15px',
  },
  redirectMessage: {
    fontSize: '0.9rem',
    color: '#999',
    marginBottom: '15px',
  },
};

export default Thank;
