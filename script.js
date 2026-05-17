
let myLibrary = []; // array to store book objects

// constructor function to create book objects
function Book(title, author, pages, read) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    }

function addBookToLibrary(title, author, pages, read) {
    const newBook = new Book(title, author, pages, read);
    myLibrary.push(newBook);
}

addBookToLibrary("atomic habits", "james clear", 320, false);
addBookToLibrary("the hobbit", "j.r.r. tolkien", 310, true);
addBookToLibrary("the alchemist", "paulo coelho", 200, false);

console.log(myLibrary);

function displayBooks() {
    const bookContainer = document.getElementById("bookContainer");
    bookContainer.innerHTML = ""; // clear previous content

    myLibrary.forEach(book => {
        // create a new div(like a display container) for each book and set its text content
        const bookDiv = document.createElement("div");
        //bookDiv.textContent = `${book.title} by ${book.author}, ${book.nopages} pages, ${book.read ? "read" : "not read yet"}`;

        bookDiv.innerHTML = `<h3>${book.title}</h3>
                            <p>Author: ${book.author}</p>
                            <p>Pages: ${book.pages}</p>
                            <p>Status: ${book.read ? "Read" : "Not read yet"}</p>
                            <button class="toggle-read-btn" data-id="${book.id}">${book.read ? "Mark as Unread" : "Mark as Read"}</button>
                            <button class="delete-btn" data-id="${book.id}">Delete</button>
                            `;

        bookContainer.appendChild(bookDiv);
    });
    attachToggleHandlers(); // attach event listeners to the toggle read status buttons after rendering the books
    attachRemoveHandlers(); // attach event listeners to the delete buttons after rendering the books

}
displayBooks();

function removeBook(id) {
    myLibrary = myLibrary.filter(book => book.id !== id); // remove the book with the matching id from the library
}

function attachRemoveHandlers() {
    const deleteButtons = document.querySelectorAll(".delete-btn");

    deleteButtons.forEach(button => {
        button.addEventListener("click", () => {
            const bookId = button.getAttribute("data-id");
            removeBook(bookId);

            displayBooks(); // update the displayed list of books after removal
        });
    });
}

Book.prototype.toggleRead = function () {
    this.read = !this.read;
};

 function toggleReadStatus(id) {
    const book = myLibrary.find(book => book.id === id); // find the book with the matching id in the library
    if (book) {
        // book.read = !book.read; // toggle the read status of the book
        book.toggleRead(); // use the toggleRead method defined on the Book prototype to toggle the read status
    }
}

function attachToggleHandlers() {
    const toggleButtons = document.querySelectorAll(".toggle-read-btn");

    toggleButtons.forEach(button => {
        button.addEventListener("click", () => {
            const bookId = button.getAttribute("data-id");
            toggleReadStatus(bookId);
            displayBooks(); // update the displayed list of books after toggling read status
        });
    });
}

const bookbtn = document.getElementById("bookbtn");
const bookForm = document.getElementById("bookForm");
const bookDialog = document.getElementById("bookDialog");
const closeDialog = document.getElementById("closeDialog");

bookbtn.addEventListener("click", () => {
    bookDialog.showModal(); // show the dialog when the button is clicked   
    // toggle the display property of the form between "none" and "block"
    // bookForm.style.display = 
    // if the form is currently hidden, show it; if it's currently shown, hide it
        // bookForm.style.display === "none" ? "block" : "none";
});

closeDialog.addEventListener("click", () => {
    bookDialog.close(); // close the dialog when the close button is clicked    
});

bookForm.addEventListener("submit", (e) => {
    e.preventDefault(); // prevent the default form submission behavior

    // get the values from the form inputs
    const title = document.getElementById("title").value;
    const author = document.getElementById("author").value;
    const pages = document.getElementById("pages").value;
    const read = document.getElementById("read").checked;

addBookToLibrary(title, author, pages, read); // add the new book to the library
displayBooks(); // update the displayed list of books

// reset the form inputs
bookForm.reset();
// bookForm.style.display = "none"; // hide the form after submission
bookDialog.close(); // close the dialog after submission
});

//select your container with id of container
// let container = document.querySelector("#container");

// // create a new div element
// let content = document.createElement("p");
// //creatd a class called content for div then added some text
// content.textContent = "Hey i am red";
// content.style.color = "red";

// //appended/added the content div to the container
// container.appendChild(content);

// let blueh3 = document.createElement("h3");
// //creatd a class called content for div then added some text
// blueh3.textContent = "Hey i am blue h3";
// blueh3.style.color = "blue";

// //appended/added the content div to the container
// container.appendChild(blueh3);

// let blackdiv = document.createElement("div");
// blackdiv.style.backgroundColor = "pink";
// blackdiv.style.border = "1px solid black";
// blackdiv.style.width = "200px";
// blackdiv.style.height = "200px";
// container.appendChild(blackdiv);

// console.log("Hello World");

