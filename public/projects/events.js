// Tadbirlar massivi
let events = JSON.parse(localStorage.getItem('events')) || [
    { 
        id: 1,
        title: 'Konsert rok-guruhi', 
        date: '2025-12-10', 
        time: '19:00', 
        place: 'Markaziy zal',
        description: 'Mashhur rok-guruhining kontserti',
        type: 'konsert'
    },
    { 
        id: 2,
        title: 'Zamonaviy san\'at ko\'rgazmasi', 
        date: '2025-12-12', 
        time: '10:00', 
        place: 'Galereya 1',
        description: 'Zamonaviy rassomlarning asarlari',
        type: 'ko\'rgazma'
    },
];

// Tadbirni saqlash
function saveEvent(event) {
    const storedEvents = JSON.parse(localStorage.getItem('events')) || [];
    event.id = Date.now(); // Unikal ID
    storedEvents.push(event);
    localStorage.setItem('events', JSON.stringify(storedEvents));
    events = storedEvents;
    return event.id;
}

// Yaqin tadbirlarni ko'rsatish
function displayUpcomingEvents() {
    const upcomingList = document.getElementById('upcoming-list');
    if (!upcomingList) return;
    
    upcomingList.innerHTML = '';
    const today = new Date();
    
    const upcomingEvents = events
        .filter(event => new Date(event.date) >= today)
        .sort((a, b) => new Date(a.date) - new Date(b.date))
        .slice(0, 5);
    
    upcomingEvents.forEach(event => {
        const li = document.createElement('li');
        li.className = 'event-item';
        li.innerHTML = `
            <strong>${event.title}</strong><br>
            📅 ${formatDate(event.date)} | 🕒 ${event.time}<br>
            📍 ${event.place}
        `;
        li.onclick = () => window.location.href = `event.html?id=${event.id}`;
        upcomingList.appendChild(li);
    });
}

// Barcha tadbirlarni ko'rsatish
function displayAllEvents() {
    const eventsList = document.getElementById('events-list');
    if (!eventsList) return;
    
    eventsList.innerHTML = '';
    
    events.forEach(event => {
        const eventDiv = document.createElement('div');
        eventDiv.className = 'event-card';
        eventDiv.innerHTML = `
            <h3>${event.title}</h3>
            <p class="event-date">📅 ${formatDate(event.date)} | 🕒 ${event.time}</p>
            <p class="event-place">📍 ${event.place}</p>
            <p class="event-description">${event.description}</p>
            <button onclick="viewEvent(${event.id})" class="view-btn">Batafsil</button>
        `;
        eventsList.appendChild(eventDiv);
    });
}

// Sana formatlash
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('ru-RU', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });
}

// Tadbirni ko'rish
function viewEvent(id) {
    window.location.href = `event.html?id=${id}`;
}

// Tadbir qo'shish formasi
const form = document.getElementById('add-event-form');
if (form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const event = {
            title: formData.get('title'),
            description: formData.get('description'),
            date: formData.get('date'),
            time: formData.get('time'),
            place: formData.get('place'),
            type: 'boshqa'
        };
        
        const imageFile = formData.get('image');
        if (imageFile && imageFile.size > 0) {
            const reader = new FileReader();
            reader.onload = function(e) {
                event.image = e.target.result;
                const eventId = saveEvent(event);
                alert('Tadbir muvaffaqiyatli qo\'shildi!');
                window.location.href = `event.html?id=${eventId}`;
            };
            reader.readAsDataURL(imageFile);
        } else {
            const eventId = saveEvent(event);
            alert('Tadbir muvaffaqiyatli qo\'shildi!');
            window.location.href = `event.html?id=${eventId}`;
        }
    });
}

// Sahifa yuklanganda tadbirlarni ko'rsatish
document.addEventListener('DOMContentLoaded', function() {
    displayUpcomingEvents();
    displayAllEvents();
});