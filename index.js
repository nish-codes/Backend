// ================== IMPORT REQUIRED LIBRARIES ==================

// Express is a web framework built on top of Node's HTTP module.
// It helps us create servers and handle routes easily.
import express from "express";

// Mongoose is a library that helps Node.js communicate with MongoDB.
import mongoose from "mongoose";


// ================== CREATE EXPRESS APPLICATION ==================

// Calling express() creates an application instance.
// This "app" object will manage routes, middleware, and server configuration.
const app = express();


// ================== MIDDLEWARE ==================

// This middleware parses incoming JSON request bodies.
// Without this, req.body would be undefined when sending JSON data.
app.use(express.json());


// ================== BASIC ROUTES ==================

// Route 1: Root route
// When user visits http://localhost:5000/
// This function runs.
app.get("/", (req, res) => {
  res.send("Welcome to my Express server");
});


// Route 2: Simple text route
app.get("/about", (req, res) => {
  res.send("This backend uses Express and MongoDB");
});


// Route 3: Route with URL parameter
// :name is dynamic and comes from the URL.
app.get("/hello/:name", (req, res) => {

  // req.params contains URL parameters.
  const name = req.params.name;

  res.send(`Hello ${name}`);
});


// ================== DATABASE CONNECTION ==================

// This function connects our application to MongoDB.
async function connectDb() {
  try {
    // Connect to local MongoDB database named "testdb"
    await mongoose.connect("mongodb+srv://128003014_db_user:WGHncNMZ8InkK7Kr@cluster0.nufjulr.mongodb.net/");

    console.log("MongoDB Connected Successfully");

  } catch (error) {
    console.error("Database connection failed:", error.message);

    // If DB connection fails, stop the application
    process.exit(1);
  }
}


// ================== SCHEMA ==================

// A Schema defines the STRUCTURE of documents inside a collection.
// Think of it as a blueprint that defines what fields a document should have.

const userSchema = new mongoose.Schema({

  // Each user must have a name
  name: {
    type: String,      // Data type
    required: true     // Field is mandatory
  },

  // Each user must have an age
  age: {
    type: Number,
    required: true
  }

});


// ================== MODEL ==================

// A Model is created from a Schema.
// The model allows us to perform CRUD operations on the collection.

// "User" is the model name.
// MongoDB will automatically create a collection named "users".
const User = mongoose.model("User", userSchema);


// ================== CRUD ROUTES ==================


// -------- CREATE (Add new user) --------
// POST /users
app.post("/users", async (req, res) => {

  try {
    // Create a new document in the database
    const newUser = await User.create(req.body);

    res.status(201).json(newUser);

  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});


// -------- READ (Get all users) --------
// GET /users
app.get("/users", async (req, res) => {

  const users = await User.find(); // Fetch all documents

  res.json(users);
});


// -------- READ (Get one user by ID) --------
// GET /users/:id
app.get("/users/:id", async (req, res) => {

  const user = await User.findById(req.params.id);

  res.json(user);
});
app.get("/users", async (req, res) => {

  const users = await User.find(); // Fetch all documents

  res.json(users);
});

// -------- UPDATE --------
// PUT /users/:id
app.put("/users/:id", async (req, res) => {

  const updatedUser = await User.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }   // Return updated document instead of old one
  );

  res.json(updatedUser);
});


// -------- DELETE --------
// DELETE /users/:id
app.delete("/users/:id", async (req, res) => {

  await User.findByIdAndDelete(req.params.id);

  res.json({ message: "User deleted successfully" });
});


// ================== START SERVER ==================

// We start the server only after database connection is successful.


 connectDb()
 app.listen(5000, () => {
    console.log("Server running on port 5000");})

  