const movies = [
  { title: "Dune : Deuxième Partie", year: "2024", genre: "Science-fiction", score: "98%", poster: "https://image.tmdb.org/t/p/w780/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg" },
  { title: "Oppenheimer", year: "2023", genre: "Drame", score: "96%", poster: "https://image.tmdb.org/t/p/w780/ptpr0kGAckfQkJeJIt8st5dglvd.jpg" },
  { title: "Anatomie d'une chute", year: "2023", genre: "Drame", score: "94%", poster: "https://image.tmdb.org/t/p/w780/kQs6keheMwCxJxrzV83VUwFtHkB.jpg" },
  { title: "Les Gardiens de la Galaxie Vol. 3", year: "2023", genre: "Action", score: "92%", poster: "https://image.tmdb.org/t/p/w780/r2J02Z2OpNTctfOSN1Ydgii51I3.jpg" },
  { title: "Le Garçon et le Héron", year: "2023", genre: "Animation", score: "91%", poster: "https://image.tmdb.org/t/p/w780/f4oZTcfGrVTXKTWg157AwikXqmP.jpg" },
  { title: "Civil War", year: "2024", genre: "Action", score: "89%", poster: "https://image.tmdb.org/t/p/w780/sh7Rg8Er3tFcN9BpKIPOMvALgZd.jpg" },
  { title: "Pauvres Créatures", year: "2023", genre: "Drame", score: "88%", poster: "https://image.tmdb.org/t/p/w780/kCGlIMHnOm8JPXq3rXM6c5wMxcT.jpg" },
  { title: "Spider-Man: Across the Spider-Verse", year: "2023", genre: "Animation", score: "97%", poster: "https://image.tmdb.org/t/p/w780/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg" },
  { title: "Furiosa", year: "2024", genre: "Action", score: "87%", poster: "https://image.tmdb.org/t/p/w780/iADOJ8Zymht2JPMoy3R7xceZprc.jpg" },
  { title: "The Creator", year: "2023", genre: "Science-fiction", score: "86%", poster: "https://image.tmdb.org/t/p/w780/vBZ0qvaRxqEhZwl6LWmruJqWE8Z.jpg" }
];

const grid = document.getElementById("movieGrid");
const searchPanel = document.getElementById("searchPanel");
const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");

function renderMovies(list) {
  grid.innerHTML = list.map((movie, index) => `
    <article class="movie-card" data-genre="${movie.genre}">
      <div class="poster-wrap">
        <img src="${movie.poster}" alt="${movie.title}" loading="${index < 5 ? "eager" : "lazy"}" />
        <div class="poster-actions">
          <button type="button" aria-label="Ajouter ${movie.title} à ma liste">+</button>
          <button type="button" aria-label="Voir les détails de ${movie.title}" class="card-details">▶</button>
        </div>
      </div>
      <h3>${movie.title}</h3>
      <div class="movie-info"><span class="score">${movie.score}</span><span>${movie.year}</span><span>${movie.genre}</span></div>
    </article>
  `).join("");
}

renderMovies(movies);

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".filter.active")?.classList.remove("active");
    button.classList.add("active");
    const genre = button.dataset.filter;
    renderMovies(genre === "Tous" ? movies : movies.filter(movie => movie.genre === genre));
  });
});

document.getElementById("searchToggle").addEventListener("click", () => {
  searchPanel.classList.add("open");
  searchPanel.setAttribute("aria-hidden", "false");
  searchInput.focus();
});
document.getElementById("searchClose").addEventListener("click", () => {
  searchPanel.classList.remove("open");
  searchPanel.setAttribute("aria-hidden", "true");
});

searchInput.addEventListener("input", () => {
  const term = searchInput.value.trim().toLowerCase();
  const matches = term ? movies.filter(movie =>
    `${movie.title} ${movie.genre} ${movie.year}`.toLowerCase().includes(term)
  ) : [];
  searchResults.innerHTML = matches.slice(0, 4).map(movie => `
    <a class="search-result" href="#films"><img src="${movie.poster}" alt=""><span>${movie.title}</span></a>
  `).join("");
});

searchResults.addEventListener("click", () => {
  searchPanel.classList.remove("open");
  searchPanel.setAttribute("aria-hidden", "true");
});

const modal = document.getElementById("detailsModal");
document.getElementById("openDetails").addEventListener("click", () => modal.showModal());
document.getElementById("modalClose").addEventListener("click", () => modal.close());
modal.addEventListener("click", event => {
  if (event.target === modal) modal.close();
});

document.getElementById("saveHero").addEventListener("click", event => {
  const button = event.currentTarget;
  button.classList.toggle("saved");
  button.lastChild.textContent = button.classList.contains("saved") ? " Ajoutée" : " Ma liste";
});

document.querySelectorAll(".main-nav a").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelector(".main-nav a.active")?.classList.remove("active");
    link.classList.add("active");
  });
});
