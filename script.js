const PORTFOLIO_PROJECTS = [
  {
    title: "FitPulse Studio Booking SPA (Project 3)",
    category: "mern",
    image: "images/fitpulse_home.png",
    description:
      "Full-stack MERN application featuring bcrypt auth, RBAC permissions, HTTP-only session cookies, SASS styling, SSL readiness, and offline PWA support.",
    tags: ["React", "Express", "MongoDB", "PWA"],
    repoUrl: "https://github.com/MigoSea/project3-fitpulse"
  },
  {
    title: "Book Library CRUD Portal (Module 6 Lab)",
    category: "mern",
    image: "images/book_list_crud.png",
    description:
      "End-to-end MongoDB, Express, and React catalog with create, edit, update, and delete workflows backed by Mongoose schemas.",
    tags: ["React", "Express", "Mongoose", "REST API"],
    repoUrl: "https://github.com/MigoSea/m6-w1-d3-assignment"
  },
  {
    title: "Inventory Management MERN App",
    category: "mern",
    image: "images/inventory_crud.png",
    description:
      "Full-stack inventory tracking portal connecting React Router views with a Node/Express REST backend and MongoDB persistence.",
    tags: ["Node.js", "MongoDB", "React Router"],
    repoUrl: "https://github.com/MigoSea/m6-w1-d1-homework"
  },
  {
    title: "Shop 2 React — E-Commerce Store & Sorter",
    category: "react",
    image: "images/shop2react.png",
    description:
      "Interactive product storefront with live cart item totals, quantity increment/decrement controls, and dynamic price sorting.",
    tags: ["React", "Bootstrap", "Cart State"],
    repoUrl: "https://github.com/MigoSea/m5-lab-assignment"
  },
  {
    title: "React Weather Forecast App",
    category: "react",
    image: "images/weather_app.png",
    description:
      "City-searchable weather app built with React Hooks fetching live forecast metrics, temperature ranges, and atmospheric icons.",
    tags: ["React Hooks", "Fetch API", "CSS3"],
    repoUrl: "https://github.com/MigoSea/m5-w4-d1-homework"
  },
  {
    title: "Weekly Rush Task Planner",
    category: "react",
    image: "images/rush_planner.png",
    description:
      "Multi-list day and task organizer supporting rush-priority sorting, completion toggling, and responsive task filtering.",
    tags: ["React", "State Sorting", "UI Design"],
    repoUrl: "https://github.com/MigoSea/m5-w4-d2-homework"
  },
  {
    title: "Redux Dark Theme Switcher",
    category: "redux",
    image: "images/theme_app_redux.png",
    description:
      "Styled-Components and Styled-Theming React application wired to Redux global state to synchronize light/dark themes.",
    tags: ["Redux", "React-Redux", "Styled-Components"],
    repoUrl: "https://github.com/MigoSea/m6-w3-d1-homework"
  },
  {
    title: "TV Apps Router Params Explorer",
    category: "redux",
    image: "images/router_params_tv.png",
    description:
      "React Router dynamic URL parameter application capturing clicked streaming app routes via useParams() and Bootstrap layout.",
    tags: ["React Router", "useParams", "Bootstrap 5"],
    repoUrl: "https://github.com/MigoSea/m6-w3-d2-homework"
  },
  {
    title: "Redux Thunk Counter Middleware",
    category: "redux",
    image: "images/redux_thunk_counter.png",
    description:
      "Centralized Redux store configured with applyMiddleware(thunk) dispatching increment, decrement, reset, and parameterized actions.",
    tags: ["Redux Thunk", "Middleware", "Connect API"],
    repoUrl: "https://github.com/MigoSea/m6-w4-d1-exercise"
  }
];

const ARCHITECTURE_QA = [
  {
    q: "1. Front-End vs. Back-End vs. Full-Stack",
    a: "Front-end focuses on the browser UI and client interactivity (HTML5, CSS3/SASS, JavaScript, React). Back-end handles business logic, databases, sessions, authentication, and REST APIs (Node.js, Express, MongoDB). Full-stack integrates both layers end-to-end cleanly."
  },
  {
    q: "2. Static App vs. Dynamic App (with examples)",
    a: "A static app serves fixed HTML/CSS/JS files identical for every visitor (e.g., a documentation site or static portfolio on GitHub Pages). A dynamic app customizes content from a database or server session per user (e.g., FitPulse Studio Booking SPA, Shop 2 React cart, or Netflix)."
  },
  {
    q: "3. Library vs. Framework (with examples)",
    a: "With a library, your code is in charge and calls helper utilities when needed (e.g., React for UI rendering or Lodash). A framework defines the overall architecture and calls your code inside its lifecycle (e.g., Express.js for server routing/middleware, Angular, or Vue/Next.js)."
  },
  {
    q: "4. Authentication vs. Authorization",
    a: "Authentication verifies identity ('Who are you?') via login credentials and session cookies or tokens. Authorization enforces permissions ('What are you allowed to do?'), such as restricting class deletion or viewing all bookings exclusively to Trainer accounts."
  },
  {
    q: "5. NoSQL vs. SQL Databases (with examples)",
    a: "SQL databases store structured tabular rows with strict schemas and JOIN relations (e.g., PostgreSQL, MySQL). NoSQL databases store flexible JSON-like documents or key-value records scaling horizontally easily (e.g., MongoDB Atlas with Mongoose schemas, Redis)."
  },
  {
    q: "6. Redux — What, Why (or Why Not), and When",
    a: "Redux is a predictable global state container built around a single store, actions, and pure reducers. Choose Redux (+ Thunk/Toolkit) when large shared state spans unrelated routes or needs middleware/time-travel debugging; skip it for simple local forms where React useState or Context suffices."
  }
];

