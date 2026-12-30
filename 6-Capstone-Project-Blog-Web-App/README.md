# JavaScript, DOM Manipulation, jQuery & Backend Projects

A collection of exercises, coding challenges, and web applications built while progressing through the JavaScript, jQuery, and Node.js/Express/EJS modules of _The Complete Full-Stack Web Development Bootcamp_ by Dr. Angela Yu.

## 📖 Overview

This repository documents my hands-on practice as I move from core JavaScript fundamentals and interactive browser applications to building full-stack server-side web applications with Node.js, Express.js, and EJS. I will return to this `README.md` file to amend and update it from time to time.

## 📂 Repository Structure

- **1-Introduction** — Variables, data types (strings and numbers), functions.
- **2-Intermediate-JavaScript** — Control statements, comparators & equality, arrays.
- **3-DOM-Manipulation** — Selecting and modifying HTML elements, handling user events, and building interactive browser projects (e.g., Dicee Game, Drum Kit).
- **4-jQuery** — Simplifying DOM traversal, event handling, and animations with jQuery, culminating in the **Simon Game Project**.
- **5-Backend-Node-Express** — Building HTTP servers, handling `GET` and `POST` routes, parsing form payloads, writing custom authentication middleware, and rendering dynamic EJS templates with reusable partials (e.g., **Secrets Access**, **Mini-Portfolio**, **Band Generator**).
- **6-Capstone-Project-Blog-Web-App** — A full CRUD (Create, Read, Update, Delete) blog web application built with Node.js, Express.js (v5), EJS, and Bootstrap 5 using an MVC-style folder structure (`routes`, `controllers`, `models`, `views`) without a database.

## 🛠️ Technologies Used

- JavaScript (ES6+ / ES Modules & CommonJS)
- Node.js
- Express.js (v5) & Body-Parser
- EJS (Embedded JavaScript Templates)
- jQuery (v3.7.1)
- HTML5, CSS3 & Bootstrap 5

## 🎯 Key Concepts Covered

- **Fundamentals:** Variables, conditionals, loops, functions, and scope.
- **Intermediate JS:** Arrays, objects, higher-order functions, and callbacks.
- **DOM Manipulation:** Querying elements, manipulating styles and classes, and handling click/keyboard event listeners.
- **jQuery:** Selecting elements with `$()`, chaining animations (`fadeIn`/`fadeOut`), toggling CSS classes (`addClass`/`removeClass`), and managing game state and audio playback.
- **Backend Development (Node, Express & EJS):** Setting up an Express server, serving static assets, parsing URL-encoded request bodies, implementing custom request-handling middleware, and passing server-side data into dynamic EJS views and partials.
- **Full-Stack CRUD & MVC Architecture:** Structuring modular Express routers, controllers, and in-memory data models to create, view, edit, and delete blog posts dynamically.

## 🚀 How to Run Locally

1. Clone the repository to your local machine:
   ```bash
   git clone https://github.com/rossfion/webdev-bootcamp-javascript-projects.git
   ```
2. Navigate into the desired project folder:
   - **For Frontend Projects (Sections 1–4):** Open the `index.html` file directly in your web browser.
   - **For Node/Express/EJS Projects (Sections 5–6):** Install dependencies and start the local server (`index.js` or `server.js`):
     ```bash
     npm install
     node index.js   # or: node server.js
     ```
     Then open `http://localhost:3000` in your browser.
