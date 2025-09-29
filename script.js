const movies = [
  { id: 1, title: "Avengers: Endgame", poster: "https://i.redd.it/esea05pj84o21.jpg" },
  { id: 2, title: "Joker", poster: "https://upload.wikimedia.org/wikipedia/en/e/e1/Joker_%282019_film%29_poster.jpg" },
  { id: 3, title: "Toy Story 4", poster: "https://upload.wikimedia.org/wikipedia/en/4/4c/Toy_Story_4_poster.jpg" },
  { id: 4, title: "The Lion King", poster: "https://upload.wikimedia.org/wikipedia/en/9/9d/Disney_The_Lion_King_2019.jpg" },
  { id: 5, title: "Inception", poster: "https://upload.wikimedia.org/wikipedia/en/2/2e/Inception_%282010%29_theatrical_poster.jpg" },
  { id: 6, title: "Interstellar", poster: "https://upload.wikimedia.org/wikipedia/en/b/bc/Interstellar_film_poster.jpg" },
  { id: 7, title: "Suicide Squad", poster: "https://m.media-amazon.com/images/M/MV5BMjM1OTMxNzUyM15BMl5BanBnXkFtZTgwNjYzMTIzOTE@._V1_.jpg" },
  { id: 8, title: "Frozen II", poster: "https://upload.wikimedia.org/wikipedia/en/8/89/Frozen_II_%282019_animated_film%29.jpg" },
  { id: 9, title: "The Dark Knight", poster: "https://upload.wikimedia.org/wikipedia/en/1/1c/The_Dark_Knight_%282008_film%29.jpg" },
  { id: 10, title: "Spider-Man", poster: "https://upload.wikimedia.org/wikipedia/en/thumb/b/b4/Spider-Man-_Across_the_Spider-Verse_poster.jpg/250px-Spider-Man-_Across_the_Spider-Verse_poster.jpg" }
];

const moviesContainer = document.getElementById('movies-container');

function loadMovies() {
  movies.forEach(movie => {
    const a = document.createElement('a');
    a.href = `movie.html?id=${movie.id}`;
    a.className = 'movie-card';
    a.innerHTML = `<img src="${movie.poster}" alt="${movie.title}" />
                   <p>${movie.title}</p>`;
    moviesContainer.appendChild(a);
  });
}

document.addEventListener('DOMContentLoaded', loadMovies);





