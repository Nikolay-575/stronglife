import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="header">
      <div className="logo-area">
        <Link to="/" className="logo">💪 FITNESS</Link>
        <span className="club-name">StrongLife</span>
      </div>
      <nav className="nav-links">
        <Link to="/">Главная</Link>
        <Link to="/schedule">Расписание</Link>
        <Link to="/trainers">Тренеры</Link>
        <Link to="/prices">Цены</Link>
        <Link to="/contacts">Контакты</Link>
        <Link to="/booking">Запись</Link>
      </nav>
      <button className="lang-switch" disabled style={{ opacity: 0.5 }}>
        RU
      </button>
    </header>
  );
}