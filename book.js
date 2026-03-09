const myLibrary = []; //1

function Book(title, author, pages, read) { //2 constructor function 
  this.id = crypto.randomUUID();//create a unique id to remove books
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
}

Book.prototype.toggleRead = function () { 3//prototype method
  this.read = !this.read;
};

function addBookToLibrary(title, author, pages, read) { 4//Add book function
  const newBook = new Book(title, author, pages, read);
  myLibrary.push(newBook);
  displayBooks();
}

function displayBooks() {  //5Display books
  const libraryDiv = document.getElementById("library");
  libraryDiv.innerHTML = "";

  myLibrary.forEach((book) => { // loop through each book
    const card = document.createElement("div");//create card
    card.classList.add("card");

    card.innerHTML = ` 
      <h3>${book.title}</h3>
      <p>${book.author}</p>
      <p>${book.pages} pages</p>
      <p>Status: ${book.read ? "Read" : "Not Read"}</p>
      <button class="toggle">Toggle Read</button>
      <button class="remove">Remove</button>
    `;  // 6insert content

    card.querySelector(".toggle").addEventListener("click", () => { //6.toggle button logic
      book.toggleRead();
      displayBooks();
    });

    card.querySelector(".remove").addEventListener("click", () => {
      removeBook(book.id);
    });

    libraryDiv.appendChild(card);
  });
}

function removeBook(id) {//7.Remove boooks
  const index = myLibrary.findIndex((book) => book.id === id);
  myLibrary.splice(index, 1);
  displayBooks();
}

const newBookBtn = document.getElementById("newBookBtn");
const bookForm = document.getElementById("bookForm");

newBookBtn.addEventListener("click", () => {  //8. show /hide form
  bookForm.classList.toggle("hidden");
});

bookForm.addEventListener("submit", (e) => { //9. form submit
  e.preventDefault();  

  const title = document.getElementById("title").value;
  const author = document.getElementById("author").value;
  const pages = document.getElementById("pages").value;
  const read = document.getElementById("read").checked;

  addBookToLibrary(title, author, pages, read);

  bookForm.reset();
  bookForm.classList.add("hidden");
});