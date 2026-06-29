const movies = [
  {
    title: "Inception",
    year: 2010,
    rating: 8.8,
    runtime: "148 min",
    genre: ["Sci-Fi", "Thriller"],
    director: "Christopher Nolan",
    cast: ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Elliot Page"],
    tags: ["mind-bending", "award-winning"],
    palette: ["#111827", "#0f766e", "#bf8b24"],
    plot: "A skilled thief enters dreams to steal secrets, then takes one last job that requires planting an idea."
  },
  {
    title: "The Dark Knight",
    year: 2008,
    rating: 9.0,
    runtime: "152 min",
    genre: ["Action", "Crime"],
    director: "Christopher Nolan",
    cast: ["Christian Bale", "Heath Ledger", "Aaron Eckhart"],
    tags: ["award-winning"],
    palette: ["#0f172a", "#334155", "#eab308"],
    plot: "Batman faces a criminal mastermind who pushes Gotham and its heroes into chaos."
  },
  {
    title: "Interstellar",
    year: 2014,
    rating: 8.7,
    runtime: "169 min",
    genre: ["Sci-Fi", "Adventure"],
    director: "Christopher Nolan",
    cast: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain"],
    tags: ["mind-bending", "award-winning"],
    palette: ["#1f2937", "#315f99", "#d8ded9"],
    plot: "A team travels through a wormhole searching for a future home for humanity."
  },
  {
    title: "Parasite",
    year: 2019,
    rating: 8.5,
    runtime: "132 min",
    genre: ["Drama", "Thriller"],
    director: "Bong Joon Ho",
    cast: ["Song Kang-ho", "Cho Yeo-jeong", "Park So-dam"],
    tags: ["award-winning"],
    palette: ["#20352f", "#a83d5d", "#f2d9a0"],
    plot: "Two families become dangerously entangled through class, deception, and opportunity."
  },
  {
    title: "Spirited Away",
    year: 2001,
    rating: 8.6,
    runtime: "125 min",
    genre: ["Animation", "Fantasy"],
    director: "Hayao Miyazaki",
    cast: ["Rumi Hiiragi", "Miyu Irino", "Mari Natsuki"],
    tags: ["family", "award-winning"],
    palette: ["#315f99", "#0f766e", "#f1c27d"],
    plot: "A young girl enters a spirit world and must find courage to save her parents."
  },
  {
    title: "La La Land",
    year: 2016,
    rating: 8.0,
    runtime: "128 min",
    genre: ["Musical", "Romance"],
    director: "Damien Chazelle",
    cast: ["Ryan Gosling", "Emma Stone", "John Legend"],
    tags: ["feel-good", "award-winning"],
    palette: ["#283593", "#a83d5d", "#f7c948"],
    plot: "An aspiring actor and a jazz musician chase love and ambition in Los Angeles."
  },
  {
    title: "Coco",
    year: 2017,
    rating: 8.4,
    runtime: "105 min",
    genre: ["Animation", "Family"],
    director: "Lee Unkrich",
    cast: ["Anthony Gonzalez", "Gael Garcia Bernal", "Benjamin Bratt"],
    tags: ["family", "feel-good", "award-winning"],
    palette: ["#7c2d12", "#0f766e", "#f97316"],
    plot: "A music-loving boy journeys through the Land of the Dead to discover his family story."
  },
  {
    title: "The Grand Budapest Hotel",
    year: 2014,
    rating: 8.1,
    runtime: "99 min",
    genre: ["Comedy", "Adventure"],
    director: "Wes Anderson",
    cast: ["Ralph Fiennes", "Tony Revolori", "Saoirse Ronan"],
    tags: ["feel-good", "award-winning"],
    palette: ["#a83d5d", "#e9a6b4", "#bf8b24"],
    plot: "A legendary concierge and his lobby boy are swept into theft, friendship, and intrigue."
  },
  {
    title: "Dune: Part Two",
    year: 2024,
    rating: 8.5,
    runtime: "166 min",
    genre: ["Sci-Fi", "Adventure"],
    director: "Denis Villeneuve",
    cast: ["Timothee Chalamet", "Zendaya", "Rebecca Ferguson"],
    tags: ["award-winning"],
    palette: ["#49392c", "#bf8b24", "#0f172a"],
    plot: "Paul Atreides joins the Fremen and confronts destiny on the desert planet Arrakis."
  },
  {
    title: "Everything Everywhere All at Once",
    year: 2022,
    rating: 7.8,
    runtime: "139 min",
    genre: ["Action", "Comedy"],
    director: "Daniel Kwan, Daniel Scheinert",
    cast: ["Michelle Yeoh", "Ke Huy Quan", "Stephanie Hsu"],
    tags: ["mind-bending", "award-winning"],
    palette: ["#172554", "#a83d5d", "#16a34a"],
    plot: "A laundromat owner discovers infinite lives and fights to reconnect with her family."
  },
  {
    title: "The Social Network",
    year: 2010,
    rating: 7.8,
    runtime: "120 min",
    genre: ["Drama", "Biography"],
    director: "David Fincher",
    cast: ["Jesse Eisenberg", "Andrew Garfield", "Justin Timberlake"],
    tags: ["award-winning"],
    palette: ["#111827", "#315f99", "#c4b5fd"],
    plot: "The rise of a social media empire becomes a story of ambition, lawsuits, and betrayal."
  },
  {
    title: "The Matrix",
    year: 1999,
    rating: 8.7,
    runtime: "136 min",
    genre: ["Sci-Fi", "Action"],
    director: "Lana Wachowski, Lilly Wachowski",
    cast: ["Keanu Reeves", "Laurence Fishburne", "Carrie-Anne Moss"],
    tags: ["mind-bending"],
    palette: ["#052e16", "#16a34a", "#111827"],
    plot: "A hacker learns reality is a simulation and joins a rebellion against machine control."
  },
  {
    title: "Forrest Gump",
    year: 1994,
    rating: 8.8,
    runtime: "142 min",
    genre: ["Drama", "Romance"],
    director: "Robert Zemeckis",
    cast: ["Tom Hanks", "Robin Wright", "Gary Sinise"],
    tags: ["feel-good", "award-winning"],
    palette: ["#315f99", "#f8fafc", "#bf8b24"],
    plot: "A kind-hearted man witnesses decades of American history while following his heart."
  },
  {
    title: "Toy Story",
    year: 1995,
    rating: 8.3,
    runtime: "81 min",
    genre: ["Animation", "Family"],
    director: "John Lasseter",
    cast: ["Tom Hanks", "Tim Allen", "Don Rickles"],
    tags: ["family", "feel-good"],
    palette: ["#315f99", "#facc15", "#dc2626"],
    plot: "A cowboy doll and a space ranger learn teamwork when their world changes."
  },
  {
    title: "Jaws",
    year: 1975,
    rating: 8.1,
    runtime: "124 min",
    genre: ["Thriller", "Adventure"],
    director: "Steven Spielberg",
    cast: ["Roy Scheider", "Robert Shaw", "Richard Dreyfuss"],
    tags: ["award-winning"],
    palette: ["#0f172a", "#315f99", "#f8fafc"],
    plot: "A seaside town faces terror when a great white shark threatens its summer season."
  },
  {
    title: "3 Idiots",
    year: 2009,
    rating: 8.4,
    runtime: "170 min",
    genre: ["Comedy", "Drama"],
    director: "Rajkumar Hirani",
    cast: ["Aamir Khan", "R. Madhavan", "Sharman Joshi"],
    tags: ["feel-good"],
    palette: ["#0f766e", "#f7c948", "#dc2626"],
    plot: "Three engineering students challenge pressure, tradition, and the meaning of success."
  }
];

