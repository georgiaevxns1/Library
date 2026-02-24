var myLibrary = [];

function Book(title, author, pages, read) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.id = crypto.randomUUID();
}

Book.prototype.toggleRead = function() {
    if (this.read === true) {
        this.read = false;
        displayBook();
    } else {
        this.read = true;
        displayBook();
    }
};

function addBookToLibrary(title, author, pages, read) {
    const newBook = new Book(title, author, pages, read);
    myLibrary.push(newBook);
}



const mainContainer = document.querySelector(".main-container");
const placeholder = document.querySelector(".placeholder");

function displayBook() {
    mainContainer.textContent = "";
    if (myLibrary.length < 1) {
        mainContainer.appendChild(placeholder);
        };
    
    for (let i = 0; i < myLibrary.length; i++) {
        const card = document.createElement("div");
        card.classList.add("card");
        card.setAttribute("id", myLibrary[i].id);
        mainContainer.appendChild(card);
        card.textContent = 
        myLibrary[i].title 
        + " by " + myLibrary[i].author 
        + " pages: " + myLibrary[i].pages;
        if (myLibrary[i].read === true) {
            card.textContent += " Read";
        } else {
            card.textContent += " Not read";
        }
        
        const clear = document.createElement("button");
        clear.textContent = "Clear";
        clear.addEventListener("click", () => {
            myLibrary = myLibrary.filter(book => book.id !== myLibrary[i].id);
            displayBook();
        }); /* i do not understand this! */
        card.appendChild(clear);

        const readButton = document.createElement("button");
        readButton.textContent = myLibrary[i].read ? "Mark as unread" : "Mark as Read";
        readButton.addEventListener("click", () => {
            myLibrary[i].toggleRead();
        });
        card.appendChild(readButton);

    }
}

const modal = document.querySelector("dialog");
const openModalButton = document.querySelector("#open-form");
const closeModalButton = document.querySelector(".close");
const submitModal = document.querySelector(".submit");
const form = document.querySelector("form");

openModalButton.addEventListener("click", () => {
    modal.showModal();
});

closeModalButton.addEventListener("click", () => {
    modal.close();
});

form.addEventListener("submit", (event) => {
    event.preventDefault();
    modal.close();
    const title = form.title.value;
    const author = form.author.value;
    const pages = form.pages.value;
    const read = form.read.checked;
    addBookToLibrary(title, author, pages, read);
    displayBook();
    form.reset();
});

const darkMode = document.querySelector(".night-mode");
darkMode.addEventListener("click", () => {
    if (document.body.classList.contains("dark-mode") === true) {
        document.body.classList.remove("dark-mode");
    } else {
        document.body.classList.add("dark-mode");
    }
});


/* 
Create Modal variables 
Create Event Listeners for Modal Buttons
Add a clear button for cards
Add a button to change read status
Add Dark Mode button
*/

/* testing */
addBookToLibrary("book1", "John Smith", "400", true);
addBookToLibrary("book1", "John Smith", "400", true);
addBookToLibrary("book1", "John Smith", "400", true);
addBookToLibrary("book1", "John Smith", "400", true);
addBookToLibrary("book1", "John Smith", "400", true);
addBookToLibrary("book1", "John Smith", "400", true);
addBookToLibrary("book1", "John Smith", "400", true);
addBookToLibrary("book1", "John Smith", "400", true);
addBookToLibrary("book1", "John Smith", "400", true);
addBookToLibrary("book1", "John Smith", "400", true);
displayBook();