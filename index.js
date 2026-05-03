const express = require('express');
const app = express();
const mongoose = require('mongoose');

//create model
const books = mongoose.model("Book", {
  title: String,
  author: String,
  published_year: Number
});

// Connect to MongoDB first
mongoose.connect("mongodb://127.0.0.1:27017/library")
.then(function(){
  console.log("Connected to MongoDB");
  
  // Start server only after DB connection
  app.listen(3000, () => {
    console.log('Server is running on port 3000');
    console.log('Visit http://localhost:3000 to see the books');
  });
  
}).catch(function(err){
  console.log("Error connecting to MongoDB", err);
});

// Routes
app.get('/', (req, res) => {
  books.find().then(function(retdata){
    res.json(retdata); // Use res.json for better formatting
  }).catch(function(err){
    console.log("Error fetching data", err);
    res.status(500).json({ error: "Error fetching data" });
  });
});

// Add a simple text route for testing
app.get('/test', (req, res) => {
  res.send('Server is working!');
});