const state = {
  query: "",
  genre: "all",
  year: "all",
  rating: 0,
  sort: "match",
  tag: "all",
  showWatchlist: false,
  watchlist: JSON.parse(localStorage.getItem("filmfinder-watchlist") || "[]")
};

const elements = {
  searchInput: document.querySelector("#searchInput"),
  genreFilter: document.querySelector("#genreFilter"),
  yearFilter: document.querySelector("#yearFilter"),
  ratingFilter: document.querySelector("#ratingFilter"),
  sortSelect: document.querySelector("#sortSelect"),
  resultCount: document.querySelector("#resultCount"),
  watchlistCount: document.querySelector("#watchlistCount"),
  resultsGrid: document.querySelector("#resultsGrid"),
  emptyState: document.querySelector("#emptyState"),
  resetButton: document.querySelector("#resetButton"),
  watchlistToggle: document.querySelector("#watchlistToggle"),
  template: document.querySelector("#movieCardTemplate")
};

function setupGenres() {
  const genres = [...new Set(movies.flatMap((movie) => movie.genre))].sort();
  genres.forEach((genre) => {
    const option = document.createElement("option");
    option.value = genre;
    option.textContent = genre;
    elements.genreFilter.append(option);
  });
}

function normalize(value) {
  return value.toLowerCase().trim();
}

