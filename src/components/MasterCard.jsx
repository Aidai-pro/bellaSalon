// src/components/MasterCard.jsx
import React from 'react';
import './MasterCard.css';

const MasterCard = ({ master, onBook }) => {
  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const emptyStars = 5 - fullStars;
    return '★'.repeat(fullStars) + '☆'.repeat(emptyStars);
  };

  return (
    <div className="master-card">
      {/* Добавляем фото мастера */}
      <img 
        src={master.image} 
        alt={master.name}
        className="master-image"
      />
      
      <div className="master-name">{master.name}</div>
      <div className="master-spec">{master.speciality}</div>
      <div className="master-desc">{master.description}</div>
      
      <div className="meta-row">
        <span>{master.experience} лет опыта</span>
        <span className="stars">
          {renderStars(master.rating)}
          <span className="rating-value"> {master.rating}</span>
        </span>
      </div>
      
      <button className="btn" onClick={() => onBook(master)}>
        Записаться к мастеру
      </button>
    </div>
  );
};

export default MasterCard;