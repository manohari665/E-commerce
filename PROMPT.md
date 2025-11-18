Project Title:
E-Commerce Website – Diligent Store
Objective:
Create an E-Commerce website that enables users to:
Explore available products.
View detailed product information.
Add or remove items from a shopping cart.
Manage quantities and view total price.
Proceed through a mock checkout process without real payments.
The website must have:
A clean, responsive, and modern UI.
A lightweight backend API to handle products and cart operations.
Basic state management for cart functionality.
RESTful communication between frontend and backend.
Tech Stack (must use these):
Frontend: React.js or Next.js, React Router for navigation
Backend: Node.js with Express.js
Database: MongoDB Atlas
State Management: React Context API or Redux Toolkit
Styling: Tailwind CSS or Material UI
Functional Requirements:


Home Page
Display a grid of product cards fetched from the backend.
Each card should show the product image, name, price, and a "View Details" button.

Product Details Page
Show product description, price, and an "Add to Cart" button.
When clicked, the product should be added to the cart using context or Redux state.



Shopping Cart Page
Display items added to the cart with the product name, quantity, and subtotal.
Include buttons to increase or decrease quantity.
Option to remove an item from the cart.
how the total price and a "Proceed to Checkout" button.



Backend API Routes
Build REST APIs in Express.js for:
GET /api/products – fetch all products
GET /api/products/:id – fetch a single product
POST /api/cart – add a product to the cart
DELETE /api/cart/:id – remove a product from the cart



Database Schema
MongoDB collections:
Products: id, name, description, image, price, category
Cart: productId, quantity, totalPrice



Include a seed script to populate the database with sample products.

Artifacts to Deliver:
Technical architecture documentation explaining system design, component structure, API endpoints, and data flow between frontend and backend.


Code base including both client (React) and server (Node.js + Express) folders.
A file named PROMPT.md that contains this prompt text.
Additional Instructions:
Use a modular folder structure for scalability.
Include comments in the code for clarity.
Include an .env example file for MongoDB connection.
Include a README.md file explaining how to install and run the project.


Final Deliverable:
A fully working MERN e-commerce application with product listing, cart management, and proper documentation. The project should run using the following commands:
