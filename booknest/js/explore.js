
import { getBooks, searchBooks } from "./api.js";

const exploreBookGrid = document.getElementById("exploreBookGrid");
const searchForm = document.getElementById("exploreSearchForm");
const searchInput = document.getElementById("exploreSearchInput");
const resultMessage = document.getElementById("resultMessage");

// Display books
function displayExploreBooks(books) {

    exploreBookGrid.innerHTML = "";

    if (books.length === 0) {
        exploreBookGrid.innerHTML =
            "<p>No books found. Try another search.</p>";
        return;
    }

    books.forEach(book => {

        const card = document.createElement("div");
        card.className = "book-card";

        const cover = book.cover_i
            ? `https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg`
            : "https://placehold.co/300x400?text=No+Cover";

        const title = book.title || "Untitled Book";

        const author = book.author_name
            ? book.author_name.slice(0, 2).join(", ")
            : "Unknown Author";

        const year = book.first_publish_year || "Not available";

        card.innerHTML = `
            <img src="${cover}" alt="Book cover">
            <h3>${title}</h3>
            <p>By ${author}</p>
            <p>Published: ${year}</p>
        `;

        exploreBookGrid.appendChild(card);

    });
}

// Load initial books
async function loadExploreBooks() {

    exploreBookGrid.innerHTML = "<p>Loading books...</p>";

    const books = await getBooks("popular books", 20);

    displayExploreBooks(books);
}

// Search books
searchForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const query = searchInput.value.trim();

    if (!query) {
        alert("Please enter a book name or author.");
        return;
    }

    resultMessage.textContent = `Search results for "${query}"`;

    exploreBookGrid.innerHTML = "<p>Searching books...</p>";

    const books = await searchBooks(query);

    displayExploreBooks(books);

});

// Load books when page opens
loadExploreBooks();
