const dateTabsEl = document.getElementById('date-tabs');
const theaterListEl = document.getElementById('theater-list');

// Generate 9 dates starting today
const dates = [];
const today = new Date();
for(let i=0; i<9; i++) {
  const d = new Date(today);
  d.setDate(today.getDate() + i);
  dates.push(d);
}

const theaters = Array.from({length:20}).map((_, i) => ({
  id: i + 1,
  name: `Theater ${i+1} Multiplex`,
  showtimes: generateShowtimes()
}));

function generateShowtimes() {
  const baseTimes = ['10:00 AM', '12:30 PM', '03:00 PM', '05:30 PM', '08:00 PM'];
  // Shuffle baseTimes for randomness
  return baseTimes.sort(() => Math.random()-0.5);
}

function renderDates() {
  dateTabsEl.innerHTML = '';
  dates.forEach((date,i) => {
    const btn = document.createElement('button');
    btn.textContent = `${date.toLocaleDateString('en-US', {weekday:'short'})} ${date.getDate()} ${date.toLocaleDateString('en-US', {month:'short'})}`;
    btn.className = i === 0 ? 'active' : '';
    btn.onclick = () => {
      Array.from(dateTabsEl.children).forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    };
    dateTabsEl.appendChild(btn);
  });
}

function renderTheaters() {
  theaterListEl.innerHTML = '';
  theaters.forEach(theater => {
    const div = document.createElement('div');
    div.className = 'theater-card';
    div.innerHTML = `<div class="theater-name">${theater.name}</div>`;
    const showtimeContainer = document.createElement('div');
    showtimeContainer.className = 'showtime-list';
    theater.showtimes.forEach(time => {
      const btn = document.createElement('button');
      btn.className = 'showtime-btn';
      btn.textContent = time;
      btn.onclick = () => {
        localStorage.setItem('selectedTheater', theater.name);
        localStorage.setItem('selectedShowtime', time);
        window.location.href = 'seats.html';
      };
      showtimeContainer.appendChild(btn);
    });
    div.appendChild(showtimeContainer);
    theaterListEl.appendChild(div);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const movieId = localStorage.getItem('selectedMovieId');
  if(!movieId) {
    alert('Please select a movie first');
    window.location.href = 'index.html';
    return;
  }
  renderDates();
  renderTheaters();
});

