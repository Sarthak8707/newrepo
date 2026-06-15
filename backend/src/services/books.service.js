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


export const issueNewBookService = async ({studentName, bookName, issueDate}) => {

    const newIssuedBook = new Issuedbook({studentName, bookName, issueDate, returned: false});
    await newIssuedBook.save();
}


export const returnBookService = async ({studentName, bookName, returnDate}) => {

    const issuedBook = await Issuedbook.findOne({studentName: studentName, bookName: bookName, returned: false});
    console.log(issuedBook);
    issuedBook.returned = true;
    issuedBook.returnDate = returnDate;

    await issuedBook.save();
}