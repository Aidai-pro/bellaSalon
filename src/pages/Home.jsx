// src/pages/Home.jsx
import React, { useEffect, useState } from 'react';
import MasterCard from '../components/MasterCard';
import './Home.css';

const Home = () => {
  const [masters, setMasters] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Загружаем данные из data.json
    fetch('/api/data.json')
      .then(response => response.json())
      .then(data => {
        setMasters(data.masters);
        setLoading(false);
      })
      .catch(error => {
        console.error('Ошибка загрузки:', error);
        setLoading(false);
      });
  }, []);

  const handleBook = (master) => {
    console.log('Запись к мастеру:', master);
    // Здесь будет открытие модального окна
  };

  if (loading) {
    return <div className="content loading">Загрузка...</div>;
  }

  return (
    <div className="content">
      <div className="section-title">Наши мастера</div>
      <div className="section-sub">
        Команда профессионалов с многолетним опытом
      </div>
      {masters.map(master => (
        <MasterCard 
          key={master.id} 
          master={master} 
          onBook={handleBook}
        />
      ))}
    </div>
  );
};

export default Home;