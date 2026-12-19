// Colleges around Baneshwor - script.js

const CATEGORIES = [
  "Tribhuvan University",
  "Pokhara University",
  "Foreign university",
  "Professional body (ACCA)"
];

const FAV_KEY = "baneshwor-favourites";
const ADDED_KEY = "baneshwor-added";
const THEME_KEY = "baneshwor-theme";

// all records (from data.json + added by the user)
let allPlaces = [];
let favourites = [];

// page elements
const cardsBox = document.querySelector("#cards");
const searchInput = document.querySelector("#search");
const categorySelect = document.querySelector("#category-filter");
const sortSelect = document.querySelector("#sort");
const favOnly = document.querySelector("#fav-only");
const messageBox = document.querySelector("#message");
const reportForm = document.querySelector("#report-form");
const formStatus = document.querySelector("#form-status");
const themeButton = document.querySelector("#theme-toggle");

// ---------- localStorage helpers ----------

const readList = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key) ?? "[]");
  } catch (err) {
    return [];
  }
};

const saveList = (key, list) => {
  localStorage.setItem(key, JSON.stringify(list));
};

// ---------- loading ----------

const loadData = () => {
  fetch("data.json")
    .then((response) => {
      if (!response.ok) {
        throw new Error("Bad response: " + response.status);
      }
      return response.json();
    })
    .then((data) => {
      allPlaces = [...data, ...readList(ADDED_KEY)];
      favourites = readList(FAV_KEY);
      fillCategoryLists();
      readUrlFilter();
      render();
    })
    .catch((err) => {
      console.error(err);
      showMessage("Sorry, the college list could not be loaded. Please check your connection and refresh the page.");
    });
};

const fillCategoryLists = () => {
  const reportSelect = document.querySelector("#r-category");
  CATEGORIES.forEach((cat) => {
    const opt1 = document.createElement("option");
    opt1.value = cat;
    opt1.textContent = cat;
    categorySelect.append(opt1);

    const opt2 = document.createElement("option");
    opt2.value = cat;
    opt2.textContent = cat;
    reportSelect.append(opt2);
  });
};

// stretch: ?category=Pokhara%20University in the address
const readUrlFilter = () => {
  const params = new URLSearchParams(window.location.search);
  const wanted = params.get("category");
  if (wanted && CATEGORIES.includes(wanted)) {
    categorySelect.value = wanted;
  }
};

// ---------- filtering and sorting ----------

const matchesSearch = (place, text) => {
  const { name, area, programs } = place;
  const haystack = `${name} ${area} ${programs.join(" ")}`.toLowerCase();
  return haystack.includes(text);
};

const getVisiblePlaces = () => {
  const text = searchInput.value.trim().toLowerCase();
  const category = categorySelect.value;

  const filtered = allPlaces.filter((place) => {
    const okSearch = matchesSearch(place, text);
    const okCategory = category === "all" || place.category === category;
    const okFav = !favOnly.checked || favourites.includes(place.id);
    return okSearch && okCategory && okFav;
  });

  return sortPlaces(filtered, sortSelect.value);
};

const sortPlaces = (list, how) => {
  const copy = [...list];
  if (how === "year-asc") {
    copy.sort((a, b) => a.established - b.established);
  } else if (how === "year-desc") {
    copy.sort((a, b) => b.established - a.established);
  } else if (how === "programs-asc") {
    copy.sort((a, b) => a.programs.length - b.programs.length);
  } else if (how === "programs-desc") {
    copy.sort((a, b) => b.programs.length - a.programs.length);
  } else {
    copy.sort((a, b) => a.name.localeCompare(b.name));
  }
  return copy;
};

// ---------- rendering ----------

const showMessage = (text) => {
  messageBox.textContent = text;
  messageBox.hidden = false;
};

const hideMessage = () => {
  messageBox.hidden = true;
  messageBox.textContent = "";
};

const makeCard = (place) => {
  const { id, name, area, ownership, category, affiliation, established, programs, website, note } = place;
  const isFav = favourites.includes(id);

  const card = document.createElement("article");
  card.className = "card";

  const title = document.createElement("h3");
  title.textContent = name;

  const badge = document.createElement("span");
  badge.className = "badge";
  badge.textContent = category;

  const where = document.createElement("p");
  where.className = "meta";
  where.textContent = `${area} | ${ownership} college`;

  const affil = document.createElement("p");
  affil.textContent = `Affiliation: ${affiliation}`;

  const year = document.createElement("p");
  year.textContent = `Established: ${established}`;

  const count = document.createElement("p");
  count.textContent = `${programs.length} programs listed:`;

  const list = document.createElement("ul");
  programs.forEach((prog) => {
    const li = document.createElement("li");
    li.textContent = prog;
    list.append(li);
  });

  card.append(title, badge, where, affil, year, count, list);

  if (note) {
    const noteP = document.createElement("p");
    noteP.className = "meta";
    noteP.textContent = `Note: ${note}`;
    card.append(noteP);
  }

  if (website) {
    const link = document.createElement("a");
    link.href = `https://${website}`;
    link.textContent = website;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    card.append(link);
  }

  const favBtn = document.createElement("button");
  favBtn.type = "button";
  favBtn.className = "fav-btn";
  favBtn.dataset.id = id;
  favBtn.setAttribute("aria-pressed", String(isFav));
  favBtn.textContent = isFav ? "Saved to favourites" : "Add to favourites";
  card.append(favBtn);

  return card;
};

