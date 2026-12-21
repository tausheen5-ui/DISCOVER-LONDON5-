/* =========================================================
   Discover London - script.js
   Plain JavaScript (DOM manipulation only, no libraries).

   Contents
   1. Attraction data
   2. Favourites (saved in localStorage)
   3. Building attraction cards
   4. Page set-up: Home, Attractions, Favourites
   5. Search and category filter
   6. Show / hide details
   7. Mobile navigation menu
   8. Contact form validation
   9. Simple analytics (page view counter)
   10. Start everything when the page loads
   ========================================================= */

/* ---------- 1. Attraction data ----------
   Every card on the site is built from this one list,
   so a new attraction only has to be added here. */
const attractions = [
  {
    id: "buckingham-palace",
    name: "Buckingham Palace",
    category: "landmark",
    area: "Westminster",
    image: "media/images/buckingham-palace.webp",
    alt: "Guards in red tunics and bearskin hats marching outside Buckingham Palace",
    description: "The official London home of the King and the setting for the famous Changing of the Guard ceremony.",
    details: {
      tube: "Green Park, Victoria or St James's Park",
      price: "Free to watch the guards; tickets needed for the State Rooms",
      tip: "Arrive early for the Changing of the Guard and check the official schedule, as it does not run every day."
    },
    featured: true
  },
  {
    id: "tower-bridge",
    name: "Tower Bridge",
    category: "landmark",
    area: "Tower Hill / Southwark",
    image: "media/images/tower-bridge.webp",
    alt: "Tower Bridge over the River Thames with its two Gothic stone towers",
    description: "A Victorian bascule bridge finished in 1894, with glass-floor walkways high above the Thames.",
    details: {
      tube: "Tower Hill or London Bridge",
      price: "Free to walk across; tickets for the walkways and engine rooms",
      tip: "Stand on the glass floor while the bridge lifts for a passing ship. Lift times are published online."
    },
    featured: true
  },
  {
    id: "london-eye",
    name: "London Eye",
    category: "landmark",
    area: "South Bank, Lambeth",
    image: "media/images/london-eye.webp",
    alt: "The London Eye observation wheel on the South Bank against a blue sky",
    description: "A 135-metre observation wheel opened in 2000, giving views across the whole city from glass capsules.",
    details: {
      tube: "Waterloo or Westminster",
      price: "Paid entry; booking online is usually cheaper",
      tip: "One rotation takes about 30 minutes. Go near sunset for the best light over Westminster."
    },
    featured: true
  },
  {
    id: "british-museum",
    name: "British Museum",
    category: "museum",
    area: "Bloomsbury",
    image: "media/images/british-museum.webp",
    alt: "The columned front entrance of the British Museum",
    description: "Founded in 1753, it holds world treasures such as the Rosetta Stone and the Egyptian mummies.",
    details: {
      tube: "Tottenham Court Road, Holborn or Russell Square",
      price: "Free entry (some special exhibitions are paid)",
      tip: "The museum is huge. Pick two or three galleries rather than trying to see everything in one visit."
    },
    featured: false
  },
  {
    id: "westminster-abbey",
    name: "Westminster Abbey",
    category: "historic",
    area: "Westminster",
    image: "media/images/westminster-abbey.webp",
    alt: "The Gothic west front and twin towers of Westminster Abbey",
    description: "A Gothic church where English and British monarchs have been crowned since 1066.",
    details: {
      tube: "Westminster or St James's Park",
      price: "Paid entry for sightseeing; free to attend services",
      tip: "It closes to sightseers on Sundays for worship, so plan a weekday visit."
    },
    featured: false
  },
  {
    id: "houses-of-parliament",
    name: "Houses of Parliament",
    category: "historic",
    area: "Westminster",
    image: "media/images/houses-of-parliament.webp",
    alt: "The Houses of Parliament and Elizabeth Tower (Big Ben) beside the River Thames",
    description: "The Palace of Westminster, home of the UK Parliament and the Elizabeth Tower, better known as Big Ben.",
    details: {
      tube: "Westminster",
      price: "Guided tours are paid; watching debates from the public galleries is free",
      tip: "Walk over Westminster Bridge for the classic photo of Big Ben and the river."
    },
    featured: false
  },
  {
    id: "hyde-park",
    name: "Hyde Park",
    category: "park",
    area: "Kensington / Mayfair",
    image: "media/images/hyde-park.webp",
    alt: "Green lawns and trees beside a path in Hyde Park",
    description: "One of London's largest Royal Parks, with the Serpentine lake, Speakers' Corner and long walking paths.",
    details: {
      tube: "Hyde Park Corner, Marble Arch or Knightsbridge",
      price: "Free",
      tip: "Hire a pedalo on the Serpentine in summer, or bring a picnic to the lawns."
    },
    featured: false
  },
  {
    id: "borough-market",
    name: "Borough Market",
    category: "food",
    area: "Southwark",
    image: "media/images/borough-market.webp",
    alt: "Food stalls with a variety of produce at Borough Market in London",
    description: "A lively food market for exploring flavours from around the world. Enjoy Malaysian and Taiwanese flavours, Lebanese-inspired street food, British produce and much more.",
    details: {
      tube: "London Bridge",
      price: "Free market entry; pay for food and drinks",
      tip: "Come hungry and explore the different stalls. Check the official Borough Market website for trading days and food options."
    },
    featured: false
  },
  {
    id: "covent-garden-market",
    name: "Covent Garden Market",
    category: "shopping",
    area: "West End",
    image: "media/images/covent-garden-market.webp",
    alt: "The covered Covent Garden market interior with its historic arched glass roof and shops",
    description: "Explore the historic Apple Market for jewellery, handmade crafts, artwork, antiques and souvenirs. Nearby boutiques and cafés make it a wonderful shopping and dining destination.",
    details: {
      tube: "Covent Garden",
      price: "Free market entry; purchases and dining are paid",
      tip: "Browse the Apple Market for gifts, watch street performers in the Piazza and check the market website for traders' schedules."
    },
    featured: false
  }
];

