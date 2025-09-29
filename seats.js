const seatMap = document.getElementById('seat-map');
const payBtn = document.getElementById('pay-btn');
const ROWS = 10;
const COLS = 12;

let selectedSeats = [];

// Get unique key for booked seats based on movie+theater
function getStorageKey() {
  const movieId = localStorage.getItem('selectedMovieId');
  const theater = localStorage.getItem('selectedTheater');
  return `booked_${movieId}_${theater}`;
}

// Generate or load booked seats for this movie+theater combo
function getBookedSeats() {
  let booked = localStorage.getItem(getStorageKey());
  if(booked) {
    return JSON.parse(booked);
  } else {
    // generate random set of booked seats
    const count = Math.floor(Math.random() * 20) + 15;
    const bookedSet = new Set();
    while(bookedSet.size < count) {
      bookedSet.add(Math.floor(Math.random() * (ROWS*COLS)));
    }
    const bookedArr = Array.from(bookedSet);
    localStorage.setItem(getStorageKey(), JSON.stringify(bookedArr));
    return bookedArr;
  }
}

function renderSeats() {
  seatMap.innerHTML = '';
  const bookedSeats = getBookedSeats();

  for(let i=0; i<ROWS*COLS; i++) {
    const seat = document.createElement('div');
    seat.classList.add('seat');
    if(bookedSeats.includes(i)) seat.classList.add('occupied');

    seat.addEventListener('click', () => {
      if(seat.classList.contains('occupied')) return;
      seat.classList.toggle('selected');
      updatePayBtn();
    });
    seatMap.appendChild(seat);
  }
}

function updatePayBtn() {
  selectedSeats = Array.from(document.querySelectorAll('.seat.selected'));
  payBtn.disabled = selectedSeats.length === 0;
  payBtn.textContent = `Pay ₹${selectedSeats.length * 120}`;
}

payBtn.addEventListener('click', () => {
  const movieId = localStorage.getItem('selectedMovieId');
  const theater = localStorage.getItem('selectedTheater');
  const showtime = localStorage.getItem('selectedShowtime');
  const seatsCount = selectedSeats.length;
  alert(`Payment successful!\nMovie: ${movieId}\nTheater: ${theater}\nShowtime: ${showtime}\nSeats: ${seatsCount}\nAmount: ₹${seatsCount * 120}`);
  // Clear localStorage on payment
  localStorage.clear();
  window.location.href = 'index.html';
});

document.addEventListener('DOMContentLoaded', () => {
  const movieId = localStorage.getItem('selectedMovieId');
  const theater = localStorage.getItem('selectedTheater');
  const showtime = localStorage.getItem('selectedShowtime');
  if(!movieId || !theater || !showtime) {
    alert('Please select movie and showtimes first');
    window.location.href = 'index.html';
    return;
  }
  renderSeats();
  updatePayBtn();
});
