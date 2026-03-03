// src/components/Footer.jsx
import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <div className="footer">
      <div className="footer-row">
        <i className="fas fa-map-marker-alt"></i>
        г. Москва, ул. Тверская, д. 10
      </div>
      <div className="footer-row">
        <i className="fas fa-phone"></i>
        +7 (495) 123-45-67
      </div>
      <div className="footer-row">
        <i className="far fa-clock"></i>
        Пн-Пт: 10:00 - 21:00
      </div>
      <div className="footer-row" style={{ marginLeft: 28 }}>
        Сб-Вс: 11:00 - 20:00
      </div>
      <div className="footer-row">
        <i className="fab fa-instagram"></i>
        @bella_salon
      </div>
      <div className="copyright">
        © 2026 Bella. Все права защищены.
      </div>
    </div>
  );
};

export default Footer;