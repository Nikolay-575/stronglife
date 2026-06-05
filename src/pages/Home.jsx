import { Link } from 'react-router-dom';
import ImageSlider from '../components/ImageSlider';
import gym1 from '../assets/gym/gym1.jpg';
import gym2 from '../assets/gym/gym2.jpg';
import gym3 from '../assets/gym/gym3.jpg';
import group1 from '../assets/group/group1.jpg';
import group2 from '../assets/group/group2.jpg';
import group3 from '../assets/group/group3.jpg';
import personal1 from '../assets/personal/personal1.jpg';
import personal2 from '../assets/personal/personal2.jpg';
import personal3 from '../assets/personal/personal3.jpg';
import relax1 from '../assets/relax/relax1.jpg';
import relax2 from '../assets/relax/relax2.jpg';
import relax3 from '../assets/relax/relax3.jpg';

const gymImages = [gym1, gym2, gym3];
const groupImages = [group1, group2, group3];
const personalImages = [personal1, personal2, personal3];
const relaxImages = [relax1, relax2, relax3];

export default function Home() {
  return (
    <div className="home-container">
      <div className="hero">
        <h1>🏆 Добро пожаловать в StrongLife!</h1>
        <p>Лучший фитнес-клуб в вашем городе. Современное оборудование, профессиональные тренеры, комфортная атмосфера.</p>
        <Link to="/booking" className="hero-btn">Записаться сейчас →</Link>
      </div>

      <div className="features-grid">
        <div className="feature-card">
          <div className="feature-icon">💪</div>
          <h3>Современный зал</h3>
          <p>500+ кв.м, новейшие тренажёры, зона функционального тренинга.</p>
          <ImageSlider images={gymImages} title="Фото зала" />
        </div>
        <div className="feature-card">
          <div className="feature-icon">🧘</div>
          <h3>Групповые программы</h3>
          <p>Йога, пилатес, зумба, кроссфит – более 20 направлений.</p>
          <ImageSlider images={groupImages} title="Групповые занятия" />
        </div>
        <div className="feature-card">
          <div className="feature-icon">🏋️</div>
          <h3>Персональные тренировки</h3>
          <p>Индивидуальный подход от сертифицированных тренеров.</p>
          <ImageSlider images={personalImages} title="Персональные тренировки" />
        </div>
        <div className="feature-card">
          <div className="feature-icon">💧</div>
          <h3>Зона релакса</h3>
          <p>Сауна, хаммам, массажное кресло, фито-бар.</p>
          <ImageSlider images={relaxImages} title="Релакс зона" />
        </div>
      </div>

      <div className="promo-banner">
        <p>🔥 Спецпредложение: первый месяц -20% при оплате онлайн! 🔥</p>
      </div>
    </div>
  );
}