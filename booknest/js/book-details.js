
const detailsContainer = document.getElementById("bookDetails");

// Get book ID from URL
const params = new URLSearchParams(window.location.search);
const bookKey = params.get("id");

// Load book details
async function loadBookDetails() {

    if (!bookKey) {
        detailsContainer.innerHTML =
            "<p>Book information not found.</p>";
        return;
    }

    try {

        const response = await fetch(
            `https://openlibrary.org${bookKey}.json`
        );

        if (!response.ok) {
            throw new Error("Unable to load book details");
        }

        const book = await response.json();

        // Book cover
        const cover = book.covers && book.covers.length > 0
            ? `https://covers.openlibrary.org/b/id/${book.covers[0]}-L.jpg`
            : "https://placehold.co/300x400?text=No+Cover";

        // Book information
        const title = book.title || "Untitled Book";

        const description = typeof book.description === "string"
            ? book.description
            : book.description?.value || "Description not available.";

        const subjects = book.subjects
            ? book.subjects.slice(0, 5).join(", ")
            : "Not available";

        const publicationDate =
            book.first_publish_date || "Not available";

        const pages =
            book.number_of_pages || "Not available";

        // Display book details
        detailsContainer.innerHTML = `

            <div class="details-card">

                <img
                    src="${cover}"
                    alt="Cover of ${title}"
                    class="details-cover"
                >

                <div class="details-info">

                    <p class="subtitle">BOOKNEST COLLECTION</p>

                    <h1>${title}</h1>

                    <p>
                        <strong>First published:</strong>
                        ${publicationDate}
                    </p>

                    <p>
                        <strong>Number of pages:</strong>
                        ${pages}
                    </p>

                    <p>
                        <strong>Subjects:</strong>
                        ${subjects}
                    </p>

                    <p>
                        <strong>Description:</strong>
                        ${description}
                    </p>

                    <button
                        id="addWishlistBtn"
                        class="about-btn"
                        type="button"
                    >
                        ♡ Add to Wishlist
                    </button>

                    <br><br>

                    <a
                        href="https://openlibrary.org${bookKey}"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="about-btn"
                    >
                        View on Open Library →
                    </a>

                </div>

            </div>

        `;

        // Add to Wishlist functionality
        const addWishlistBtn =
            document.getElementById("addWishlistBtn");

        addWishlistBtn.addEventListener("click", () => {

            // Get existing wishlist
            const wishlist = JSON.parse(
                localStorage.getItem("booknestWishlist")
            ) || [];

            // Check duplicate
            const alreadyAdded = wishlist.some(
                item => item.key === bookKey
            );

            if (alreadyAdded) {

                alert("This book is already in your wishlist!");

                return;
            }

            // Create wishlist book
            const wishlistBook = {

                key: bookKey,

                title: title,

                cover: cover,

                author: "Unknown Author"

            };

            // Add book
            wishlist.push(wishlistBook);

            // Save to LocalStorage
            localStorage.setItem(
                "booknestWishlist",
                JSON.stringify(wishlist)
            );

            alert("Book added to your wishlist! ♡");

        });

    } catch (error) {

        console.error("Error:", error);

        detailsContainer.innerHTML = `
            <p>
                Unable to load book details.
                Please check your internet connection and try again.
            </p>
        `;

    }

}

// Start loading
loadBookDetails();
