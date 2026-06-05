import React from 'react';
import { YMaps, Map, Placemark } from '@pbe/react-yandex-maps';

export default function Contacts() {

  const clubCoordinates = [55.500259, 37.569504];

  return (
    <div className="contacts-page">
      <h2>📞 Контакты</h2>
      <div className="contacts-grid">
        <div className="contact-info">
          <div className="contact-item">
            <span className="contact-icon">📍</span>
            <p>г. Москва, ул. Спортивная, 15<br />(м. Спортивная, выход №3)</p>
          </div>
          <div className="contact-item">
            <span className="contact-icon">📞</span>
            <p>+7 (908) 517 50 43</p>
          </div>
          <div className="contact-item">
            <span className="contact-icon">📧</span>
            <p>stronglife@club.ru</p>
          </div>
          <div className="contact-item">
            <span className="contact-icon">📱</span>
            <p>Telegram / WhatsApp: +79085175043</p>
          </div>
          <div className="contact-item">
            <span className="contact-icon">⏰</span>
            <p>Пн-Вс: 08:00 – 23:00 (без выходных)</p>
          </div>
        </div>
        <div className="map-placeholder">
          <YMaps>
            <Map
              defaultState={{ center: clubCoordinates, zoom: 16 }}
              width="100%"
              height="350px"
              options={{
                suppressMapOpenBlock: true,
                yandexMapDisablePoiInteractivity: true,
              }}
            >
              <Placemark
                geometry={clubCoordinates}
                options={{
                  preset: 'islands#redSportIcon',
                }}
                properties={{
                  balloonContent: '<strong>StrongLife Фитнес-клуб</strong><br/>ул. Спортивная, 15',
                }}
              />
            </Map>
          </YMaps>
          <p className="map-note">* Кликните по маркеру для подробной информации</p>
        </div>
      </div>
    </div>
  );
}