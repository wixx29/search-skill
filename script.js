
const resources = [
  {
    title: "C Programming for Beginners",
    description: "Learn C programming from scratch.",
    category: "Programming",
    url: "https://www.youtube.com/results?search_query=c+programming+beginners"
  },
  {
    title: "Class 12 Physics Revision",
    description: "Physics chapter-wise revision lessons.",
    category: "12th Science",
    url: "https://www.youtube.com/results?search_query=class+12+physics"
  },
  {
    title: "Engineering Mathematics Notes",
    description: "Find Engineering Mathematics notes.",
    category: "Engineering",
    url: "https://www.google.com/search?q=engineering+maths+notes+pdf"
  },
  {
    title: "Java Programming",
    description: "Learn Java fundamentals and OOP.",
    category: "Programming",
    url: "https://www.youtube.com/results?search_query=java+programming"
  },
  {
    title: "DBMS Complete Course",
    description: "Learn SQL and database concepts.",
    category: "Computer Science",
    url: "https://www.youtube.com/results?search_query=dbms+course"
  },
  {
    title: "Class 12 Chemistry Notes",
    description: "Find Chemistry notes and study material.",
    category: "12th Science",
    url: "https://www.google.com/search?q=class+12+chemistry+notes"
  }
];

const list = document.getElementById("resourceList");
const search = document.getElementById("searchInput");
const empty = document.getElementById("emptyMessage");

let activeCategory = "All";

function displayResources() {
  const keyword = search.value.toLowerCase().trim();

  const filtered = resources.filter(item => {
    const matchesCategory =
      activeCategory === "All" ||
      item.category === activeCategory;

    const matchesSearch =
      (item.title + item.description + item.category)
        .toLowerCase().includes(keyword);

    return matchesCategory && matchesSearch;
  });

  list.innerHTML = "";

  filtered.forEach(item => {
    const card = document.createElement("div");
    card.className = "resource";

    const info = document.createElement("div");
    const title = document.createElement("h3");
    const description = document.createElement("p");

    title.textContent = item.title;
    description.textContent = item.description;

    info.append(title, description);

    const link = document.createElement("a");
    link.href = item.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Explore →";

    card.append(info, link);
    list.appendChild(card);
  });

  empty.hidden = filtered.length !== 0;
}

document.getElementById("searchForm")
  .addEventListener("submit", function(event) {
    event.preventDefault();
    activeCategory = "All";
    updateButtons();
    displayResources();
  });

search.addEventListener("input", displayResources);

document.querySelectorAll("[data-category]")
  .forEach(button => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category;
      search.value = "";
      updateButtons();
      displayResources();
      document.getElementById("resources")
        .scrollIntoView({behavior: "smooth"});
    });
  });

document.querySelectorAll("[data-filter]")
  .forEach(button => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.filter;
      updateButtons();
      displayResources();
    });
  });

function updateButtons() {
  document.querySelectorAll("[data-filter]")
    .forEach(button => {
      button.classList.toggle(
        "active",
        button.dataset.filter === activeCategory
      );
    });
}

displayResources();
