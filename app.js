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
// GET /add -> Display add item form
app.get('/add', (req, res) => {
  res.render('add');
});

// POST /add -> Add new workout item to in-memory array
app.post('/add', (req, res) => {
  const { name, sets, reps, weight, date } = req.body;

  workouts.push({
    id: Date.now().toString(),
    name: name || 'Untitled workout',
    sets: sets || 0,
    reps: reps || 0,
    weight: weight || 0,
  });

  res.redirect('/list');
});


// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`);
});