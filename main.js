const input = document.getElementById("myInput");
const bookList = document.getElementById("book-list");
const books = document.getElementsByClassName("book-active");
const deleteBtn = document.getElementById("del-list-btn");

class Book {
    constructor(title, author, publisher) {
        this.title = title;
        this.author = author;
        this.publisher = publisher;
    }
}
class UI {
    static displayBooks() {
        const books = Store.getBooks();

        books.forEach((book) => UI.addBookToList(book));
    }
    static addBookToList(book) {
        const row = document.createElement("tr");
        row.classList.add("book-active");
        row.innerHTML = `
            <td>${book.title}</td>
            <td>${book.author}</td>
            <td>${book.publisher}</td>
            <td><a href="#" class="btn btn-danger btn sm delete">X</a></td>`;
        bookList.appendChild(row);
    }
    static deleteBook(el) {
        if (el.classList.contains("delete")) {
            el.parentElement.parentElement.remove();
        }
    }
    static clearFields() {
        document.querySelector("#title").value="";
        document.querySelector("#author").value="";
        document.querySelector("#publisher").value="";
    }
}
class Store {
    static getBooks() {
        let books;
        const getBooks = localStorage.getItem("books");

        !getBooks
        ? (books = [])
        : (books = JSON.parse(getBooks));

        !books.length && (deleteBtn.disabled = true);
        return books;
    }
    static addBook(book) {
        const books = Store.getBooks();

        books.push(book);
        deleteBtn.disabled = false;
        localStorage.setItem("books", JSON.stringify(books));
    }
    static removeBook(title) {
        const books = Store.getBooks();

        books.forEach((book, index) => {
            book.title === title && books.splice(index, 1);
        });
    }
}