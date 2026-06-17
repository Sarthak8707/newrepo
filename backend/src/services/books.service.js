import { Book, Issuedbook } from "../db/schema.js"

export const getAllBooksService = async () =>  {

    const data = await Book.find();
    
   // generateBookDescription("Atomic Habits", "JAmes Clear");
   //
    return data;

}

export const addBookService = async ({name, author, ISBN, price, quantity}) => {

    const newBook = new Book({name, author, ISBN, price, quantity });
    await newBook.save();
    
}


export const getAllIssuedBooksService = async () => {

    const data = await Issuedbook.find();
    return data;
}


export const issueNewBookService = async ({studentName, issueDate,ISBN}) => {

    const book = await Book.findOne({ISBN});
    const bookname = book.name;
    const newIssuedBook = new Issuedbook({studentName,bookName: bookname, issueDate, returned: false,ISBN:ISBN});
    await newIssuedBook.save();
}


export const returnBookService = async ({studentName, ISBN, returnDate}) => {

    const issuedBook = await Issuedbook.findOne({studentName: studentName, ISBN: ISBN, returned: false});
    issuedBook.returned = true;
    issuedBook.returnDate = returnDate;
    await issuedBook.save();
}

export const getIssuedBooksOfStudentService = async ({studentName}) => {

    const books = await Issuedbook.find({studentName, returned: false}).select("bookName");
    return books;
}