# Project Explanation

## Project Name

Student CRUD Application using:

* Node.js
* Express.js
* MongoDB
* HTML
* JavaScript

---

# What is CRUD?

CRUD means:

| Letter | Meaning |
| ------ | ------- |
| C      | Create  |
| R      | Read    |
| U      | Update  |
| D      | Delete  |

This project performs all 4 operations on student data.

---

# Working of Project

## Step 1 — User Enters Data

User enters:

* Name
* Age

from HTML form.

---

## Step 2 — Frontend Sends Request

JavaScript uses:

```js
fetch()
```

to send data to backend.

---

## Step 3 — Backend Receives Data

Express server receives request using:

```js
req.body
```

---

## Step 4 — MongoDB Stores Data

Mongoose saves data into MongoDB database.

---

## Step 5 — Data Displayed in Table

Frontend fetches all data and displays it inside HTML table.

---

# Backend Code Explanation

---

# 1. Import Modules

```js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
```

## Explanation

* `express` → creates server
* `mongoose` → connects MongoDB
* `cors` → allows frontend-backend communication

---

# 2. Create Express App

```js
const app = express();
```

Creates Express application.

---

# 3. Middleware

```js
app.use(express.json());
app.use(cors());
```

## express.json()

Reads JSON data from frontend.

## cors()

Allows browser requests.

---

# 4. MongoDB Connection

```js
mongoose.connect('mongodb://127.0.0.1:27017/studentDB')
```

Connects Node.js application to MongoDB database.

---

# 5. Schema

```js
const studentSchema = new mongoose.Schema({
    name: String,
    age: Number
});
```

Defines structure of data.

Each student has:

* name
* age

---

# 6. Model

```js
const Student = mongoose.model('Student', studentSchema);
```

Creates model for database operations.

---

# CREATE API

```js
app.post('/add', async (req, res) => {
```

## Explanation

* POST method used
* receives data from frontend
* stores data in MongoDB

---

## Save Data

```js
const data = new Student(req.body);
await data.save();
```

Creates new document and saves into database.

---

# READ API

```js
app.get('/show', async (req, res) => {
```

## Explanation

Fetches all student records from database.

---

## Find Data

```js
const data = await Student.find();
```

Returns all documents.

---

# UPDATE API

```js
app.put('/update/:id', async (req, res) => {
```

## Explanation

Updates existing student data using ID.

---

## Update Query

```js
await Student.findByIdAndUpdate(
    req.params.id,
    req.body
);
```

Updates record by MongoDB ID.

---

# DELETE API

```js
app.delete('/delete/:id', async (req, res) => {
```

## Explanation

Deletes record using ID.

---

## Delete Query

```js
await Student.findByIdAndDelete(req.params.id);
```

Deletes selected student record.

---

# Start Server

```js
app.listen(3000)
```

Runs server on port 3000.

---

# Frontend Explanation

---

# Input Fields

```html
<input type="text" id="name">
```

Used to enter student data.

---

# Table

```html
<table>
```

Displays records in tabular format.

---

# fetch() Function

```js
fetch('http://localhost:3000/show')
```

Used to call backend APIs.

---

# Dynamic Table

```js
data.forEach((item) => {
```

Loops through all records and creates table rows dynamically.

---

# Update Button

```js
onclick="updateData(id)"
```

Calls update function.

---

# Delete Button

```js
onclick="deleteData(id)"
```

Deletes selected record.

---

# Viva Questions and Answers

# 1. What is Node.js?

Node.js is a JavaScript runtime environment used to run JavaScript outside browser.

---

# 2. What is Express.js?

Express.js is a framework of Node.js used to create servers and APIs easily.

---

# 3. What is MongoDB?

MongoDB is a NoSQL database that stores data in JSON-like format.

---

# 4. What is Mongoose?

Mongoose is an ODM library used to connect Node.js with MongoDB.

---

# 5. What is CRUD?

CRUD means:

* Create
* Read
* Update
* Delete

---

# 6. What is API?

API allows communication between frontend and backend.

---

# 7. What is Middleware?

Middleware is a function that runs between request and response.

Example:

```js
app.use(express.json())
```

---

# 8. Why use CORS?

CORS allows frontend and backend to communicate on different ports.

---

# 9. Difference between SQL and NoSQL?

| SQL          | NoSQL           |
| ------------ | --------------- |
| Table format | JSON format     |
| Fixed schema | Flexible schema |

---

# 10. What is Schema?

Schema defines structure of database document.

---

# 11. What is Model?

Model performs operations on MongoDB collection.

---

# 12. What is req.body?

Contains data sent from frontend.

---

# 13. What is req.params?

Contains URL parameters.

Example:

```txt
/update/123
```

`123` is parameter.

---

# 14. Difference between GET and POST?

| GET        | POST      |
| ---------- | --------- |
| Fetch data | Send data |

---

# 15. Difference between PUT and DELETE?

| PUT         | DELETE      |
| ----------- | ----------- |
| Update data | Remove data |

---

# 16. What is async-await?

Used to handle asynchronous operations.

---

# 17. Why use await?

Waits until database operation completes.

---

# 18. What is fetch()?

JavaScript function used to send API requests.

---

# 19. What is JSON?

JavaScript Object Notation used for data transfer.

---

# 20. What is localhost?

localhost means your own computer/server.

Example:

```txt
http://localhost:3000
```
