# Viva Questions and Answers – jQuery Mobile Food Delivery App

---

# 1) What is jQuery Mobile?

**Answer:**
jQuery Mobile is a framework used to create mobile-friendly websites and web applications using HTML, CSS, and jQuery.

---

# 2) Why did you use jQuery Mobile?

**Answer:**
I used jQuery Mobile because it provides ready-made mobile UI components like:

* Buttons
* Listviews
* Headers
* Footers
* Pages

It makes mobile website development simple and fast.

---

# 3) Which technologies are used in this project?

**Answer:**
Technologies used:

* HTML
* jQuery
* jQuery Mobile

---

# 4) What is the purpose of this project?

**Answer:**
The purpose of this project is to create a simple mobile food delivery website where users can view food items and navigate between pages.

---

# 5) What is `data-role` in jQuery Mobile?

**Answer:**
`data-role` is used to define jQuery Mobile components.

Example:

```html
<div data-role="page">
```

This creates a mobile page.

---

# 6) What is `data-role="page"`?

**Answer:**
It defines a separate mobile page inside the same HTML file.

Example:

```html
<div data-role="page" id="home">
```

---

# 7) What is `data-role="header"`?

**Answer:**
It creates the top section of the mobile page.

Example:

```html
<div data-role="header">
```

---

# 8) What is `data-role="content"`?

**Answer:**
It contains the main content of the page like text, buttons, and lists.

---

# 9) What is `data-role="footer"`?

**Answer:**
It creates the bottom section of the mobile page.

---

# 10) What is ListView?

**Answer:**
ListView is a jQuery Mobile component used to display lists in mobile-friendly format.

Example:

```html
<ul data-role="listview">
```

---

# 11) How does page navigation work in this project?

**Answer:**
Navigation works using anchor links with page IDs.

Example:

```html
<a href="#pizzaPage">
```

This opens the Pizza page.

---

# 12) Why are multiple pages created inside one HTML file?

**Answer:**
jQuery Mobile supports multi-page structure, so multiple pages can be created inside one HTML file for simple navigation.

---

# 13) What is the use of CDN links?

**Answer:**
CDN links load jQuery and jQuery Mobile libraries from the internet.

---

# 14) Which CDN links are used?

## jQuery Mobile CSS

```html
<link rel="stylesheet"
href="https://code.jquery.com/mobile/1.4.5/jquery.mobile-1.4.5.min.css">
```

## jQuery

```html
<script src="https://code.jquery.com/jquery-1.11.1.min.js"></script>
```

## jQuery Mobile JS

```html
<script src="https://code.jquery.com/mobile/1.4.5/jquery.mobile-1.4.5.min.js"></script>
```

---

# 15) What is the purpose of anchor tag `<a>`?

**Answer:**
Anchor tag is used for navigation between pages.

Example:

```html
<a href="#home">Back</a>
```

---

# 16) What are the food items shown in the project?

**Answer:**
Food items shown are:

* Pizza
* Burger
* Ice Cream

---

# 17) What are the advantages of jQuery Mobile?

**Answer:**

Advantages:

* Easy to use
* Mobile responsive
* Fast development
* Ready-made components
* Cross-platform support

---

# 18) What are the limitations of this project?

**Answer:**

Limitations:

* Static project
* No database
* No backend
* No payment system
* No real ordering functionality

---

# 19) What improvements can be added in future?

**Answer:**

Future improvements:

* Login system
* Food images
* Add to cart
* Payment gateway
* Database connection
* Online ordering

---

# 20) Is this website responsive?

**Answer:**
Yes, this website is responsive because jQuery Mobile automatically adjusts the layout for mobile devices.

---

# 21) What is the role of jQuery?

**Answer:**
jQuery simplifies JavaScript operations like event handling and page interaction.

---

# 22) Difference between jQuery and jQuery Mobile?

| jQuery                   | jQuery Mobile              |
| ------------------------ | -------------------------- |
| JavaScript library       | Mobile UI framework        |
| Used for scripting       | Used for mobile web design |
| Handles DOM manipulation | Provides mobile components |

---

# 23) What is mobile-first design?

**Answer:**
Mobile-first design means designing websites primarily for mobile devices before desktop devices.

---

# 24) What is the footer used for in this project?

**Answer:**
Footer is used to display extra information at the bottom of the page.

Example:

```html
Simple jQuery Mobile App
```

---

# 25) Conclusion

**Answer:**
This project demonstrates a simple mobile food delivery application using jQuery Mobile. It shows how mobile pages, listviews, headers, footers, and navigation can be implemented easily using a single HTML file.
