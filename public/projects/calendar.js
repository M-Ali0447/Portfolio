// Kalendarni yaratish
function generateCalendar() {
    const calendarElement = document.getElementById('calendar');
    if (!calendarElement) return;
    
    const currentDate = new Date();
    const month = currentDate.getMonth();
    const year = currentDate.getFullYear();
    
    // Oyning birinchi kuni va oxirgi kuni
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const totalDays = lastDay.getDate();
    const firstDayIndex = firstDay.getDay();
    
    // Oy nomlari
    const monthNames = [
        'Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun',
        'Iyul', 'Avgust', 'Sentabr', 'Oktabr', 'Noyabr', 'Dekabr'
    ];
    
    // Kalendar HTML
    let calendarHTML = `
        <div class="calendar-header">
            <button onclick="previousMonth()">←</button>
            <h3>${monthNames[month]} ${year}</h3>
            <button onclick="nextMonth()">→</button>
        </div>
        <div class="weekdays">
            <div>Du</div><div>Se</div><div>Ch</div><div>Pa</div><div>Ju</div><div>Sh</div><div>Ya</div>
        </div>
        <div class="days">
    `;
    
    // Bo'sh katakchalar (oldingi oydan)
    for (let i = 0; i < firstDayIndex; i++) {
        calendarHTML += `<div class="empty"></div>`;
    }
    
    // Oy kunlari
    for (let i = 1; i <= totalDays; i++) {
        const dateStr = `${year}-${(month + 1).toString().padStart(2, '0')}-${i.toString().padStart(2, '0')}`;
        const dayEvents = getEventsForDate(dateStr);
        const hasEvents = dayEvents.length > 0;
        const isToday = i === currentDate.getDate() && month === currentDate.getMonth() && year === currentDate.getFullYear();
        
        calendarHTML += `
            <div class="day ${isToday ? 'today' : ''} ${hasEvents ? 'has-events' : ''}" 
                 onclick="showEventsForDate('${dateStr}')">
                ${i}
                ${hasEvents ? '<span class="event-dot"></span>' : ''}
            </div>
        `;
    }
    
    calendarHTML += '</div>';
    calendarElement.innerHTML = calendarHTML;
}

// Berilgan sana uchun tadbirlarni olish
function getEventsForDate(dateStr) {
    const events = JSON.parse(localStorage.getItem('events')) || [];
    return events.filter(event => event.date === dateStr);
}

// Sana uchun tadbirlarni ko'rsatish
function showEventsForDate(dateStr) {
    const events = getEventsForDate(dateStr);
    const date = new Date(dateStr);
    const formattedDate = date.toLocaleDateString('ru-RU', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });
    
    if (events.length > 0) {
        let eventsHTML = `<h4>${formattedDate} sanasidagi tadbirlar:</h4>`;
        events.forEach(event => {
            eventsHTML += `
                <div class="date-event">
                    <strong>${event.title}</strong><br>
                    🕒 ${event.time} | 📍 ${event.place}
                    <button onclick="viewEvent(${event.id})" class="view-btn">Batafsil</button>
                </div>
            `;
        });
        alert(eventsHTML);
    } else {
        alert(`${formattedDate} sanasida hech qanday tadbir yo'q`);
    }
}

// Keyingi oy
function nextMonth() {
    // Keyingi oy logikasi
    alert('Keyingi oy funktsiyasi ishlaydi');
}

// Oldingi oy
function previousMonth() {
    // Oldingi oy logikasi
    alert('Oldingi oy funktsiyasi ishlaydi');
}

// Sahifa yuklanganda kalendarni yaratish
window.onload = generateCalendar;