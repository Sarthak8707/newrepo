import { Student } from "../db/schema.js"

export const getAllStudentService = async () =>  {

    const data = await Student.find();
    return data;

}

export const addStudentService = async ({name, email, about, phoneNumber}) => {

    const newStudent = new Student({name, email, about, phoneNumber});
    await newStudent.save();

}