const series = [
  {
    id: "solo-leveling",
    title: "Solo Leveling",
    year: 2024,
    genre: "Action",
    genres: ["Action", "Aventure", "Fantasy"],
    score: "8.0",
    episodes: 12,
    poster: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx151807-it355ZgzquUd.png",
    trailer: "HkIKAnwLZCw",
    synopsis: "Dans un monde où des portails ouvrent sur des donjons, Jinwoo Sung, chasseur réputé faible, découvre un pouvoir qui lui permet de devenir plus fort après chaque combat."
  },
  {
    id: "frieren",
    title: "Frieren : au-delà de la fin du voyage",
    year: 2023,
    genre: "Fantasy",
    genres: ["Fantasy", "Aventure", "Drame"],
    score: "9.0",
    episodes: 28,
    poster: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx154587-qQTzQnEJJ3oB.jpg",
    trailer: "tR8YH0G67Rk",
    synopsis: "Après la grande aventure, l'elfe Frieren reprend la route. Le temps passe différemment pour elle, et chaque rencontre l'aide à mieux comprendre ses anciens compagnons."
  },
  {
    id: "jujutsu-kaisen",
    title: "Jujutsu Kaisen",
    year: 2020,
    genre: "Action",
    genres: ["Action", "Drame"],
    score: "8.4",
    episodes: 24,
    poster: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx113415-LHBAeoZDIsnF.jpg",
    trailer: "RIyb52EMx8c",
    synopsis: "Yuji Itadori rejoint une école d'exorcisme après avoir hérité d'une puissante malédiction. Avec ses camarades, il affronte des fléaux qui menacent les humains."
  },
  {
    id: "attack-on-titan",
    title: "L'Attaque des Titans",
    year: 2013,
    genre: "Action",
    genres: ["Action", "Drame", "Fantasy"],
    score: "8.5",
    episodes: 25,
    poster: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx16498-buvcRTBx4NSm.jpg",
    trailer: "LHtdKWJdif4",
    synopsis: "Derrière les remparts qui protègent l'humanité des Titans, Eren et ses amis s'engagent dans un combat qui révèle peu à peu les secrets de leur monde."
  },
  {
    id: "demon-slayer",
    title: "Demon Slayer",
    year: 2019,
    genre: "Action",
    genres: ["Action", "Aventure", "Fantasy"],
    score: "8.2",
    episodes: 26,
    poster: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx101922-WBsBl0ClmgYL.jpg",
    trailer: "6vMuWuWlW4I",
    synopsis: "Après le drame qui frappe sa famille, Tanjiro devient pourfendeur de démons et cherche un moyen de rendre son humanité à sa sœur Nezuko."
  },
  {
    id: "spy-family",
    title: "SPY x FAMILY",
    year: 2022,
    genre: "Comédie",
    genres: ["Comédie", "Action"],
    score: "8.3",
    episodes: 12,
    poster: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx140960-Kb6R5nYQfjmP.jpg",
    trailer: "_VRxEEBa1XU",
    synopsis: "Pour accomplir une mission secrète, l'espion Twilight fonde une famille de couverture sans savoir que sa femme est tueuse à gages et sa fille télépathe."
  },
  {
    id: "chainsaw-man",
    title: "Chainsaw Man",
    year: 2022,
    genre: "Action",
    genres: ["Action", "Drame"],
    score: "8.3",
    episodes: 12,
    poster: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx127230-DdP4vAdssLoz.png",
    trailer: "v4yLeNt-kCU",
    synopsis: "Endetté et seul, Denji mène une existence difficile avec son démon-tronçonneuse Pochita. Une rencontre bouleverse sa vie et l'entraîne dans une nouvelle équipe."
  },
  {
    id: "vinland-saga",
    title: "Vinland Saga",
    year: 2019,
    genre: "Drame",
    genres: ["Drame", "Aventure"],
    score: "8.7",
    episodes: 24,
    poster: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx101348-2fhDFPCuMNiz.jpg",
    trailer: "5xqEp7R9SYM",
    synopsis: "Dans l'Europe des Vikings, Thorfinn grandit au milieu des conflits et poursuit un chemin qui l'amènera à questionner la vengeance, la guerre et la liberté."
  }
];

