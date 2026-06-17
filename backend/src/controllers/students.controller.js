import { addStudentService, getAllStudentService } from "../services/students.service.js"


export const getAllStudentsController = async (_, res ) => {

    const result = await getAllStudentService();
    res.status(200).json(result);

}

export const addStudentController = async (req, res) => {

    const {name, email, about, phoneNumber,dob} = req.body;
    console.log("name, email, about, phoneNumber,dob",name, email, about, phoneNumber,dob);

    const result = await addStudentService({name, email, about, phoneNumber,dob});

    res.status(201).json({msg: "New student added"});

}