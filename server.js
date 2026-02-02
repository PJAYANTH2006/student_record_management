const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();


app.use(express.json());

const DATA_FILE = path.join(__dirname, 'students.json');

const readData = () => {
    try {
        const data = fs.readFileSync(DATA_FILE, 'utf8');
        return JSON.parse(data);
    } catch (err) {
        return [];
    }
};

const writeData = (data) => {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
};

app.get('/students', (req, res) => {
    const students = readData();
    res.status(200).json(students);
});

app.get('/students/:id', (req, res) => {
    const students = readData();
    const studentId = req.params.id;
    const student = students.find(s => s.id === studentId);

    if (student) {
        res.status(200).json(student);
    } else {
        res.status(404).json({ message: 'Student not found' });
    }
});

app.post('/students', (req, res) => {
    const students = readData();

    const newStudent = req.body;

    if 
    (!newStudent.id || !newStudent.name ||!newStudent.email || !newStudent.course) {
     
           return res.status(400).json({ message:
             'Missing required fields: id, name, email, course' });
    }

    const existingStudent = students.find(s =>
        
        s.id === newStudent.id);
    if (existingStudent) {
            return res.status(400).json({ message: 'Student with this ID already exists' });
    }


    students.push(newStudent);
writeData(students);
     res.status(201).json(newStudent);
});

app.put('/students/:id', (req, res) => {
    const students = readData();
const studentId = req.params.id;
    const updatedData = req.body;

    const studentIndex = students.findIndex(s => s.id === studentId);

    if (studentIndex !== -1) {
        students[studentIndex] = { ...students[studentIndex],
             ...updatedData, id: studentId };
        
        writeData(students);
        res.status(200).json(students[studentIndex]);
    } else {
        res.status(404).json({ message: 'Student not found' });
    }
});

app.delete('/students/:id', (req, res) => {
    const students = readData();
    const studentId = req.params.id;

    const newStudents = students.filter(s => s.id !== studentId);

    if (students.length !== newStudents.length) {
        
        writeData(newStudents);
        res.status(200).json({ message: 'Student deleted successfully' });
    } else {
        res.status(404).json({ message: 'Student not found' });
    }
});

app.listen(3000, () => {
    console.log(`Server is running on http://localhost:${3000}`);
});
