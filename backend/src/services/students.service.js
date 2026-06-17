import { Student } from "../db/schema.js"

export const getAllStudentService = async () =>  {

    const data = await Student.find();
    console.log(data);
    return data;

}

export const addStudentService = async ({name, email, about, phoneNumber,dob}) => {
    const date = new Date();
    console.log(date);
    const newStudent = new Student({name, email, about, phoneNumber,dob,createdOn : date});
    await newStudent.save();

}