function movieText(movie) {
  return normalize([
    movie.title,
    movie.year,
    movie.genre.join(" "),
    movie.director,
    movie.cast.join(" "),
    movie.tags.join(" "),
    movie.plot
  ].join(" "));
}

function yearMatches(movie) {
  if (state.year === "all") return true;
  if (state.year === "2020s") return movie.year >= 2020;
  if (state.year === "2010s") return movie.year >= 2010 && movie.year <= 2019;
  if (state.year === "2000s") return movie.year >= 2000 && movie.year <= 2009;
  if (state.year === "1990s") return movie.year >= 1990 && movie.year <= 1999;
  return movie.year < 1990;
}

function scoreMovie(movie) {
  const query = normalize(state.query);
  if (!query) return movie.rating;
  const title = normalize(movie.title);
  const director = normalize(movie.director);
  const cast = normalize(movie.cast.join(" "));
  let score = 0;
  if (title === query) score += 80;
  if (title.includes(query)) score += 50;
  if (director.includes(query)) score += 25;
  if (cast.includes(query)) score += 20;
  if (movieText(movie).includes(query)) score += 10;
  return score + movie.rating;
}

function getFilteredMovies() {
  const query = normalize(state.query);
  let filtered = movies
    .map((movie) => ({ ...movie, matchScore: scoreMovie(movie) }))
    .filter((movie) => !query || movieText(movie).includes(query))
    .filter((movie) => state.genre === "all" || movie.genre.includes(state.genre))
    .filter((movie) => yearMatches(movie))
    .filter((movie) => movie.rating >= state.rating)
    .filter((movie) => state.tag === "all" || movie.tags.includes(state.tag))
    .filter((movie) => !state.showWatchlist || state.watchlist.includes(movie.title));

  if (state.sort === "rating") filtered.sort((a, b) => b.rating - a.rating);
  if (state.sort === "year") filtered.sort((a, b) => b.year - a.year);
  if (state.sort === "title") filtered.sort((a, b) => a.title.localeCompare(b.title));
  if (state.sort === "match") filtered.sort((a, b) => b.matchScore - a.matchScore);

  return filtered;
}

function renderPoster(canvas, movie) {
  const ctx = canvas.getContext("2d");
  const [primary, secondary, highlight] = movie.palette;
  const gradient = ctx.createLinearGradient(0, 0, 360, 540);
  gradient.addColorStop(0, primary);
  gradient.addColorStop(0.55, secondary);
  gradient.addColorStop(1, highlight);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 360, 540);

  ctx.globalAlpha = 0.22;
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(288, 96, 88, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(74, 430, 130, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;

  ctx.fillStyle = "rgba(255,255,255,0.92)";
  ctx.fillRect(36, 54, 288, 6);
  ctx.fillRect(36, 480, 288, 6);

  ctx.fillStyle = "#ffffff";
  ctx.font = "800 38px Segoe UI, sans-serif";
  wrapCanvasText(ctx, movie.title.toUpperCase(), 36, 200, 286, 44);
  ctx.font = "700 24px Segoe UI, sans-serif";
  ctx.fillText(String(movie.year), 36, 392);
  ctx.font = "700 20px Segoe UI, sans-serif";
  ctx.fillText(movie.genre[0], 36, 426);
}

function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(" ");
  let line = "";
  words.forEach((word) => {
    const test = `${line}${word} `;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, y);
      line = `${word} `;
      y += lineHeight;
    } else {
      line = test;
    }
  });
  ctx.fillText(line, x, y);
}

