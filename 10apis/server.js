const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(express.json());

app.use(cors());

mongoose.connect('mongodb://127.0.0.1:27017/studentDB')
.then(() => console.log('MongoDB Connected'));

const studentSchema = new mongoose.Schema({

    name: String,
    age: Number

});

const Student = mongoose.model('Student', studentSchema);



// CREATE
app.post('/add', async (req, res) => {

    const data = new Student(req.body);

    await data.save();

    res.send('Data Added');

});



// READ
app.get('/show', async (req, res) => {

    const data = await Student.find();

    res.json(data);

});



// UPDATE
app.put('/update/:id', async (req, res) => {

    await Student.findByIdAndUpdate(
        req.params.id,
        req.body
    );

    res.send('Data Updated');

});



// DELETE
app.delete('/delete/:id', async (req, res) => {

    await Student.findByIdAndDelete(req.params.id);

    res.send('Data Deleted');

});



app.listen(3000, () => {

    console.log('Server Running');

});