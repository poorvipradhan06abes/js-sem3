
// Open Library API URL
const API_URL = "https://openlibrary.org/search.json";

// Function to fetch books from Open Library
export async function getBooks(query = "fiction", limit = 8) {
    try {
        const params = new URLSearchParams({
            q: query,
            limit: limit,
            fields: "key,title,author_name,cover_i,first_publish_year"
        });

        const response = await fetch(`${API_URL}?${params}`);

        if (!response.ok) {
            throw new Error("Failed to fetch books");
        }

        const data = await response.json();

        return data.docs || [];

    } catch (error) {
        console.error("API Error:", error);
        return [];
    }
}

// Function to get featured books
export async function getFeaturedBooks() {
    return await getBooks("fiction", 8);
}

// Function to search books
export async function searchBooks(searchText) {
    return await getBooks(searchText, 20);
}
