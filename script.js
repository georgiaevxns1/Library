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
        
        const titleDiv = document.createElement("div");
        titleDiv.classList.add("title");
        card.appendChild(titleDiv);
        titleDiv.textContent = myLibrary[i].title;
        
        const authorDiv = document.createElement("div");
        authorDiv.classList.add("author");
        card.appendChild(authorDiv);
        authorDiv.textContent = "By " + myLibrary[i].author;
        
        const pagesDiv = document.createElement("div");
        pagesDiv.classList.add("pages")
        card.appendChild(pagesDiv);
        pagesDiv.textContent = myLibrary[i].pages + " pages";
        
        const readDiv = document.createElement("div");
        readDiv.classList.add("read");
        card.appendChild(readDiv);
        if (myLibrary[i].read === true) {
            readDiv.textContent = " Read";
        } else {
            readDiv.textContent = " Not read";
        }

        
        const clear = document.createElement("button");
        clear.textContent = "Clear";
        clear.classList.add("clear");
        clear.addEventListener("click", () => {
            myLibrary = myLibrary.filter(book => book.id !== myLibrary[i].id);
            displayBook();
        }); /* i do not understand this! */
        card.appendChild(clear);

        const readButton = document.createElement("button");
        readButton.classList.add("read-button");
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

/* testing */
addBookToLibrary("To Kill A Mockingbird", "Harper Lee", "400", true);
addBookToLibrary("The Great Gatsby", "F. Scott Fitzgerald", "300", true);
displayBook();  



