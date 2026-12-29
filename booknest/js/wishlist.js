
const wishlistGrid = document.getElementById("wishlistGrid");

// Get wishlist from LocalStorage
function getWishlist() {

    return JSON.parse(localStorage.getItem("booknestWishlist")) || [];

}

// Save wishlist
function saveWishlist(wishlist) {

    localStorage.setItem(
        "booknestWishlist",
        JSON.stringify(wishlist)
    );

}

// Display wishlist books
function displayWishlist() {

    const wishlist = getWishlist();

    wishlistGrid.innerHTML = "";

    if (wishlist.length === 0) {

        wishlistGrid.innerHTML = `
            <div class="empty-wishlist">
                <h2>Your wishlist is empty ♡</h2>
                <p>Explore books and add your favourites here.</p>
                <br>
                <a href="explore.html" class="about-btn">
                    Explore Books
                </a>
            </div>
        `;

        return;
    }

    wishlist.forEach(book => {

        const card = document.createElement("div");

        card.className = "book-card";

        const link = `book-details.html?id=${encodeURIComponent(book.key)}`;

        card.innerHTML = `
            <a href="${link}">
                <img src="${book.cover}" alt="Book cover">
                <h3>${book.title}</h3>
                <p>By ${book.author}</p>
            </a>

            <button class="remove-btn">
                Remove from Wishlist
            </button>
        `;

        const removeButton = card.querySelector(".remove-btn");

        removeButton.addEventListener("click", () => {

            const updatedWishlist = getWishlist().filter(
                item => item.key !== book.key
            );

            saveWishlist(updatedWishlist);

            displayWishlist();

        });

        wishlistGrid.appendChild(card);

    });

}

// Display saved books
displayWishlist();
