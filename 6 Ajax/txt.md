# User Registration System using AJAX, Array and Local Storage

## Detailed Explanation + Viva Questions Answers

---

# 1) Introduction

This project is a simple **User Registration System** created using:

* HTML
* CSS
* JavaScript
* jQuery
* AJAX
* Local Storage

The user enters:

* Name
* Email
* Password

After clicking the Register button:

1. Data is sent using AJAX POST method
2. User data is stored in an array
3. Data is saved in Local Storage
4. Registered users are displayed on the webpage

---

# 2) Technologies Used

| Technology    | Purpose                       |
| ------------- | ----------------------------- |
| HTML          | Structure of webpage          |
| CSS           | Styling                       |
| JavaScript    | Logic and functionality       |
| jQuery        | Simplifies JavaScript         |
| AJAX          | Send data without page reload |
| Local Storage | Store data in browser         |

---

# 3) HTML Code Explanation

---

# HTML Structure

```html id="p8slvk"
<!DOCTYPE html>
```

Defines HTML5 document.

---

```html id="wyrr2m"
<html lang="en">
```

Starts HTML document.

`lang="en"` means English language.

---

# Head Section

```html id="4cixkr"
<head>
```

Contains:

* Title
* CSS links
* jQuery CDN

---

# CSS File Link

```html id="x48a8y"
<link rel="stylesheet" href="style.css">
```

Connects external CSS file.

---

# jQuery CDN

```html id="48egiu"
<script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>
```

Loads jQuery library from internet.

Purpose:

* Makes JavaScript easier
* Simplifies DOM operations
* Simplifies AJAX

---

# Body Section

```html id="ql8m5s"
<body>
```

Contains visible webpage content.

---

# Container Div

```html id="e73cnj"
<div class="container">
```

Used to group all form elements together.

---

# Heading

```html id="ij7n1u"
<h2>User Registration Form</h2>
```

Displays title.

---

# Input Fields

## Name Input

```html id="my54i0"
<input type="text" id="name" placeholder="Enter Name">
```

Purpose:

* Accept user name

`id="name"` is used in JavaScript.

---

## Email Input

```html id="xk2i9l"
<input type="email" id="email">
```

Purpose:

* Accept email

---

## Password Input

```html id="g7qvxy"
<input type="password" id="password">
```

Purpose:

* Accept password
* Password hidden using dots

---

# Button

```html id="6dnyhj"
<button id="registerBtn">
```

Register button.

When clicked:

* JavaScript function runs

---

# User List

```html id="g4m7tf"
<ul id="userList"></ul>
```

Displays registered users dynamically.

---

# External JS File

```html id="eqprn5"
<script src="script.js"></script>
```

Connects JavaScript file.

---

---

# 4) CSS Code Explanation

---

# Body Styling

```css id="96v5lu"
body{
  font-family:Arial;
  background:#f2f2f2;
}
```

Purpose:

* Changes font
* Adds light gray background

---

# Container Styling

```css id="x5h6uc"
.container{
  width:300px;
  margin:50px auto;
}
```

Explanation:

* Width = 300px
* `auto` centers container

---

# Input Styling

```css id="6rzrzt"
input{
  width:100%;
  padding:10px;
}
```

Purpose:

* Full width input
* Padding adds spacing

---

# Button Styling

```css id="3b0nlj"
button{
  background:blue;
  color:white;
}
```

Purpose:

* Blue button
* White text

---

# 5) JavaScript Code Explanation

---

# Document Ready Function

```javascript id="y0u4oe"
$(document).ready(function(){
```

Purpose:

* Runs code after webpage loads completely

---

# Users Array

```javascript id="cv1r4m"
let users = JSON.parse(localStorage.getItem("users")) || [];
```

Very Important Line.

Explanation:

---

## localStorage.getItem("users")

Gets stored data from browser.

---

## JSON.parse()

Converts string into JavaScript array/object.

---

## `|| []`

If no data exists:

* Create empty array

---

# Display Old Users

```javascript id="9bnm4w"
displayUsers();
```

Shows previously saved users when page opens.

---

# Register Button Click

```javascript id="s2g6l2"
$("#registerBtn").click(function(){
```

Runs when button clicked.

---

# Getting Input Values

```javascript id="r5x4hz"
let name = $("#name").val();
```

Purpose:

* Gets value from input field

Same for:

* email
* password

---

# User Object

```javascript id="2wyv9x"
let userData = {
  name:name,
  email:email,
  password:password
};
```

Creates JavaScript object.

Example:

```javascript id="zkwjlwm"
{
  name:"Rahul",
  email:"rahul@gmail.com",
  password:"1234"
}
```

