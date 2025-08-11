class Book {
    id: number;
    title: string;
    author: string;
    stock: number;
    status: string;

    constructor(id: number, title: string, author: string, stock: number, status: string) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.stock = stock;
        this.status = status;
    }
}

class Member {
    id: number;
    name: string;
    contact: string;
    lendedBooks: LendedBook[];
    status: string;

    constructor(id: number, name: string, contact: string, lendedBooks: LendedBook[], status: string) {
        this.id = id;
        this.name = name;
        this.contact = contact;
        this.lendedBooks = lendedBooks;
        this.status = status;
    }
}

class LendedBook {
    memberId: number;
    bookId: number;
    dueDate: string;

    constructor(memberId: number, bookId: number, dueDate: string) {
        this.memberId = memberId;
        this.bookId = bookId;
        this.dueDate = dueDate;
    }
}

class Library {
    books: Book[];
    members: Member[];

    constructor() {
        this.books = [];
        this.members = [];
    }

    addBook(book: Book): void {
        this.books.push(book);
    }

    showBooks(): void {
        console.log("Danh sách sách trong thư viện:");
        this.books.forEach((book) => {
            console.log(
                `ID: ${book.id} , Tiêu đề: ${book.title} | Tác giả: ${book.author} | Số lượng: ${book.stock} | Trạng thái: ${book.status}`
            );
        });
    }
}

const library = new Library();
const book1 = new Book(1, "Dế Mèn Phiêu Lưu Ký", "Tô Hoài", 5, "available");
const book2 = new Book(2, "Harry Potter", "J.K. Rowling", 3, "available");
library.addBook(book1);
library.addBook(book2);
library.showBooks();