const updateSummary = (places) => {
  const stats = places.reduce(
    (acc, place) => {
      acc.years += place.established;
      acc.programs += place.programs.length;
      if (place.ownership === "Community") {
        acc.community += 1;
      }
      if (acc.oldest === null || place.established < acc.oldest.established) {
        acc.oldest = place;
      }
      return acc;
    },
    { years: 0, programs: 0, community: 0, oldest: null }
  );

  document.querySelector("#sum-count").textContent = places.length;
  document.querySelector("#sum-community").textContent = stats.community;
  document.querySelector("#sum-programs").textContent = stats.programs;

  if (places.length === 0) {
    document.querySelector("#sum-avg").textContent = "-";
    document.querySelector("#sum-oldest").textContent = "-";
  } else {
    document.querySelector("#sum-avg").textContent = Math.round(stats.years / places.length);
    document.querySelector("#sum-oldest").textContent = `${stats.oldest.name} (${stats.oldest.established})`;
  }
};

const render = () => {
  const places = getVisiblePlaces();
  cardsBox.replaceChildren();

  if (places.length === 0) {
    const text = favOnly.checked && favourites.length === 0
      ? "You have not saved any favourites yet."
      : "No colleges match your search. Try a different word or choose All groups.";
    showMessage(text);
  } else {
    hideMessage();
    places.forEach((place) => cardsBox.append(makeCard(place)));
  }

  updateSummary(places);
};

// ---------- favourites (one listener on the container) ----------

const toggleFavourite = (id) => {
  if (favourites.includes(id)) {
    favourites = favourites.filter((favId) => favId !== id);
  } else {
    favourites = [...favourites, id];
  }
  saveList(FAV_KEY, favourites);
  render();
};

cardsBox.addEventListener("click", (e) => {
  const btn = e.target.closest(".fav-btn");
  if (!btn) {
    return;
  }
  toggleFavourite(Number(btn.dataset.id));
});

// ---------- search, filter, sort ----------

searchInput.addEventListener("input", render);
categorySelect.addEventListener("change", render);
sortSelect.addEventListener("change", render);
favOnly.addEventListener("change", render);

// pressing Enter in the search box should not reload the page
document.querySelector("#controls").addEventListener("submit", (e) => {
  e.preventDefault();
});

// ---------- report form ----------

const validateForm = (values) => {
  const errors = [];
  const thisYear = 2026;

  if (values.name.length < 3) {
    errors.push({ field: "name", text: "Please enter the college name (at least 3 letters)." });
  }
  if (values.area.length < 3) {
    errors.push({ field: "area", text: "Please enter the area or street." });
  }
  if (!values.ownership) {
    errors.push({ field: "ownership", text: "Please choose Community or Private." });
  }
  if (!values.category) {
    errors.push({ field: "category", text: "Please choose an affiliation group." });
  }
  if (!Number.isInteger(values.year) || values.year < 1900 || values.year > thisYear) {
    errors.push({ field: "year", text: `Enter a year between 1900 and ${thisYear}.` });
  }
  if (values.programs.length === 0) {
    errors.push({ field: "programs", text: "Enter at least one program, separated by commas." });
  }
  return errors;
};

const clearErrors = () => {
  document.querySelectorAll(".error").forEach((p) => {
    p.textContent = "";
  });
  formStatus.textContent = "";
};

reportForm.addEventListener("submit", (e) => {
  e.preventDefault();
  clearErrors();

  const checked = reportForm.querySelector('input[name="ownership"]:checked');
  const values = {
    name: reportForm.elements.name.value.trim(),
    area: reportForm.elements.area.value.trim(),
    ownership: checked ? checked.value : "",
    category: reportForm.elements.category.value,
    year: Number(reportForm.elements.year.value),
    programs: reportForm.elements.programs.value
      .split(",")
      .map((p) => p.trim())
      .filter((p) => p !== "")
  };

  const errors = validateForm(values);

  if (errors.length > 0) {
    errors.forEach(({ field, text }) => {
      document.querySelector(`#err-${field}`).textContent = text;
    });
    formStatus.textContent = "Please fix the messages above and try again.";
    return;
  }

  const newPlace = {
    id: Date.now(),
    name: values.name,
    area: values.area,
    ownership: values.ownership,
    category: values.category,
    affiliation: values.category,
    established: values.year,
    programs: values.programs,
    website: "",
    note: "Added by you, not checked.",
    lastChecked: ""
  };

  const added = [...readList(ADDED_KEY), newPlace];
  saveList(ADDED_KEY, added);
  allPlaces = [...allPlaces, newPlace];

  reportForm.reset();
  formStatus.textContent = `${newPlace.name} was added to the list.`;
  render();
});

// ---------- dark mode ----------

const applyTheme = (theme) => {
  if (theme === "dark") {
    document.documentElement.dataset.theme = "dark";
  } else {
    delete document.documentElement.dataset.theme;
  }
  themeButton.setAttribute("aria-pressed", String(theme === "dark"));
  themeButton.textContent = theme === "dark" ? "Light mode" : "Dark mode";
};

themeButton.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  localStorage.setItem(THEME_KEY, next);
  applyTheme(next);
});

applyTheme(localStorage.getItem(THEME_KEY) ?? "light");
loadData();
