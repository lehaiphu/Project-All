import React from 'react';

const Footer = () => (
  <footer className="footer-new" style={{ backgroundColor: '#333', color: '#fff', padding: '40px 0' }}>
    <div className="container">
      <div className="row">
        <div className="col-md-4">
          <div className="footer-section">
            <h3 className="footer-title">Về chúng tôi</h3>
            <p>Chúng tôi cung cấp các sản phẩm công nghệ hàng đầu với giá tốt nhất.</p>
            <ul className="footer-social">
              <li><a href="#"><i className="fa fa-facebook"></i></a></li>
              <li><a href="#"><i className="fa fa-twitter"></i></a></li>
              <li><a href="#"><i className="fa fa-instagram"></i></a></li>
              <li><a href="#"><i className="fa fa-linkedin"></i></a></li>
            </ul>
          </div>
        </div>

        <div className="col-md-4">
          <div className="footer-section">
            <h3 className="footer-title">Thông tin liên hệ</h3>
            <ul className="footer-contact">
              <li><i className="fa fa-map-marker"></i> 123 Đường ABC, Quận 9, TP. HCM</li>
              <li><i className="fa fa-phone"></i> (+84) 123-456-789</li>
              <li><i className="fa fa-envelope"></i> lehaiphu@supercar.com</li>
            </ul>
          </div>
        </div>

        <div className="col-md-4">
          <div className="footer-section">
            <h3 className="footer-title">Đăng ký nhận tin</h3>
            <p>Nhận thông tin khuyến mãi mới nhất từ chúng tôi.</p>
            <form className="footer-newsletter">
              <input type="email" placeholder="Nhập email của bạn" style={{ padding: '10px', width: '70%', marginRight: '5px' }} />
              <button type="submit" style={{ padding: '10px', backgroundColor: '#e74c3c', color: '#fff', border: 'none' }}>Đăng ký</button>
            </form>
          </div>
        </div>
      </div>
    </div>

    <div className="bottom-footer" style={{ borderTop: '1px solid #444', paddingTop: '20px', marginTop: '20px' }}>
      <div className="container text-center">
        <p>&copy; {new Date().getFullYear()} Công ty TNHH SuperCar. All Rights Reserved.</p>
        <ul className="footer-links">
          <li><a href="#" style={{ color: '#fff', marginRight: '15px' }}>Điều khoản dịch vụ</a></li>
          <li><a href="#" style={{ color: '#fff', marginRight: '15px' }}>Chính sách bảo mật</a></li>
          <li><a href="#" style={{ color: '#fff' }}>Trợ giúp</a></li>
        </ul>
      </div>
    </div>
  </footer>
);

export default Footer;
