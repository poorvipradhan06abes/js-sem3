
import { getFeaturedBooks, searchBooks } from "./api.js";

// Get HTML elements
const bookGrid = document.getElementById("bookGrid");
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");

// Display books
function displayBooks(books) {

    bookGrid.innerHTML = "";

    if (!books || books.length === 0) {
        bookGrid.innerHTML = "<p>No books found. Please try again.</p>";
        return;
    }

    books.forEach(book => {

        const bookCard = document.createElement("div");
        bookCard.classList.add("book-card");

        // Book cover
        const cover = book.cover_i
            ? `https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg`
            : "https://placehold.co/300x400?text=No+Cover";

        // Book information
        const title = book.title || "Untitled Book";

        const author = book.author_name
            ? book.author_name.slice(0, 2).join(", ")
            : "Unknown Author";

        const year = book.first_publish_year || "Not available";

        // Book card with details page link
        bookCard.innerHTML = `
            <a href="book-details.html?id=${encodeURIComponent(book.key)}">

                <img src="${cover}" alt="Cover of ${title}">

                <h3>${title}</h3>

                <p>By ${author}</p>

                <p>Published: ${year}</p>

                <p style="color:#b1813e; margin-top:10px;">
                    View Details →
                </p>

            </a>
        `;

        bookGrid.appendChild(bookCard);

    });
}

// Load featured books
async function loadFeaturedBooks() {

    bookGrid.innerHTML = "<p>Loading books...</p>";

    const books = await getFeaturedBooks();

    displayBooks(books);
}

// Search functionality
if (searchForm && searchInput) {

    searchForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        const query = searchInput.value.trim();

        if (!query) {
            alert("Please enter a book name or category.");
            return;
        }

        bookGrid.innerHTML = "<p>Searching books...</p>";

        const books = await searchBooks(query);

        displayBooks(books);

        document.getElementById("featured").scrollIntoView({
            behavior: "smooth"
        });

    });

}

// Category functionality
const categoryButtons = document.querySelectorAll(".category-card");

categoryButtons.forEach(button => {

    button.addEventListener("click", async () => {

        const category = button.dataset.query;

        bookGrid.innerHTML = "<p>Loading books...</p>";

        const books = await searchBooks(category);

        displayBooks(books);

        document.getElementById("featured").scrollIntoView({
            behavior: "smooth"
        });

    });

});

// Start homepage
loadFeaturedBooks();
