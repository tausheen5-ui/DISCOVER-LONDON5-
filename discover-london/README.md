# Discover London – City Guide Website

CPU4104-20C Web Development – Summative Assessment (June 2025 cohort)

A responsive, mobile-first city guide for tourists visiting London. Built with **HTML, CSS and plain JavaScript (DOM manipulation only)**. No frameworks, libraries or backend are used.

## How to run the project

1. Download or clone the repository.
2. Open the folder and double-click `index.html` to open it in a web browser (Chrome, Edge, Firefox or Safari).
3. Or, in VS Code, right-click `index.html` and choose **Open with Live Server**.

No installation or internet connection is needed, except for the map on the Contact page, which loads from Google Maps.

## Folder structure

```
discover-london/
├── index.html          Home: logo, navigation, hero, quick facts, featured attractions, footer
├── attractions.html    All attractions with search, category filter and details
├── favourites.html     My Places: saved attractions, total count, remove buttons
├── about.html          About London and show/hide visitor information
├── contact.html        Enquiry form with JavaScript validation and a map
├── css/
│   └── style.css       One mobile-first stylesheet (breakpoints at 600px and 960px)
├── js/
│   └── script.js       All interactivity (DOM manipulation only)
├── media/
│   └── images/         Images resized to 1000px max and saved as WebP
├── evidence/           Lighthouse before/after screenshots (Problem1/Fix1, Problem2/Fix2)
└── README.md
```

## Features

### Pages
- **Home** – logo, navigation bar, split hero with London introduction and photograph, "London at a Glance" facts, three featured attractions, food and shopping market cards, footer.
- **Attractions** – nine attractions, including Borough Market (Food Market) and Covent Garden Market (Shopping Market). Each card has an image, name, short description, category, area, a **View Details** button and an **Add to Favourites** button.
- **My Places** – shows every saved attraction, the total number saved, a Remove button on each card and a Remove all button.
- **About London** – what makes the city distinctive, plus show/hide visitor tips.
- **Contact** – enquiry form with validation.

### JavaScript (DOM manipulation)
| Feature | How it works |
|---|---|
| Attraction cards | Built from one data array with `createElement`, so the home, attractions and favourites pages all use the same `createCard()` function. |
| Add / remove favourites | Saved as a list of ids in `localStorage`, so the list stays after the browser is closed. |
| Live favourites total | `updateFavouriteCount()` updates every `.fav_count` badge on the page. |
| Search | The `input` event filters cards as the user types (name, description, area, category). |
| Category filter | Buttons with `data-category`; works together with the search. |
| Show / hide details | View Details toggles a hidden panel (nearest Tube, price, visitor tip) and updates `aria-expanded`. Links from the home page (`attractions.html#tower-bridge`) open that attraction's details. |
| Mobile menu | Hamburger button opens and closes the navigation; Escape closes it. |
| Form validation | Checks name, email format, topic and message length, shows errors under each field, moves focus to the first error and shows a success message. |
| Simple analytics | Counts page views on this device in `localStorage` and shows the total in the footer. |

### CSS
- Mobile-first: base styles for phones, then `@media (min-width: 600px)` for tablets and `@media (min-width: 960px)` for desktops.
- CSS Grid for card layouts, Flexbox for the navigation, buttons and cards.
- Colour variables taken from the Union Flag (navy `#012169`, red `#c8102e`).
- Selectors used: element, class, ID (`#status_message`), pseudo-classes (`:hover`, `:focus-visible`, `:focus-within`, `:nth-child`, `:not`), pseudo-elements (`::after`) and attribute selectors (`[aria-pressed="true"]`, `[aria-expanded="true"]`, `[aria-current="page"]`, `input[type="email"]`).
- `prefers-reduced-motion` turns off animations for users who ask for less motion.

### Accessibility
- Semantic HTML: `header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, `fieldset`, `dl`.
- Skip-to-content link, visible focus outlines, alt text on every meaningful image.
- `aria-expanded`, `aria-pressed`, `aria-current`, `aria-live` and `aria-invalid` keep screen readers informed.
- Every form control has a linked `<label>`.

### SEO
- A unique `<title>` and meta description on every page, `lang="en-GB"`, one `<h1>` per page, and Open Graph tags.

## Lighthouse audit (accessibility)

The original project contains earlier Chrome Lighthouse audit screenshots in the `evidence` folder. These screenshots describe the previous version and have not been regenerated for the updated homepage and markets.

| Issue | Before | Fix | After |
|---|---|---|---|
| 1. Form elements without labels (`Problem1.png` → `Fix1.png`) | The search box on attractions.html had `<label for="">`, so it was not linked to its input. Score 87. | Added `id="search_input"` to the input and `for="search_input"` to the label. | 100 |
| 2. Touch targets too small (`Problem2.png` → `Fix2.png`) | Navigation links were small with little space between them. Score 93. | Nav links given padding, a 44 × 44px menu button on mobile and gaps between card buttons. | 100 |

Original project’s reported Lighthouse scores (desktop run, not remeasured after this update): Accessibility 100, Best Practices 100 and SEO 100 on all five pages.

## Image credits

Photographs of Buckingham Palace, Tower Bridge, the London Eye, the British Museum, Westminster Abbey, the Houses of Parliament, Hyde Park and the London skyline were collected for this student project and are used for educational purposes only. Images were resized and converted to WebP for faster loading.

### Market photographs added in this update

- Borough Market: [Stalls at Borough Market 1](https://commons.wikimedia.org/wiki/File:Stalls_at_Borough_Market_1.jpg), by Rob Qld, licensed under [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). Converted to WebP.
- Covent Garden: [Covent Garden Market interior](https://commons.wikimedia.org/wiki/File:Covent_Garden_Market_interior.jpg), by Nathan Meijer, licensed under [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). Resized and converted to WebP.

Market information: [Borough Market visitor information](https://boroughmarket.org.uk/visit-us/), [Joli](https://boroughmarket.org.uk/traders/joli/), [BAO Borough](https://boroughmarket.org.uk/traders/bao-borough/), [Arabica To Go](https://boroughmarket.org.uk/traders/arabica/), and [Covent Garden markets](https://www.coventgarden.london/Shop/Markets).

## Author

Pannah – CPU4104 Web Development, 2026
