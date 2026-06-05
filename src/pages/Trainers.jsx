import React from 'react';
import { Link } from 'react-router-dom';
import annaPhoto from '../assets/trainers/anna.jpg';
import maximPhoto from '../assets/trainers/maxim.jpg';
import dmitryPhoto from '../assets/trainers/dmitry.jpg';
import ekaterinaPhoto from '../assets/trainers/ekaterina.jpg';

const trainers = [
  {
    id: 1,
    name: "Анна Иванова",
    spec: "Йога, пилатес, стретчинг",
    exp: "8 лет",
    bio: "Сертифицированный инструктор по йоге (RYT-200). Поможет обрести гибкость и душевное равновесие.",
    photo: annaPhoto,        // ← БЕЗ КАВЫЧЕК
    insta: "#",
    alt: "Тренер Анна"
  },
  {
    id: 2,
    name: "Максим Орлов",
    spec: "Силовой тренинг, функционал",
    exp: "10 лет",
    bio: "Мастер спорта по пауэрлифтингу. Авторская программа набора мышечной массы.",
    photo: maximPhoto,       // ← БЕЗ КАВЫЧЕК
    insta: "#",
    alt: "Тренер Максим"
  },
  {
    id: 3,
    name: "Дмитрий Соколов",
    spec: "Кроссфит, HIIT, бокс",
    exp: "6 лет",
    bio: "КМС по боксу. Заряжает энергией и мотивацией. Тренировки на результат.",
    photo: dmitryPhoto,      // ← БЕЗ КАВЫЧЕК
    insta: "#",
    alt: "Тренер Дмитрий"
  },
  {
    id: 4,
    name: "Екатерина Морозова",
    spec: "Zumba, аэробика, танцы",
    exp: "5 лет",
    bio: "Хореограф-постановщик. Ваши тренировки будут весёлыми и ритмичными.",
    photo: ekaterinaPhoto,   // ← БЕЗ КАВЫЧЕК
    insta: "#",
    alt: "Тренер Екатерина"
  },
];

export default function Trainers() {
  return (
    <div>
      <h2>🏋️ Наши тренеры</h2>
      <div className="trainers-grid">
        {trainers.map((trainer) => (
          <div key={trainer.id} className="trainer-card">
            <img 
              src={trainer.photo} 
              alt={trainer.alt} 
              className="trainer-photo" 
              loading="lazy" 
            />
            <h3>{trainer.name}</h3>
            <p className="trainer-spec">🎯 {trainer.spec}</p>
            <p className="trainer-exp">📅 Опыт: {trainer.exp}</p>
            <p className="trainer-bio">{trainer.bio}</p>
            <div className="trainer-social">
              <a href={trainer.insta} target="_blank" rel="noreferrer">📷 Instagram</a>
            </div>
            <Link to="/booking" className="trainer-book-btn">Записаться на занятие</Link>
          </div>
        ))}
      </div>
    </div>
  );
}