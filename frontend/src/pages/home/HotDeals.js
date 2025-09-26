import React, { useState, useRef, useEffect } from 'react';

const HotDeals = () => {
  const [endDate, setEndDate] = useState('');
  const [timerDays, setTimerDays] = useState('00');
  const [timerHours, setTimerHours] = useState('00');
  const [timerMinutes, setTimerMinutes] = useState('00');
  const [timerSeconds, setTimerSeconds] = useState('00');

  const interval = useRef(null);

  const startTimer = () => {
    const countDownDate = new Date(endDate).getTime();

    interval.current = setInterval(() => {
      const now = new Date().getTime();
      const distance = countDownDate - now;

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      if (distance < 0) {
        clearInterval(interval.current);
        setTimerDays('00');
        setTimerHours('00');
        setTimerMinutes('00');
        setTimerSeconds('00');
      } else {
        setTimerDays(days < 10 ? `0${days}` : days);
        setTimerHours(hours < 10 ? `0${hours}` : hours);
        setTimerMinutes(minutes < 10 ? `0${minutes}` : minutes);
        setTimerSeconds(seconds < 10 ? `0${seconds}` : seconds);
      }
    }, 1000);
  };

  useEffect(() => {
    if (!endDate) {
      const futureDate = new Date();
      futureDate.setHours(futureDate.getHours() + 1); // 1 hour from now
      setEndDate(futureDate.toISOString());
    }

    if (endDate) {
      startTimer();
      return () => clearInterval(interval.current);
    }
  }, [endDate]);

  const formattedEndDate = new Date(endDate).toLocaleString('vi-VN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
  });

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>🌟 Ưu đãi lớn 🌟</h2>
        <p style={styles.expiry}>Hết hạn vào: {formattedEndDate}</p>
        <div style={styles.timer}>
          <div style={styles.timerItem}>
            <h3>{timerDays}</h3>
            <span>Ngày</span>
          </div>
          <div style={styles.timerItem}>
            <h3>{timerHours}</h3>
            <span>Giờ</span>
          </div>
          <div style={styles.timerItem}>
            <h3>{timerMinutes}</h3>
            <span>Phút</span>
          </div>
          <div style={styles.timerItem}>
            <h3>{timerSeconds}</h3>
            <span>Giây</span>
          </div>
        </div>
        <p style={styles.discount}>🛒 Giảm 20% khi mua!</p>
        <a href="#" style={styles.buyButton}>Mua ngay</a>
      </div>
    </div>
  );
};

const styles = {
  container: {
    backgroundColor: '#e0f7fa',
    padding: '10px 5px', // Giảm padding tổng thể
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '50vh',
    animation: 'fadeIn 1s ease',
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: '12px', // Giảm border-radius
    boxShadow: '0 8px 20px rgba(0, 0, 0, 0.2)',
    padding: '30px', // Giảm padding trong card
    textAlign: 'center',
    transition: 'transform 0.3s, box-shadow 0.3s',
    maxWidth: '400px', // Giới hạn chiều rộng tối đa
    width: '100%', // Cho phép card có chiều rộng 100%
  },
  title: {
    fontSize: '2rem', // Giảm kích thước tiêu đề
    color: '#00796b',
    marginBottom: '10px',
    transition: 'color 0.3s ease',
  },
  expiry: {
    fontSize: '1rem', // Giảm kích thước văn bản
    marginBottom: '15px',
    color: '#555',
  },
  timer: {
    display: 'flex',
    justifyContent: 'space-around',
    marginBottom: '20px',
  },
  timerItem: {
    backgroundColor: '#00796b',
    color: '#fff',
    borderRadius: '8px',
    padding: '10px', // Giảm padding
    flex: '1',
    transition: 'transform 0.2s',
    textAlign: 'center',
  },
  discount: {
    fontSize: '1.25rem', // Giảm kích thước văn bản
    marginBottom: '10px',
    fontWeight: 'bold',
    color: '#e91e63',
  },
  buyButton: {
    backgroundColor: '#ff5722',
    color: '#fff',
    padding: '10px 25px', // Giảm padding cho nút
    textDecoration: 'none',
    borderRadius: '30px',
    fontSize: '1rem', // Giảm kích thước văn bản
    fontWeight: 'bold',
    transition: 'background-color 0.3s, transform 0.2s',
  },
};

// Animation keyframes
const fadeInKeyframes = `
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}`;

// Inject keyframes into the document
const styleSheet = document.styleSheets[0];
styleSheet.insertRule(fadeInKeyframes, styleSheet.cssRules.length);

export default HotDeals;
