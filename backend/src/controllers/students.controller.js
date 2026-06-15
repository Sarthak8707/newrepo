import { addStudentService, getAllStudentService } from "../services/students.service.js"


export const getAllStudentsController = async (_, res ) => {

    const result = await getAllStudentService();
    res.status(200).json(result);

}

export const addStudentController = async (req, res) => {

    const {name, email, about, phoneNumber} = req.body;

    const result = await addStudentService({name, email, about, phoneNumber});

    res.status(201).json({msg: "New student added"});

}