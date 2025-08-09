const API_KEY = '9c53b91679c9f7d73c09bb82cbb7c5e1'; // TMDb demo key

function searchMovie() {
  const query = document.getElementById("search-input").value;
  const url = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`;

  fetch(url)
    .then(response => response.json())
    .then(data => {
      const movieList = document.getElementById("movie-list");
      movieList.innerHTML = "";

      if (data.results.length === 0) {
        movieList.innerHTML = "<p>No results found.</p>";
        return;
      }

      data.results.forEach(movie => {
        const movieCard = document.createElement("div");
        movieCard.className = "movie-card";

        movieCard.innerHTML = `
          <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" alt="${movie.title}">
          <h3>${movie.title}</h3>
          <p><strong>Release:</strong> ${movie.release_date || 'Unknown'}</p>
          <p>${movie.overview ? movie.overview.substring(0, 100) + '...' : 'No description available.'}</p>
          <button onclick="alert('You can’t download this. No official link.')">Download</button>
        `;

        movieList.appendChild(movieCard);
      });
    })
    .catch(error => {
      console.error("Error fetching movies:", error);
      alert("Failed to fetch movie data.");
    });
}
