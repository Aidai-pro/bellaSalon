// src/pages/MyAppointments.jsx
import React from 'react';
import { useSelector } from 'react-redux';
import './MyAppointments.css';

const MyAppointments = () => {
  const appointments = useSelector(state => state.appointments.items);

  return (
    <div className="content">
      <div className="section-title">Мои записи</div>
      <div className="section-sub">
        Здесь отображаются все ваши записи на процедуры
      </div>
      {appointments.length === 0 ? (
        <p className="empty-state">У вас пока нет записей</p>
      ) : (
        appointments.map(appointment => (
          <div key={appointment.id} className="record-item">
            <div className="service-name">{appointment.service || 'Процедура'}</div>
            <div className="master-small">{appointment.master}</div>
            <div className="datetime">{appointment.date} {appointment.time}</div>
            <div className="phone">Телефон: {appointment.phone}</div>
          </div>
        ))
      )}
    </div>
  );
};

export default MyAppointments;