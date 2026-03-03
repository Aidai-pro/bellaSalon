// src/components/BookingModal.jsx
import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { addAppointment } from '../features/appointments/appointmentsSlice';
import './BookingModal.css';

const BookingModal = ({ show, master, onClose }) => {
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    service: master?.service || '',
    master: master?.name || '',
    masterId: master?.id || null,
    date: '',
    time: '',
    clientName: '',
    phone: ''
  });
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (master) {
      setFormData(prev => ({
        ...prev,
        service: master.service || '',
        master: master.name || '',
        masterId: master.id || null
      }));
    }
  }, [master]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.clientName || !formData.phone || !formData.date || !formData.time) {
      alert('Пожалуйста, заполните все поля');
      return;
    }

    dispatch(addAppointment({
      ...formData,
      id: Date.now().toString()
    }));

    setSuccess(true);
    setTimeout(() => {
      onClose();
      setSuccess(false);
      setFormData({
        service: '',
        master: '',
        masterId: null,
        date: '',
        time: '',
        clientName: '',
        phone: ''
      });
    }, 1500);
  };

  if (!show) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <h3>Запись на процедуру</h3>
        {success && <div className="success-message">✓ Вы успешно записаны!</div>}
        {!success && (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Процедура</label>
              <input
                type="text"
                name="service"
                className="form-control"
                placeholder="Маникюр, визаж и т.д."
                value={formData.service}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Мастер</label>
              <input
                type="text"
                name="master"
                className="form-control"
                placeholder="Имя мастера"
                value={formData.master}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Дата</label>
              <input
                type="date"
                name="date"
                className="form-control"
                value={formData.date}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Время</label>
              <input
                type="time"
                name="time"
                className="form-control"
                value={formData.time}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Ваше имя</label>
              <input
                type="text"
                name="clientName"
                className="form-control"
                placeholder="Имя"
                value={formData.clientName}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Телефон</label>
              <input
                type="tel"
                name="phone"
                className="form-control"
                placeholder="+7 (___) ___-__-__"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>
            <div className="modal-actions">
              <button type="button" className="btn btn-cancel" onClick={onClose}>Отмена</button>
              <button type="submit" className="btn">Записаться</button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default BookingModal;