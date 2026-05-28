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

// GET / -> Show the list of workouts
app.get('/', (req, res) => {
  res.render('index', {
    workouts
  });
});

// GET /list -> Show the list of workouts (same page as home)
app.get('/list', (req, res) => {
  res.render('index', {
    workouts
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
    sets: Number(sets) || 0,
    reps: Number(reps) || 0,
    weight: Number(weight) || 0,
    date: date || new Date().toISOString().slice(0, 10)
  });

  res.redirect('/list');
});

// GET /edit/:id -> Show edit form for a workout
app.get('/edit/:id', (req, res) => {
  const workout = workouts.find(item => item.id.toString() === req.params.id);
  if (!workout) {
    return res.redirect('/');
  }

  res.render('edit', { workout });
});

// POST /edit/:id -> Save workout changes
app.post('/edit/:id', (req, res) => {
  const workout = workouts.find(item => item.id.toString() === req.params.id);
  if (!workout) {
    return res.redirect('/');
  }

  const { name, sets, reps, weight, date } = req.body;
  workout.name = name || workout.name;
  workout.sets = Number(sets) || 0;
  workout.reps = Number(reps) || 0;
  workout.weight = Number(weight) || 0;
  workout.date = date || workout.date;

  res.redirect('/');
});

// POST /delete/:id -> Remove a workout from the list
app.post('/delete/:id', (req, res) => {
  workouts = workouts.filter(item => item.id.toString() !== req.params.id);
  res.redirect('/');
});


// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port http://localhost:${PORT}`);
});