function render() {
  const filtered = getFilteredMovies();
  elements.resultsGrid.textContent = "";
  elements.resultCount.textContent = filtered.length;
  elements.watchlistCount.textContent = state.watchlist.length;
  elements.watchlistToggle.textContent = state.showWatchlist ? "Show all movies" : "Show watchlist";
  elements.emptyState.hidden = filtered.length > 0;

  filtered.forEach((movie) => {
    const card = elements.template.content.firstElementChild.cloneNode(true);
    card.querySelector("h3").textContent = movie.title;
    card.querySelector(".meta").textContent = `${movie.year} | ${movie.runtime} | ${movie.genre.join(", ")} | ${movie.director}`;
    card.querySelector(".description").textContent = movie.plot;
    card.querySelector(".rating-badge").textContent = movie.rating.toFixed(1);

    const saveButton = card.querySelector(".save-button");
    const saved = state.watchlist.includes(movie.title);
    saveButton.classList.toggle("saved", saved);
    saveButton.textContent = saved ? "\u2605" : "\u2606";
    saveButton.setAttribute("aria-label", saved ? `Remove ${movie.title} from watchlist` : `Save ${movie.title}`);
    saveButton.addEventListener("click", () => toggleWatchlist(movie.title));

    const tagRow = card.querySelector(".tag-row");
    [...movie.tags, ...movie.genre.slice(0, 1)].forEach((tag) => {
      const tagElement = document.createElement("span");
      tagElement.textContent = tag;
      tagRow.append(tagElement);
    });

    renderPoster(card.querySelector("canvas"), movie);
    elements.resultsGrid.append(card);
  });
}

function toggleWatchlist(title) {
  state.watchlist = state.watchlist.includes(title)
    ? state.watchlist.filter((item) => item !== title)
    : [...state.watchlist, title];
  localStorage.setItem("filmfinder-watchlist", JSON.stringify(state.watchlist));
  render();
}

function resetFilters() {
  state.query = "";
  state.genre = "all";
  state.year = "all";
  state.rating = 0;
  state.sort = "match";
  state.tag = "all";
  state.showWatchlist = false;
  elements.searchInput.value = "";
  elements.genreFilter.value = "all";
  elements.yearFilter.value = "all";
  elements.ratingFilter.value = "0";
  elements.sortSelect.value = "match";
  document.querySelectorAll(".chip").forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.tag === "all");
  });
  render();
}

function bindEvents() {
  elements.searchInput.addEventListener("input", (event) => {
    state.query = event.target.value;
    render();
  });
  elements.genreFilter.addEventListener("change", (event) => {
    state.genre = event.target.value;
    render();
  });
  elements.yearFilter.addEventListener("change", (event) => {
    state.year = event.target.value;
    render();
  });
  elements.ratingFilter.addEventListener("change", (event) => {
    state.rating = Number(event.target.value);
    render();
  });
  elements.sortSelect.addEventListener("change", (event) => {
    state.sort = event.target.value;
    render();
  });
  document.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      state.tag = chip.dataset.tag;
      document.querySelectorAll(".chip").forEach((item) => item.classList.remove("active"));
      chip.classList.add("active");
      render();
    });
  });
  elements.resetButton.addEventListener("click", resetFilters);
  elements.watchlistToggle.addEventListener("click", () => {
    state.showWatchlist = !state.showWatchlist;
    render();
  });
}

setupGenres();
bindEvents();
render();