/* Readable labels for each category */
const categoryLabels = {
  landmark: "Landmark",
  museum: "Museum",
  historic: "Historic",
  park: "Park",
  food: "Food Market",
  shopping: "Shopping Market"
};

/* ---------- 2. Favourites ----------
   Saved favourites are stored as a list of attraction ids
   in localStorage so they stay after the page is closed. */
const FAVOURITES_KEY = "discoverLondonFavourites";

function getFavourites() {
  try {
    const saved = localStorage.getItem(FAVOURITES_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    // localStorage can be blocked in some browsers
    return [];
  }
}

function saveFavourites(list) {
  try {
    localStorage.setItem(FAVOURITES_KEY, JSON.stringify(list));
  } catch (error) {
    console.warn("Favourites could not be saved on this device.");
  }
}

function isFavourite(id) {
  return getFavourites().includes(id);
}

function addFavourite(id) {
  const list = getFavourites();
  if (!list.includes(id)) {
    list.push(id);
    saveFavourites(list);
  }
}

function removeFavourite(id) {
  const list = getFavourites().filter(function (savedId) {
    return savedId !== id;
  });
  saveFavourites(list);
}

/* Update every favourites counter on the page
   (the badge in the navigation and the total on My Places). */
function updateFavouriteCount() {
  const total = getFavourites().length;
  document.querySelectorAll(".fav_count").forEach(function (counter) {
    counter.textContent = total;
  });
}

/* Change a favourite button's text and state to match the saved list */
function updateFavouriteButton(button, id) {
  const saved = isFavourite(id);
  button.textContent = saved ? "♥ Saved" : "♡ Add to Favourites";
  button.setAttribute("aria-pressed", saved ? "true" : "false");
  button.classList.toggle("is_saved", saved);
}

/* Short message read out by screen readers and shown on screen */
function showMessage(text) {
  const message = document.getElementById("status_message");
  if (!message) return;
  message.textContent = text;
  message.classList.add("is_visible");
  clearTimeout(showMessage.timer);
  showMessage.timer = setTimeout(function () {
    message.classList.remove("is_visible");
  }, 2500);
}

/* ---------- 3. Building attraction cards ----------
   Creates one <article> card with createElement so the
   same function is used on every page. */
function createCard(attraction, options) {
  const settings = options || {};

  const card = document.createElement("article");
  card.className = "card";
  card.id = attraction.id;
  card.dataset.category = attraction.category;

  // Image
  const image = document.createElement("img");
  image.className = "card_image";
  image.src = attraction.image;
  image.alt = attraction.alt;
  image.loading = "lazy";
  image.width = 400;
  image.height = 260;
  card.appendChild(image);

  // Text content
  const body = document.createElement("div");
  body.className = "card_body";

  const tags = document.createElement("p");
  tags.className = "card_tags";
  const category = document.createElement("span");
  category.className = "tag tag_" + attraction.category;
  category.textContent = categoryLabels[attraction.category];
  const area = document.createElement("span");
  area.className = "card_area";
  area.textContent = "📍 " + attraction.area;
  tags.append(category, area);

  const title = document.createElement("h3");
  title.className = "card_title";
  title.textContent = attraction.name;

  const description = document.createElement("p");
  description.className = "card_text";
  description.textContent = attraction.description;

  body.append(tags, title, description);

  // Hidden details panel (shown with the View Details button)
  const detailsId = "details_" + attraction.id;
  const details = document.createElement("dl");
  details.className = "card_details";
  details.id = detailsId;
  details.hidden = true;
  addDetailRow(details, "Nearest Tube", attraction.details.tube);
  addDetailRow(details, "Price", attraction.details.price);
  addDetailRow(details, "Visitor tip", attraction.details.tip);
  body.appendChild(details);

  // Buttons
  const actions = document.createElement("div");
  actions.className = "card_actions";

  if (settings.detailsLink) {
    // On the home page "View Details" goes to the full listing
    const link = document.createElement("a");
    link.className = "btn btn_outline";
    link.href = "attractions.html#" + attraction.id;
    link.textContent = "View Details";
    actions.appendChild(link);
  } else {
    const detailsButton = document.createElement("button");
    detailsButton.type = "button";
    detailsButton.className = "btn btn_outline details_toggle";
    detailsButton.textContent = "View Details";
    detailsButton.setAttribute("aria-expanded", "false");
    detailsButton.setAttribute("aria-controls", detailsId);
    detailsButton.addEventListener("click", function () {
      toggleDetails(detailsButton, details);
    });
    actions.appendChild(detailsButton);
  }

  if (settings.removeButton) {
    // My Places page shows a Remove button instead
    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "btn btn_danger";
    removeButton.textContent = "Remove";
    removeButton.setAttribute("aria-label", "Remove " + attraction.name + " from My Places");
    removeButton.addEventListener("click", function () {
      removeFavourite(attraction.id);
      card.remove();
      updateFavouriteCount();
      showMessage(attraction.name + " removed from My Places");
      checkEmptyFavourites();
    });
    actions.appendChild(removeButton);
  } else {
    const favButton = document.createElement("button");
    favButton.type = "button";
    favButton.className = "btn btn_primary fav_button";
    favButton.setAttribute("aria-label", "Save " + attraction.name + " to My Places");
    updateFavouriteButton(favButton, attraction.id);
    favButton.addEventListener("click", function () {
      if (isFavourite(attraction.id)) {
        removeFavourite(attraction.id);
        showMessage(attraction.name + " removed from My Places");
      } else {
        addFavourite(attraction.id);
        showMessage(attraction.name + " added to My Places");
      }
      updateFavouriteButton(favButton, attraction.id);
      updateFavouriteCount();
    });
    actions.appendChild(favButton);
  }

  body.appendChild(actions);
  card.appendChild(body);
  return card;
}

/* Adds one term/description pair to the details list */
function addDetailRow(list, label, value) {
  const term = document.createElement("dt");
  term.textContent = label;
  const text = document.createElement("dd");
  text.textContent = value;
  list.append(term, text);
}

/* ---------- 4. Page set-up ---------- */

/* Home page: show only the featured attractions */
function setUpHomePage() {
  const grid = document.getElementById("featured_grid");
  if (grid) {
    attractions
      .filter(function (attraction) { return attraction.featured; })
      .forEach(function (attraction) {
        grid.appendChild(createCard(attraction, { detailsLink: true }));
      });
  }

  const marketsGrid = document.getElementById("markets_grid");
  if (marketsGrid) {
    attractions
      .filter(function (attraction) {
        return attraction.category === "food" || attraction.category === "shopping";
      })
      .forEach(function (attraction) {
        marketsGrid.appendChild(createCard(attraction, { detailsLink: true }));
      });
  }
}

/* Attractions page: show every attraction, plus search and filter */
function setUpAttractionsPage() {
  const grid = document.getElementById("attractions_grid");
  if (!grid) return;

  attractions.forEach(function (attraction) {
    grid.appendChild(createCard(attraction));
  });

  setUpSearchAndFilter();
  openDetailsFromLink();
  // Also works when the # part of the address changes on this page
  window.addEventListener("hashchange", openDetailsFromLink);
}

/* If the page was opened from attractions.html#tower-bridge,
   open that attraction's details and scroll to it. */
function openDetailsFromLink() {
  const id = window.location.hash.slice(1);
  if (!id) return;
  const card = document.getElementById(id);
  if (!card) return;
  const button = card.querySelector(".details_toggle");
  const details = card.querySelector(".card_details");
  if (button && details) {
    if (details.hidden) toggleDetails(button, details); // open it, never close it
    card.scrollIntoView({ behavior: "smooth", block: "start" });
    button.focus({ preventScroll: true });
  }
}

/* Favourites page: show the saved attractions only */
function setUpFavouritesPage() {
  const grid = document.getElementById("favourites_grid");
  if (!grid) return;

  const savedIds = getFavourites();
  savedIds.forEach(function (id) {
    const attraction = attractions.find(function (item) { return item.id === id; });
    if (attraction) {
      grid.appendChild(createCard(attraction, { removeButton: true }));
    }
  });

  const clearButton = document.getElementById("clear_favourites");
  if (clearButton) {
    clearButton.addEventListener("click", function () {
      saveFavourites([]);
      grid.innerHTML = "";
      updateFavouriteCount();
      showMessage("All saved places removed");
      checkEmptyFavourites();
    });
  }

  checkEmptyFavourites();
}

/* Show a friendly message when there are no saved places */
function checkEmptyFavourites() {
  const emptyMessage = document.getElementById("favourites_empty");
  const clearButton = document.getElementById("clear_favourites");
  if (!emptyMessage) return;
  const isEmpty = getFavourites().length === 0;
  const grid = document.getElementById("favourites_grid");
  emptyMessage.hidden = !isEmpty;
  if (grid) grid.hidden = isEmpty;
  if (clearButton) clearButton.hidden = isEmpty;
}

/* ---------- 5. Search and category filter ---------- */
let currentCategory = "all";

function setUpSearchAndFilter() {
  const searchInput = document.getElementById("search_input");
  const filterButtons = document.querySelectorAll(".filter_btn");

  if (searchInput) {
    // "input" runs on every key press, so results update as you type
    searchInput.addEventListener("input", applyFilters);
  }

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      currentCategory = button.dataset.category;
      // Highlight the chosen button only
      filterButtons.forEach(function (other) {
        other.setAttribute("aria-pressed", other === button ? "true" : "false");
      });
      applyFilters();
    });
  });

  applyFilters();
}

