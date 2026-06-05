import React from 'react';

const scheduleData = [
  { time: "09:00", activity: "Йога (утренняя)", trainer: "Анна Иванова", duration: "60 мин", level: "Начинающий" },
  { time: "10:30", activity: "Силовой тренинг", trainer: "Максим Орлов", duration: "55 мин", level: "Средний" },
  { time: "12:00", activity: "Пилатес", trainer: "Екатерина Морозова", duration: "50 мин", level: "Все уровни" },
  { time: "15:00", activity: "Zumba", trainer: "Екатерина Морозова", duration: "60 мин", level: "Средний" },
  { time: "17:00", activity: "Кроссфит", trainer: "Дмитрий Соколов", duration: "60 мин", level: "Продвинутый" },
  { time: "18:30", activity: "Стретчинг", trainer: "Анна Иванова", duration: "45 мин", level: "Начинающий" },
  { time: "20:00", activity: "Функциональный тренинг", trainer: "Максим Орлов", duration: "60 мин", level: "Средний" },
];

export default function Schedule() {
  return (
    <div>
      <h2>📅 Расписание групповых занятий</h2>
      <div className="schedule-table-wrapper">
        <table className="schedule-table">
          <thead>
            <tr>
              <th>Время</th>
              <th>Занятие</th>
              <th>Тренер</th>
              <th>Длительность</th>
              <th>Уровень</th>
            </tr>
          </thead>
          <tbody>
            {scheduleData.map((item, idx) => (
              <tr key={idx}>
                <td><strong>{item.time}</strong></td>
                <td>{item.activity}</td>
                <td>{item.trainer}</td>
                <td>{item.duration}</td>
                <td><span className="level-badge">{item.level}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="note">* Расписание может меняться. Актуальное время уточняйте у администратора.</p>
    </div>
  );
}