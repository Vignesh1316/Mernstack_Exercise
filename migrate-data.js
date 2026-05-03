const mongoose = require('mongoose');
require('dotenv').config();

// Your MongoDB Atlas connection string from environment variable
const atlasURI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/library";

// Book model
const Book = mongoose.model("Book", {
  title: String,
  author: String,
  published_year: Number
});

// Sample books data
const sampleBooks = [
  {
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    published_year: 1925
  },
  {
    title: 'The First 90 Days',
    author: 'Michael',
    published_year: 2024
  },
  {
    title: 'Game Changer',
    author: 'David',
    published_year: 2012
  },
  {
    title: 'Quick and Nimble',
    author: 'Adam',
    published_year: 1999
  }
];

async function migrateData() {
  try {
    console.log('Connecting to MongoDB Atlas...');
    await mongoose.connect(atlasURI);
    console.log('Connected to MongoDB Atlas!');
    
    // Check if books already exist
    const existingBooks = await Book.find();
    console.log(`Found ${existingBooks.length} existing books`);
    
    if (existingBooks.length === 0) {
      console.log('Inserting sample books...');
      await Book.insertMany(sampleBooks);
      console.log('✅ Sample books inserted successfully!');
    } else {
      console.log('Books already exist in database');
    }
    
    // Display all books
    const allBooks = await Book.find();
    console.log('\nAll books in database:');
    console.log(allBooks);
    
    await mongoose.disconnect();
    console.log('\n✅ Migration complete!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

migrateData();
