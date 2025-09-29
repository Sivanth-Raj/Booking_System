
  const movies = [
  {
    id: 1,
    title: "Avengers: Endgame",
    poster: "https://i.redd.it/esea05pj84o21.jpg",
    runtime:"3h 1m",
    genres:"Action, Adventure, Sci-Fi",
    rating:"8.4/10",
    votes:"850k",
    description:"After the devastating events of Avengers: Infinity War, the universe is in ruins. The Avengers assemble once more in order to reverse Thanos' actions and restore balance to the universe."
  },
  {
    id: 2,
    title: "Joker",
    poster: "https://upload.wikimedia.org/wikipedia/en/e/e1/Joker_%282019_film%29_poster.jpg",
    runtime:"2h 2m",
    genres:"Crime, Drama, Thriller",
    rating:"8.5/10",
    votes:"1.1M",
    description:"In Gotham City, Arthur Fleck, a mentally troubled comedian, embarks on a downward spiral that leads to the creation of an iconic villain."
  },
  {
    id: 3,
    title: "Toy Story 4",
    poster: "https://upload.wikimedia.org/wikipedia/en/4/4c/Toy_Story_4_poster.jpg",
    runtime:"1h 40m",
    genres:"Animation, Adventure, Comedy",
    rating:"7.7/10",
    votes:"220k",
    description:"Woody and the gang are back on a new adventure with a new friend, Forky."
  },
  {
    id: 4,
    title: "The Lion King",
    poster: "https://upload.wikimedia.org/wikipedia/en/9/9d/Disney_The_Lion_King_2019.jpg",
    runtime:"1h 58m",
    genres:"Animation, Adventure, Drama",
    rating:"7.0/10",
    votes:"220k",
    description:"Simba, a young lion prince, flees his kingdom after the murder of his father. With new friends, he soon realizes his destiny."
  },
  {
    id: 5,
    title: "Inception",
    poster: "https://upload.wikimedia.org/wikipedia/en/2/2e/Inception_%282010%29_theatrical_poster.jpg",
    runtime:"2h 28m",
    genres:"Action, Sci-Fi, Thriller",
    rating:"8.3/10",
    votes:"2.2M",
    description:"A thief who enters the dreams of others to steal secrets gets a shot at redemption."
  },
  {
    id: 6,
    title: "Interstellar",
    poster: "https://upload.wikimedia.org/wikipedia/en/b/bc/Interstellar_film_poster.jpg",
    runtime:"2h 49m",
    genres:"Adventure, Drama, Sci-Fi",
    rating:"8.2/10",
    votes:"1.3M",
    description:"A team of explorers travels through a wormhole in space in an attempt to save humanity."
  },
  {
    id: 7,
    title: "Suicide Squad",
    poster: "https://m.media-amazon.com/images/M/MV5BMjM1OTMxNzUyM15BMl5BanBnXkFtZTgwNjYzMTIzOTE@._V1_.jpg",
    runtime:"2h 3m",
    genres:"Action, Adventure, Fantasy",
    rating:"6.0/10",
    votes:"500k",
    description:"A secret government agency recruits imprisoned supervillains to execute dangerous black ops missions."
  },
  {
    id: 8,
    title: "Frozen II",
    poster: "https://upload.wikimedia.org/wikipedia/en/8/89/Frozen_II_%282019_animated_film%29.jpg",
    runtime:"1h 43m",
    genres:"Animation, Adventure, Comedy",
    rating:"7.0/10",
    votes:"320k",
    description:"Elsa, Anna, Kristoff, and Olaf explore the source of Elsa's powers in order to save their kingdom."
  },
  {
    id: 9,
    title: "The Dark Knight",
    poster: "https://upload.wikimedia.org/wikipedia/en/1/1c/The_Dark_Knight_%282008_film%29.jpg",
    runtime:"2h 32m",
    genres:"Action, Crime, Drama",
    rating:"9.0/10",
    votes:"2.3M",
    description:"Batman raises the stakes in his war on crime, facing the Joker, a criminal mastermind."
  },
  {
    id: 10,
    title: "Spider-Man",
    poster: "https://upload.wikimedia.org/wikipedia/en/thumb/b/b4/Spider-Man-_Across_the_Spider-Verse_poster.jpg/250px-Spider-Man-_Across_the_Spider-Verse_poster.jpg",
    runtime:"2h 12m",
    genres:"Action, Adventure, Sci-Fi",
    rating:"7.4/10",
    votes:"700k",
    description:"After being bitten by a genetically altered spider, Peter Parker gains spider-like abilities."
  }


];

function getParamId() {
  const params = new URLSearchParams(window.location.search);
  return parseInt(params.get('id'), 10);
}

function renderMovie(movie) {
  const container = document.getElementById('movie-details');
  container.innerHTML = `
    <img src="${movie.poster}" alt="${movie.title} poster" />
    <div class="details-text">
      <h2>${movie.title}</h2>
      <p><b>Runtime:</b> ${movie.runtime}</p>
      <p><b>Genres:</b> ${movie.genres}</p>
      <p><b>Rating:</b> ${movie.rating} (${movie.votes} votes)</p>
      <p>${movie.description}</p>
    </div>`;
  localStorage.setItem('selectedMovieId', movie.id);
}

document.getElementById('book-tickets-btn').addEventListener('click', () => {
  window.location.href = 'theaters.html';
});

document.addEventListener('DOMContentLoaded', () => {
  const id = getParamId();
  const movie = movies.find(m => m.id === id);
  if (!movie) {
    alert('Movie not found');
    window.location.href = 'index.html';
    return;
  }
  renderMovie(movie);
});

