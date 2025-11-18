import Student from "../models/Student.js";
export function getStudents(req,res){
    Student.find().then((students)=>{
        res.json(students);

    })
}
export function createStudent(req,res){
        const student = new Student(req.body);
        student.save().then(()=> {
            res.json({
                message: "Student created successfully!"
            })
        
        }
    )
}

export function deleteStudent(req,res){
        res.json({
            message: "Goodbye"+req.body.name
        })
}

export function updateStudent(req,res){
    res.json({
        message: "See you again"+ req.body.name
    })

}
