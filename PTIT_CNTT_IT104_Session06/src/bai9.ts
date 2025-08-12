class Books2 {
  id: number;
  title: string;
  author: string;
  stock: number;
  status: boolean;
  constructor(
    id: number,
    title: string,
    author: string,
    stock: number,
    status: boolean
  ) {
    this.id = id;
    this.title = title;
    this.author = author;
    this.stock = stock;
    this.status = status;
  }
}
class Member2 {
  id: number;
  name: string;
  contact: string;
  lendedBooks: LendedBook2[];
  status: boolean;
  constructor(
    id: number,
    name: string,
    contact: string,
    lendedBooks: LendedBook2[],
    status: boolean
  ) {
    this.id = id;
    this.name = name;
    this.contact = contact;
    this.lendedBooks = lendedBooks;
    this.status = status;
  }
}
class LendedBook2 {
  memberId: number;
  bookId: number;
  dueDate: string;
  constructor(memberId: number, bookId: number, dueDate: string) {
    this.memberId = memberId;
    this.bookId = bookId;
    this.dueDate = dueDate;
  }
}

class Library2 {
  private books: Books2[] = [];
  private members: Member2[] = [];
  addBook(book: Books2) {
    this.books.push(book);
  }
  showBooks() {
    this.books.forEach((book) => {
      console.log(
        `Id: ${book.id}, Title: ${book.title}, Author: ${book.author}, Stock: ${
          book.stock
        }, Status: ${book.status == false ? "unavailable" : "available"}`
      );
    });
  }
  registerMember(newMember: Member2) {
    this.members.push(newMember);
  }
  blockMember(id: number) {
    this.members.forEach((member) => {
      if (member.id === id) {
        member.status = false;
      }
    });
  }
  showMember() {
    this.members.forEach((member, index) => {
      console.log(
        `Id: ${member.id}, Name: ${member.name}, Contact: ${
          member.contact
        }, LendedBooks: Id: ${member.lendedBooks[index].bookId}, MemberId: ${
          member.lendedBooks[index].memberId
        }, Duedate: ${member.lendedBooks[index].dueDate}, Status: ${
          member.status == false ? "blocked" : "active"
        }`
      );
    });
  }
}
const library2 = new Library2();
library2.addBook(new Books2(0, "Dac Nhan Tam", "Dale Carnegie", 5, true));
library2.showBooks();
const lendedBook = new LendedBook2(0, 0, "20/08/2025");
const newMember = new Member2(
  0,
  "Nguyen Van A",
  "0123456789",
  [lendedBook],
  true
);
library2.registerMember(newMember);
console.log("member before block:");
library2.showMember();
library2.blockMember(0);
console.log("member after blocked: ");
library2.showMember();
