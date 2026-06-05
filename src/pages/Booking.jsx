import React, { useState } from 'react';

export default function Booking() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'trial',
    date: '',
    time: '',
    comment: ''
  });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Запись:', form);
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: '', phone: '', email: '', service: 'trial', date: '', time: '', comment: '' });
  };

  return (
    <div className="booking-page">
      <h2>📝 Онлайн-запись на тренировку</h2>
      {sent && <div className="success-message">✅ Заявка отправлена! Мы свяжемся с вами.</div>}
      <form onSubmit={handleSubmit} className="booking-form">
        <div className="form-row">
          <input type="text" name="name" placeholder="Ваше имя *" value={form.name} onChange={handleChange} required />
          <input type="tel" name="phone" placeholder="Телефон *" value={form.phone} onChange={handleChange} required />
        </div>
        <div className="form-row">
          <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} />
          <select name="service" value={form.service} onChange={handleChange}>
            <option value="trial">Пробное занятие (бесплатно)</option>
            <option value="group">Групповое занятие</option>
            <option value="personal">Персональная тренировка</option>
          </select>
        </div>
        <div className="form-row">
          <input type="date" name="date" value={form.date} onChange={handleChange} required />
          <select name="time" value={form.time} onChange={handleChange} required>
            <option value="">Выберите время</option>
            <option>09:00</option><option>10:30</option><option>12:00</option>
            <option>15:00</option><option>17:00</option><option>18:30</option><option>20:00</option>
          </select>
        </div>
        <textarea name="comment" placeholder="Комментарий (например, какие цели или пожелания)" rows="3" value={form.comment} onChange={handleChange}></textarea>
        <button type="submit" className="submit-btn">Отправить заявку</button>
      </form>
      <p className="booking-note">* Поля со звёздочкой обязательны для заполнения. После отправки с вами свяжется администратор.</p>
    </div>
  );
}