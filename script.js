const myLibrary = [];

function Book(title, author, year, pages, read) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.id = crypto.randomUUID();
}

function addBookToLibrary(title, author, pages, read) {
    const newBook = new Book(title, author, pages, read);
    myLibrary.push(newBook);
}

addBookToLibrary("book1", "John Smith", "1983", "400", "true");
addBookToLibrary("book2", "Jane Smith", "1883", "100", "true");
console.log(myLibrary);
const mainContatiner = document.querySelector(".main-container");

function displayBook() {
    for (let i = 0; i < myLibrary.length; i++) {
        const card = document.createElement("div");
        card.classList.add("card");
        mainContatiner.appendChild(card);
        card.textContent = myLibrary[i].title + " by" + myLibrary[i].author + "pages: " + myLibrary[i].pages;
    }
}
displayBook();

/* Create array to store books
Create book object constructor
Create function to add new book to array
Create basic display book function to test functionality */