const grid = document.getElementById("seriesGrid");
const searchPanel = document.getElementById("searchPanel");
const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");
const modal = document.getElementById("detailsModal");
const trailerPlayer = document.getElementById("trailerPlayer");

function renderSeries(items) {
  grid.innerHTML = items.map((item, index) => `
    <article class="series-card" data-series="${item.id}">
      <div class="poster-wrap">
        <img src="${item.poster}" alt="Affiche de ${item.title}" loading="${index < 4 ? "eager" : "lazy"}" />
        <div class="poster-actions">
          <button type="button" class="list-action" aria-label="Ajouter ${item.title} à ma liste">+</button>
          <button type="button" aria-label="Regarder la bande-annonce de ${item.title}" class="card-details">▶</button>
        </div>
      </div>
      <h3>${item.title}</h3>
      <div class="series-info"><span class="score">${item.score}/10</span><span>${item.year}</span><span>${item.episodes} épisodes</span></div>
    </article>
  `).join("");
}

function openSeriesDetails(id) {
  const item = series.find(entry => entry.id === id);
  if (!item) return;

  document.getElementById("modalGenre").textContent = item.genre;
  document.getElementById("modalTitle").textContent = item.title;
  document.getElementById("modalSynopsis").textContent = item.synopsis;
  document.getElementById("modalMeta").innerHTML = `
    <span class="match">${item.score} / 10</span>
    <span>${item.year}</span>
    <span>${item.episodes} épisodes</span>
    <span>Anime</span>
  `;

  const player = document.createElement("iframe");
  player.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(item.trailer)}?autoplay=1&rel=0`;
  player.title = `Bande-annonce : ${item.title}`;
  player.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
  player.referrerPolicy = "strict-origin-when-cross-origin";
  player.allowFullscreen = true;
  trailerPlayer.replaceChildren(player);

  const query = encodeURIComponent(item.title);
  document.getElementById("crunchyrollLink").href = `https://www.crunchyroll.com/search?q=${query}`;
  document.getElementById("netflixLink").href = `https://www.netflix.com/search?q=${query}`;
  document.getElementById("primeLink").href = `https://www.primevideo.com/search/ref=atv_nb_sr?phrase=${query}`;
  modal.showModal();
}

renderSeries(series);

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".filter.active")?.classList.remove("active");
    button.classList.add("active");
    const genre = button.dataset.filter;
    renderSeries(genre === "Tous" ? series : series.filter(item => item.genres.includes(genre)));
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
  const matches = term
    ? series.filter(item => `${item.title} ${item.genres.join(" ")} ${item.year}`.toLowerCase().includes(term))
    : [];
  searchResults.innerHTML = matches.slice(0, 4).map(item => `
    <button class="search-result" type="button" data-series="${item.id}">
      <img src="${item.poster}" alt="" loading="lazy" />
      <span>${item.title}</span>
    </button>
  `).join("");
});

searchResults.addEventListener("click", event => {
  const result = event.target.closest("[data-series]");
  if (!result) return;
  searchPanel.classList.remove("open");
  searchPanel.setAttribute("aria-hidden", "true");
  openSeriesDetails(result.dataset.series);
});

document.getElementById("openDetails").addEventListener("click", () => openSeriesDetails("solo-leveling"));
document.querySelector(".spotlight-details").addEventListener("click", () => openSeriesDetails("frieren"));
grid.addEventListener("click", event => {
  const detailsButton = event.target.closest(".card-details");
  if (detailsButton) {
    openSeriesDetails(detailsButton.closest(".series-card").dataset.series);
    return;
  }

  const listButton = event.target.closest(".list-action");
  if (listButton) {
    const saved = listButton.classList.toggle("saved");
    listButton.textContent = saved ? "✓" : "+";
    listButton.setAttribute("aria-pressed", String(saved));
  }
});

document.getElementById("modalClose").addEventListener("click", () => modal.close());
modal.addEventListener("click", event => {
  if (event.target === modal) modal.close();
});
modal.addEventListener("close", () => {
  trailerPlayer.replaceChildren();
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
