import { addBookService, getAllBooksService, getAllIssuedBooksService, getIssuedBooksOfStudentService, issueNewBookService, returnBookService } from "../services/books.service.js"


export const getAllBooksController = async (_, res ) => {

    const result = await getAllBooksService();
    res.status(200).json(result);

}

export const addBookController = async (req, res) => {

    const {name, author, ISBN, price, quantity} = req.body;

    const result = await addBookService({name, author, ISBN, price, quantity});

    res.status(201).json({msg: "New book added"});

}


export const getAllIssuedBooksController = async (_, res) => {

    const result = await getAllIssuedBooksService();

    res.status(200).json(result);
}


export const issueNewBookController = async (req, res) => {

    const {studentName, issuedDate,ISBN} = req.body;
    console.log(req.body);
    const result = await issueNewBookService({studentName, issueDate: issuedDate,ISBN});
    res.status(201).json({msg: "issued"});


}

export const returnBookController = async (req, res) => {
    const {studentName, ISBN, returnDate} = req.body;
    const result = await returnBookService({studentName, ISBN, returnDate});
    res.status(200).json({msg: "returned"});

}

export const getIssuedBooksofStudentController = async (req, res) => {

    try{
        const {studentName} = req.params;
    const result = await getIssuedBooksOfStudentService({studentName});
    res.status(200).json(result);
    }
    catch(err){
        console.error(err);
        res.status(500).json({
      message: "Failed to fetch issued books",
    });

    }
}