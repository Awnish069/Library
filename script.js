// Search Modal
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const searchModal = document.getElementById("searchModal");
const closeSearch = document.getElementById("closeSearch");

searchInput.addEventListener("click", () => {
  searchModal.style.display = "flex";
  const inputInside = searchModal.querySelector('input[type="text"]');
  if (inputInside) inputInside.focus();
});
searchBtn.addEventListener("click", () => {
  searchModal.style.display = "flex";
  const inputInside = searchModal.querySelector('input[type="text"]');
  if (inputInside) inputInside.focus();
});
closeSearch.addEventListener("click", () => {
  searchModal.style.display = "none";
});
searchModal.addEventListener("click", (e) => {
  if (e.target === searchModal) searchModal.style.display = "none";
});

// Category "See More"
const seeMore = document.getElementById("seeMore");
const categoryModal = document.getElementById("categoryModal");
const closeCategory = document.getElementById("closeCategory");
seeMore.addEventListener("click", () => {
  categoryModal.style.display = "flex";
});
closeCategory.addEventListener("click", () => {
  categoryModal.style.display = "none";
});
categoryModal.addEventListener("click", (e) => {
  if (e.target === categoryModal) categoryModal.style.display = "none";
});

// Books data
const booksData = [
  {
    title:
      "PostgreSQL: a comprehensive guide to building, programming, and administering PostgreSQL databases",
    author: "Korry Douglas, Susan Douglas",
    desc: "PostgreSQL is the world’s most advanced open-source database. This book provides a comprehensive guide for programmers and administrators.",
    img: "https://covers.openlibrary.org/b/id/10754521-L.jpg",
    call: "005.75/85-22 Kor p",
    publisher: "Indianapolis : Sams, 2003",
    year: "2003",
    pages: "xvii, 790 p. : ill. ; 23cm",
    isbn: "0672325775/12758826",
    avail: true,
  },
  {
    title: "Ajax: creating Web pages with asynchronous JavaScript and XML.",
    author: "Kody, Edward",
    desc: "Learn to create modern, dynamic websites using Ajax techniques, asynchronous JavaScript, and XML technologies.",
    img: "https://covers.openlibrary.org/b/id/8155260-L.jpg",
    call: "004.7385 Kod a",
    publisher: "New York : McGraw-Hill, 2006",
    year: "2006",
    pages: "x, 321 p. : ill. ; 24cm",
    isbn: "0072262276",
    avail: true,
  },
  {
    title: "Web Application Architecture: Principles, Protocols and Practices",
    author: "Leon Shklar, Rich Rosen",
    desc: "A comprehensive introduction to architecture, protocols, and practices for scalable, modern web application development.",
    img: "https://covers.openlibrary.org/b/id/9253845-L.jpg",
    call: "005.75 Shk w",
    publisher: "Wiley, 2009",
    year: "2009",
    pages: "xx, 415 p. : ill. ; 25cm",
    isbn: "047051860X",
    avail: false,
  },
  {
    title: "Information Architecture for the World Wide Web",
    author: "Louis Rosenfeld, Peter Morville",
    desc: "A foundational text for designing large-scale web sites focused on structure, findability, and usability.",
    img: "https://covers.openlibrary.org/b/id/1383301-L.jpg",
    call: "025.04 Ros i",
    publisher: "O'Reilly Media, 2002",
    year: "2002",
    pages: "xiv, 500 p. : ill. ; 24cm",
    isbn: "0596000359",
    avail: true,
  },
  {
    title: "Producing open source software",
    author: "Karl Fogel",
    desc: "This book covers everything you need to know to successfully run a free software project.",
    img: "https://covers.openlibrary.org/b/id/307230-L.jpg",
    call: "005.8 Fog p",
    publisher: "O’Reilly, 2005",
    year: "2005",
    pages: "xv, 370 p. : ill. ; 24cm",
    isbn: "0596007590",
    avail: true,
  },
  {
    title: "Library and Information Center Management",
    author: "Robert D. Stueart",
    desc: "Essential reading for managing and leading library and information centers of all types.",
    img: "https://covers.openlibrary.org/b/id/5010447-L.jpg",
    call: "025 Stue l",
    publisher: "Libraries Unlimited, 2007",
    year: "2007",
    pages: "xii, 630 p. ; 24cm",
    isbn: "1591585329",
    avail: false,
  },
];

// Render books with Buy links
function renderBooks(gridId, booksArr) {
  const grid = document.getElementById(gridId);
  grid.innerHTML = "";
  booksArr.forEach((book) => {
    const buyUrl =
      "https://www.google.com/search?q=buy+" +
      encodeURIComponent(book.title) +
      "+book";
    const card = document.createElement("div");
    card.className = "book-card";
    card.innerHTML = `
      <img src="${book.img}" alt="Book cover" loading="lazy" />
      <div class="book-card-title" title="${book.title}">${
      book.title.length > 48 ? book.title.slice(0, 47) + "…" : book.title
    }</div>
      <div class="book-card-meta">${book.author}</div>
      <div class="book-card-desc">${
        book.desc.length > 55 ? book.desc.slice(0, 54) + "…" : book.desc
      }</div>
      <div class="book-card-avail${!book.avail ? " unavail" : ""}">${
      book.avail ? "Available" : "Not available"
    }</div>
      <a class="book-buy-btn" href="${buyUrl}" target="_blank" rel="noopener noreferrer" aria-label="Buy ${
      book.title
    }">Buy</a>
    `;
    card.addEventListener("click", (e) => {
      if (!e.target.classList.contains("book-buy-btn")) showBookModal(book);
    });
    grid.appendChild(card);
  });
}

renderBooks("popularBooksGrid", booksData.slice(0, 4));
renderBooks("newBooksGrid", booksData.slice(2, 6));

// Book modal logic
const bookModal = document.getElementById("bookModal");
const closeBookModal = document.getElementById("closeBookModal");

function showBookModal(book) {
  document.getElementById("modalBookImg").src = book.img;
  document.getElementById("modalBookImg").alt = `Cover of ${book.title}`;
  document.getElementById("modalBookTitle").innerText = book.title;
  document.getElementById("modalBookAuthor").innerText = "By " + book.author;
  document.getElementById("modalBookDesc").innerText = book.desc;
  document.getElementById("modalBookCall").innerText = book.call;
  document.getElementById("modalBookPublisher").innerText = book.publisher;
  document.getElementById("modalBookYear").innerText = book.year;
  document.getElementById("modalBookPages").innerText = book.pages;
  document.getElementById("modalBookISBN").innerText = book.isbn;
  const availElem = document.getElementById("modalBookAvail");
  availElem.innerText = book.avail ? "Available" : "Not available";
  availElem.style.color = book.avail ? "#14b8a6" : "#ef4444";
  bookModal.style.display = "flex";
}

closeBookModal.addEventListener(
  "click",
  () => (bookModal.style.display = "none")
);
bookModal.addEventListener("click", (e) => {
  if (e.target === bookModal) bookModal.style.display = "none";
});

// Navigation modals logic
document.querySelectorAll(".menu-link").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const modalId = link.getAttribute("data-modal");
    document
      .querySelectorAll(".modal-bg")
      .forEach((m) => (m.style.display = "none"));
    document.getElementById(modalId).style.display = "flex";
  });
});

document.querySelectorAll(".modal-bg").forEach((bg) => {
  bg.addEventListener("click", (e) => {
    if (e.target === bg) bg.style.display = "none";
  });
  const closeBtn = bg.querySelector(".close-btn");
  if (closeBtn)
    closeBtn.addEventListener("click", () => (bg.style.display = "none"));
});
