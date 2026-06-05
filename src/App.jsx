import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Schedule from './pages/Schedule';
import Trainers from './pages/Trainers';
import Prices from './pages/Prices';
import Contacts from './pages/Contacts';
import Booking from './pages/Booking';

function App() {
  return (
    <Routes>
      {/* Главная страница со своим наполнением Section и Aside */}
      <Route path="/" element={
        <Layout
          sectionContent={
            <>
              <h3>🔥 Акции и новости</h3>
              <p>Скидка 30% на абонемент до конца месяца!</p>
              <p>Приведи друга и получи месяц в подарок.</p>
              <p>Бесплатное пробное занятие для новичков.</p>
              <p>Успей записаться на летние интенсивные программы.</p>
            </>
          }
          asideContent={
            <>
              <h3>📌 Популярные теги</h3>
              <div className="tag-cloud">
                <span className="tag">#йога</span>
                <span className="tag">#силовой</span>
                <span className="tag">#кардио</span>
                <span className="tag">#кроссфит</span>
                <span className="tag">#пилатес</span>
                <span className="tag">#стретчинг</span>
              </div>
              <h3>📞 Контакты</h3>
              <p>+7 (908) 517 50 43</p>
              <p>club@stronglife.ru</p>
              <h3>⏰ Часы работы</h3>
              <p>Пн-Вс: 08:00 – 23:00</p>
            </>
          }
        >
          <Home />
        </Layout>
      } />
      <Route path="/schedule" element={<Layout><Schedule /></Layout>} />
      <Route path="/trainers" element={<Layout><Trainers /></Layout>} />
      <Route path="/prices" element={<Layout><Prices /></Layout>} />
      <Route path="/contacts" element={<Layout><Contacts /></Layout>} />
      <Route path="/booking" element={<Layout><Booking /></Layout>} />
    </Routes>
  );
}

export default App;