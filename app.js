// Import required modules
const express = require('express');

// Create an Express application
const app = express();

// Set EJS as the view engine
app.set('view engine', 'ejs');

// Middleware to parse request bodies
app.use(express.urlencoded({ extended: true }));

// Declare any necessary variables or in-memory data structures here
let workouts = [
  { id: 1, name: 'Bench Press', sets: 4, reps: 8, weight: 80, date: '2026-05-28' }
];

// TASK: Define appropriate routes below
// ---------------------------------------------------

//Define a route to render the index page
app.get('/', (req, res) => {
    res.render('workouts', { workouts });
});

// ---------------------------------------------------
// Route: Show the list of workouts
app.get('/', (req, res) => {

  const filteredWorkouts = workouts;

  res.render('index', {
    workouts: filteredWorkouts
  });

});



// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`);
});