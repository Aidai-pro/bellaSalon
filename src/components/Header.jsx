// src/components/Header.jsx
import React from 'react';
import './Header.css';

const Header = ({ activeTab, onTabChange, showSubhead = false }) => {
  return (
    <div className="header">
      <div className="logo">Bella</div>
      {showSubhead && (
        <div className="subhead">
          Запишитесь на процедуру онлайн. Доверьтесь профессионалам. 
          Современные процедуры красоты в атмосфере комфорта и роскоши
        </div>
      )}
      <div className="nav-tabs">
        <span 
          className={`nav-tab ${activeTab === 'masters' ? 'active' : ''}`}
          onClick={() => onTabChange('masters')}
        >
          Мастера
        </span>
        <span 
          className={`nav-tab ${activeTab === 'appointments' ? 'active' : ''}`}
          onClick={() => onTabChange('appointments')}
        >
          Мои записи
        </span>
      </div>
    </div>
  );
};

export default Header;