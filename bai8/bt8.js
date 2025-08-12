"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Book {
    id;
    title;
    author;
    stock;
    status;
    constructor(id, title, author, stock, status) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.stock = stock;
        this.status = status;
    }
}
class Member {
    id;
    name;
    contact;
    lendedBooks;
    status;
    constructor(id, name, contact, lendedBooks, status) {
        this.id = id;
        this.name = name;
        this.contact = contact;
        this.lendedBooks = lendedBooks;
        this.status = status;
    }
}
class LendedBook {
    memberId;
    bookId;
    dueDate;
    constructor(memberId, bookId, dueDate) {
        this.memberId = memberId;
        this.bookId = bookId;
        this.dueDate = dueDate;
    }
}
class Library {
    books = [];
    members = [];
    addBook(book) {
        this.books.push(book);
    }
    showBooks() {
        this.books.forEach(b => {
            console.log(`${b.id} - ${b.title} - ${b.author} - ${b.stock} - ${b.status}`);
        });
    }
}
const library = new Library();
const book1 = new Book("B01", "Lập trình Java", "Nguyễn Văn A", 5, "Có sẵn");
const book2 = new Book("B02", "TypeScript Cơ Bản", "Trần Thị B", 3, "Có sẵn");
library.addBook(book1);
library.addBook(book2);
library.showBooks();
//# sourceMappingURL=bt8.js.map