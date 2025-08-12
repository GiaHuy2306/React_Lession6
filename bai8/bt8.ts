class Book {
    id: string;
    title: string;
    author: string;
    stock: number;
    status: string;

    constructor(id: string, title: string, author: string, stock: number, status: string) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.stock = stock;
        this.status = status;
    }
}

class Member {
    id: string;
    name: string;
    contact: string;
    lendedBooks: LendedBook[];
    status: string;

    constructor(id: string, name: string, contact: string, lendedBooks: LendedBook[], status: string) {
        this.id = id;
        this.name = name;
        this.contact = contact;
        this.lendedBooks = lendedBooks;
        this.status = status;
    }
}

class LendedBook {
    memberId: string;
    bookId: string;
    dueDate: Date;

    constructor(memberId: string, bookId: string, dueDate: Date) {
        this.memberId = memberId;
        this.bookId = bookId;
        this.dueDate = dueDate;
    }
}

class Library {
    books: Book[] = [];
    members: Member[] = [];

    addBook(book: Book): void {
        this.books.push(book);
    }

    showBooks(): void {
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