/* Hide every card that does not match both the search text
   and the chosen category, then update the results count. */
function applyFilters() {
  const searchInput = document.getElementById("search_input");
  const searchText = searchInput ? searchInput.value.trim().toLowerCase() : "";
  const cards = document.querySelectorAll("#attractions_grid .card");
  let visible = 0;

  cards.forEach(function (card) {
    const attraction = attractions.find(function (item) { return item.id === card.id; });
    const searchableText = (attraction.name + " " + attraction.description + " " +
      attraction.area + " " + categoryLabels[attraction.category]).toLowerCase();

    const matchesSearch = searchableText.includes(searchText);
    const matchesCategory = currentCategory === "all" || attraction.category === currentCategory;
    const show = matchesSearch && matchesCategory;

    card.hidden = !show;
    if (show) visible++;
  });

  const resultsCount = document.getElementById("results_count");
  if (resultsCount) {
    resultsCount.textContent = "Showing " + visible + " of " + cards.length + " attractions";
  }
  const noResults = document.getElementById("no_results");
  if (noResults) {
    noResults.hidden = visible !== 0;
  }
}

/* ---------- 6. Show / hide details ---------- */
function toggleDetails(button, details) {
  const isOpen = button.getAttribute("aria-expanded") === "true";
  button.setAttribute("aria-expanded", isOpen ? "false" : "true");
  button.textContent = isOpen ? "View Details" : "Hide Details";
  details.hidden = isOpen;
}