---

# AJAX POST Method

```javascript id="a9eq0v"
$.ajax({
```

Used to send data to server without refreshing page.

---

# URL

```javascript id="jlwmch"
url:"https://jsonplaceholder.typicode.com/posts",
```

Fake API used for testing.

---

# POST Method

```javascript id="x9pg6m"
type:"POST",
```

POST method sends data to server.

---

# Sending Data

```javascript id="pf1ztw"
data:userData,
```

Sends user object.

---

# Success Function

```javascript id="k8om9m"
success:function(response){
```

Runs when data sent successfully.

---

# Push into Array

```javascript id="upxk5r"
users.push(userData);
```

Adds new user into array.

---

# Save in Local Storage

```javascript id="sl7wt2"
localStorage.setItem(
  "users",
  JSON.stringify(users)
);
```

Important:

---

## JSON.stringify()

Converts array/object into string.

Because Local Storage stores only strings.

---

# Display Users

```javascript id="trm2zd"
displayUsers();
```

Refreshes user list on screen.

---

# Clear Inputs

```javascript id="8k40ma"
$("#name").val("");
```

Makes input field empty.

---

# Alert Message

```javascript id="wdttje"
alert("User Registered Successfully");
```

Shows success popup.

---

# Display Function

```javascript id="iqpv7v"
function displayUsers(){
```

Displays all users.

---

# Empty Previous Data

```javascript id="y8vq7m"
$("#userList").html("");
```

Clears old list before adding new data.

---

# Loop Through Array

```javascript id="54g7gp"
users.forEach(function(user){
```

Loops through every user.

---

# Append Data

```javascript id="8x7g2w"
$("#userList").append(
```

Adds data into HTML list.

---

# Example Output

```html id="m2m0cg"
<li>Rahul - rahul@gmail.com</li>
```

---

# 6) Flow of Program

## Step-by-Step Working

1. User enters data
2. Clicks Register button
3. jQuery gets input values
4. Object created
5. AJAX POST sends data
6. Data pushed into array
7. Array saved in Local Storage
8. User displayed on webpage

---

# 7) What is AJAX?

AJAX stands for:

## Asynchronous JavaScript And XML

Purpose:

* Send/receive data without refreshing webpage.

---

# 8) What is Local Storage?

Local Storage stores data permanently in browser.

Features:

* Data remains after page refresh
* Stores key-value pairs

Example:

```javascript id="9j2vqo"
localStorage.setItem("name","Rahul");
```

---

# 9) Difference Between Array and Local Storage

| Array              | Local Storage         |
| ------------------ | --------------------- |
| Temporary          | Permanent             |
| Lost after refresh | Remains after refresh |
| Stored in RAM      | Stored in browser     |

---

# 10) Viva Questions and Answers

---

# Q1) What is jQuery?

**Answer:**
jQuery is a JavaScript library that simplifies JavaScript programming.

---

# Q2) Why did you use AJAX?

**Answer:**
AJAX is used to send data without refreshing the webpage.

---

# Q3) What is Local Storage?

**Answer:**
Local Storage is browser storage used to store data permanently.

---

# Q4) Why is JSON.stringify used?

**Answer:**
Because Local Storage stores only string data.

---

# Q5) Why is JSON.parse used?

**Answer:**
To convert string back into JavaScript object/array.

---

# Q6) What is POST method?

**Answer:**
POST method sends data to server.

---

# Q7) What is an array?

**Answer:**
Array stores multiple values in a single variable.

---

# Q8) What is an object in JavaScript?

**Answer:**
Object stores data in key-value pairs.

Example:

```javascript id="lq3mxf"
{
  name:"Rahul"
}
```

---

# Q9) What is document ready function?

**Answer:**
It ensures code runs after webpage loads completely.

---

# Q10) What is `.val()` in jQuery?

**Answer:**
`.val()` gets or sets input field value.

---

# Q11) What is `.append()`?

**Answer:**
Adds content inside HTML element.

---

# Q12) Why use external JS and CSS files?

**Answer:**
For better code organization and readability.

---

# Q13) Is this frontend or backend project?

**Answer:**
This is frontend project.

---

# Q14) What is the purpose of fake API URL?

**Answer:**
It simulates server response for testing AJAX requests.

---

# Q15) Advantages of this project?

**Answer:**

* Easy to understand
* Uses AJAX
* Uses Local Storage
* Beginner friendly
* No database required

---

# 11) Conclusion

This project demonstrates:

* User registration
* AJAX POST request
* Array handling
* Local Storage
* Dynamic HTML update using jQuery

It is a simple and beginner-friendly web application useful for understanding frontend concepts.