function renderProjects(filter = "all") {
  const grid = document.getElementById("projectsGrid");
  const filtered =
    filter === "all"
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((item) => item.category === filter);

  grid.innerHTML = filtered
    .map(
      (item, idx) => `
      <article class="project-card">
        <img
          src="${item.image}"
          alt="${item.title} screenshot"
          class="project-thumb"
          data-idx="${PORTFOLIO_PROJECTS.indexOf(item)}"
        />
        <div class="project-body">
          <h3>${item.title}</h3>
          <p>${item.description}</p>
          <div class="pill-group">
            ${item.tags.map((t) => `<span class="tech-pill">${t}</span>`).join("")}
          </div>
          <div class="card-links">
            <a
              href="${item.repoUrl}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-primary btn-sm"
            >
              GitHub Repo
            </a>
            <button
              type="button"
              class="btn btn-outline btn-sm preview-btn"
              data-idx="${PORTFOLIO_PROJECTS.indexOf(item)}"
            >
              Preview
            </button>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

function renderQA() {
  const container = document.getElementById("qaAccordion");
  container.innerHTML = ARCHITECTURE_QA.map(
    (item, i) => `
    <div class="qa-item">
      <button type="button" class="qa-trigger" aria-expanded="${i === 0 ? "true" : "false"}">
        <span>${item.q}</span>
        <span>${i === 0 ? "−" : "+"}</span>
      </button>
      <div class="qa-answer" ${i === 0 ? "" : "hidden"}>
        ${item.a}
      </div>
    </div>
  `
  ).join("");
}

function initInteractions() {
  // Theme toggle persisted cleanly
  const themeBtn = document.getElementById("themeToggle");
  const savedTheme = localStorage.getItem("migosea_theme");
  if (savedTheme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
    themeBtn.textContent = "Light Mode";
  }

  themeBtn.addEventListener("click", () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    if (isDark) {
      document.documentElement.removeAttribute("data-theme");
      localStorage.setItem("migosea_theme", "light");
      themeBtn.textContent = "Dark Mode";
    } else {
      document.documentElement.setAttribute("data-theme", "dark");
      localStorage.setItem("migosea_theme", "dark");
      themeBtn.textContent = "Light Mode";
    }
  });

  // Flagship Project 3 gallery tabs
  const spotlightImg = document.getElementById("spotlightImg");
  const spotlightCaption = document.getElementById("spotlightCaption");
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      spotlightImg.src = btn.dataset.img;
      spotlightCaption.textContent = btn.dataset.caption;
    });
  });

  // Project filter buttons
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderProjects(btn.dataset.filter);
    });
  });

  // Lightbox modal
  const modal = document.getElementById("lightboxModal");
  const lbImg = document.getElementById("lightboxImg");
  const lbTitle = document.getElementById("lightboxTitle");
  const lbDesc = document.getElementById("lightboxDesc");

  document.getElementById("projectsGrid").addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-idx]");
    if (!trigger) return;
    const item = PORTFOLIO_PROJECTS[Number(trigger.dataset.idx)];
    lbImg.src = item.image;
    lbImg.alt = item.title;
    lbTitle.textContent = item.title;
    lbDesc.textContent = item.description;
    modal.hidden = false;
  });

  function closeModal() {
    modal.hidden = true;
  }

  document.getElementById("lightboxClose").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });

  // Accordion Q&A
  document.getElementById("qaAccordion").addEventListener("click", (e) => {
    const btn = e.target.closest(".qa-trigger");
    if (!btn) return;
    const item = btn.closest(".qa-item");
    const answer = item.querySelector(".qa-answer");
    const isHidden = answer.hidden;
    answer.hidden = !isHidden;
    btn.setAttribute("aria-expanded", String(isHidden));
    btn.querySelector("span:last-child").textContent = isHidden ? "−" : "+";
  });
}

renderProjects("all");
renderQA();
initInteractions();
