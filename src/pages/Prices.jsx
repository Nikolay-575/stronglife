const prices = [
  { type:"Тренажёрный зал", duration:"1 месяц", price:"2500 ₽", popular:false },
  { type:"Тренажёрный зал", duration:"3 месяца", price:"6500 ₽", popular:false },
  { type:"Тренажёрный зал", duration:"12 месяцев", price:"22000 ₽", popular:true },
  { type:"Безлимит (все группы)", duration:"1 месяц", price:"4000 ₽", popular:false },
  { type:"Безлимит (все группы)", duration:"3 месяца", price:"11000 ₽", popular:false },
  { type:"Безлимит (все группы)", duration:"12 месяцев", price:"38000 ₽", popular:true },
  { type:"Персональные тренировки", duration:"1 занятие", price:"1500 ₽", popular:false },
  { type:"Персональные тренировки", duration:"5 занятий", price:"7000 ₽", popular:false },
  { type:"Персональные тренировки", duration:"10 занятий", price:"13000 ₽", popular:true },
];

export default function Prices() {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = '/pricelist.pdf';
    link.download = 'pricelist.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div>
      <h2>💰 Абонементы и цены</h2>
      <div className="pricing-grid">
        {prices.map((item, idx) => (
          <div className={`price-card ${item.popular ? 'popular' : ''}`} key={idx}>
            {item.popular && <div className="popular-badge">🔥 Популярный</div>}
            <h3>{item.type}</h3>
            <p className="duration">{item.duration}</p>
            <p className="price">{item.price}</p>
            <button className="price-btn">Выбрать</button>
          </div>
        ))}
      </div>
      <div className="pdf-download">
        <p>Скачать полный прайс-лист:</p>
        <button className="download-btn" onClick={handleDownload}>
          📄 PDF (570 КБ)
        </button>
      </div>
    </div>
  );
}