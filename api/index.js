const express = require('express');
const mongoose = require('mongoose');

const app = express();

// Middleware
app.use(express.json());

// CORS headers for Vercel
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET,PUT,POST,DELETE,OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization, Content-Length, X-Requested-With');
  
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
  } else {
    next();
  }
});

// MongoDB connection
let isConnected = false;

const connectToDatabase = async () => {
  if (isConnected) {
    return;
  }
  
  try {
    // Use environment variable or fallback to local connection
    const mongoURI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/library";
    await mongoose.connect(mongoURI);
    isConnected = true;
    console.log("Connected to MongoDB");
  } catch (error) {
    console.log("Error connecting to MongoDB", error);
    throw error;
  }
};

// Book model
const Book = mongoose.model("Book", {
  title: String,
  author: String,
  published_year: Number
});

// Routes
app.get('/', async (req, res) => {
  try {
    await connectToDatabase();
    const books = await Book.find();
    res.json({
      message: "Welcome to Mango DB Exercise!",
      totalBooks: books.length,
      books: books
    });
  } catch (error) {
    console.log("Error fetching data", error);
    res.status(500).json({ error: "Error fetching data" });
  }
});

app.get('/api', async (req, res) => {
  try {
    await connectToDatabase();
    const books = await Book.find();
    res.json({
      message: "Mango DB Exercise API",
      endpoints: {
        "GET /": "Get all books with welcome message",
        "GET /api": "This endpoint",
        "GET /books": "Get all books",
        "GET /test": "Test endpoint"
      },
      totalBooks: books.length
    });
  } catch (error) {
    res.status(500).json({ error: "Error connecting to database" });
  }
});

app.get('/books', async (req, res) => {
  try {
    await connectToDatabase();
    const books = await Book.find();
    res.json(books);
  } catch (error) {
    console.log("Error fetching data", error);
    res.status(500).json({ error: "Error fetching data" });
  }
});

app.get('/test', (req, res) => {
  res.json({ 
    message: 'Mango DB Exercise Server is working!',
    timestamp: new Date().toISOString(),
    environment: 'Vercel Serverless'
  });
});

// Export for Vercel
module.exports = app;