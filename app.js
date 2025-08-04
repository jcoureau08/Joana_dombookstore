const form = document.querySelector("#create-book");
const container = document.querySelector("#books-container");
const apiUrl = "https://bookstore-api-six.vercel.app/api/books";
const headers = {
  "Content-Type": "application/json",
};

// Fetch and display books
async function fetchBooks() {
  try {
    const res = await fetch(apiUrl);
    const books = await res.json();

    books.forEach(book => {
      displayBook(book);
    });
  } catch (err) {
    console.error("Error loading books:", err);
  }
}


async function createBook(event) {
  event.preventDefault();

  const title = event.target.title.value.trim();
  const author = event.target.author.value.trim();

  if (!title || !author) return;

  const payload = {
    title,
    author
  };

  try {
    const res = await fetch(apiUrl, {
      method: "POST",
      headers,
      body: JSON.stringify(payload),
    });

    const newBook = await res.json();
    displayBook(newBook);
    event.target.reset();
  } catch (err) {
    console.error("Error creating book:", err);
  }
}


async function deleteBook(id) {
  try {
    await fetch(`${apiUrl}/${id}`, {
      method: "DELETE",
      headers,
    });
    console.log(`Book ${id} deleted`);
  } catch (err) {
    console.error("Delete failed:", err);
  }
}


function displayBook(book) {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${book.title}</td>
      <td>${book.author}</td>
      <td>${book.publisher || "N/A"}</td>
      <td><button data-id="${book._id || book.id}" class="delete-book">Remove</button></td>
    `;
    container.prepend(row);
  }
  

  document.addEventListener("click", async (e) => {
    if (e.target.classList.contains("delete-book")) {
      const id = e.target.dataset.id;
      try {
        const response = await fetch(`https://bookstore-api-six.vercel.app/api/books/${id}`, {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
          },
        });
  
        if (!response.ok) {
          throw new Error(`Delete failed with status ${response.status}`);
        }
  
        // Remove the row from the DOM after successful delete
        e.target.closest("tr").remove();
  
        console.log(`Book ${id} deleted`);
      } catch (error) {
        console.error("Error deleting book:", error);
        alert("Failed to delete the book. Please try again.");
      }
    }
  });
  


form.addEventListener("submit", createBook);
fetchBooks();



form.addEventListener("submit", createBook);
fetchBooks();

