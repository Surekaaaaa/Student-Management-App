const express = require('express');
const router = express.Router();

// In-memory student data
let students = [
    { id: 1, name: "Sureka", dept: "IT", age: 20 },
    { id: 2, name: "Sijitha", dept: "IT", age: 21}
]

// READ - Get all students 
router.get('/', (req,res) => {
    res.json(students); 
});

// CREATE - Multiple student entry
router.post('/', (req,res) => {
    const newStudents = req.body;
    
    if (Array.isArray(newStudents)) {
        students.push(...newStudents);
    } else {
        students.push(...newStudents);
    }

    res.status(201).json({
        message: "Student added successfully",
        students
    });
});

// UPDATE - Multiple fields (name, dept, age)
router.put('/', (req, res) => {
    const updates = req.body; // array of updated students

    updates.forEach(update => {
        students = students.map(student =>
            student.id === update.id
                ? {
                    ...student,
                    name: update.name ?? student.name,
                    dept: update.dept ?? student.dept,
                    age: update.age ?? student.age
                }
                : student
        );
    });

    res.json({
        message: "Students updated successfully",
        students
    });
});

// DELETE - Multiple
router.delete('/',(req,res) => {
    const idsToDelete = req.body; //array of IDs

    students = students.filter(
        student => !idsToDelete.includes(student.id)
    );

    res.json({
        message: "Students deleted successfully",
        students
    });
});

// EXPORT ROUTER (THIS LINE IS CRITICAL)
module.exports = router;