/* Generic show/hide for the travel tips on the About page */
function setUpInfoToggles() {
  document.querySelectorAll(".info_toggle").forEach(function (button) {
    const panel = document.getElementById(button.getAttribute("aria-controls"));
    if (!panel) return;
    button.addEventListener("click", function () {
      const isOpen = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", isOpen ? "false" : "true");
      panel.hidden = isOpen;
    });
  });
}

/* ---------- 7. Mobile navigation menu ---------- */
function setUpMenu() {
  const menuButton = document.getElementById("menu_toggle");
  const menu = document.getElementById("main_menu");
  if (!menuButton || !menu) return;

  menuButton.addEventListener("click", function () {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", isOpen ? "false" : "true");
    menu.classList.toggle("is_open", !isOpen);
  });

  // Close the menu with the Escape key
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && menu.classList.contains("is_open")) {
      menuButton.setAttribute("aria-expanded", "false");
      menu.classList.remove("is_open");
      menuButton.focus();
    }
  });
}

/* ---------- 8. Contact form validation ---------- */
function setUpContactForm() {
  const form = document.getElementById("contact_form");
  if (!form) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault(); // no backend, so stop the page reloading

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const topic = document.getElementById("topic");
    const message = document.getElementById("message");
    const success = document.getElementById("form_success");
    success.hidden = true;

    let isValid = true;
    let firstError = null;

    function check(field, errorText) {
      const error = document.getElementById(field.id + "_error");
      if (errorText) {
        error.textContent = errorText;
        field.setAttribute("aria-invalid", "true");
        isValid = false;
        if (!firstError) firstError = field;
      } else {
        error.textContent = "";
        field.removeAttribute("aria-invalid");
      }
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    check(name, name.value.trim().length < 2 ? "Please enter your name (at least 2 letters)." : "");
    check(email, !emailPattern.test(email.value.trim()) ? "Please enter a valid email address, e.g. name@example.com." : "");
    check(topic, topic.value === "" ? "Please choose a topic." : "");
    check(message, message.value.trim().length < 10 ? "Please write a message of at least 10 characters." : "");

    if (!isValid) {
      firstError.focus(); // move the user to the first problem
      return;
    }

    success.textContent = "Thank you, " + name.value.trim() + "! Your enquiry has been received. We will reply within 2 working days.";
    success.hidden = false;
    form.reset();
  });
}

/* ---------- 9. Simple analytics ----------
   Counts page views on this device with localStorage and shows
   the total in the footer. No data leaves the browser. */
function trackPageView() {
  const counter = document.getElementById("visit_count");
  try {
    const views = JSON.parse(localStorage.getItem("discoverLondonViews") || "{}");
    const page = document.body.dataset.page || "page";
    views[page] = (views[page] || 0) + 1;
    views.total = (views.total || 0) + 1;
    localStorage.setItem("discoverLondonViews", JSON.stringify(views));
    if (counter) counter.textContent = views.total;
  } catch (error) {
    if (counter) counter.textContent = "n/a";
  }
}

/* Footer year so the copyright line stays current */
function setYear() {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
}

/* ---------- 10. Start ---------- */
document.addEventListener("DOMContentLoaded", function () {
  setUpMenu();
  setUpHomePage();
  setUpAttractionsPage();
  setUpFavouritesPage();
  setUpInfoToggles();
  setUpContactForm();
  updateFavouriteCount();
  trackPageView();
  setYear();
});
