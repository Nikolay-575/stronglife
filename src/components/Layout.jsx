import Header from './Header';
import Footer from './Footer';

export default function Layout({ children }) {
  return (
    <div className="app-layout">
      <Header />
      <div className="main-content">
        <aside className="section-col">
          <h3>Акции</h3>
          <p>🔥 Скидка 20% новичкам</p>
          <p>🏋️ Персональный тренинг – 1 занятие в подарок</p>
          <p>Бесплатное пробное занятие</p>
        </aside>
        <main className="article-col">
          {children}
        </main>
        <aside className="aside-col">
          <h3>Облако тегов</h3>
          <div className="tag-cloud">
            <span className="tag">силовые</span>
            <span className="tag">кардио</span>
            <span className="tag">стретчинг</span>
            <span className="tag">йога</span>
          </div>
          <h3>Мы в соцсетях</h3>
          <p>📱 Instagram | VK | Telegram</p>
        </aside>
      </div>
      <Footer />
    </div>
  );
}