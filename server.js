//
// Feedback Board Website - server.js
// This is the simple backend server (using Node.js + Express) that saves feedback to feedbacks.json.
// It serves your HTML/CSS/JS to browsers and lets you GET/POST/DELETE feedback data as a real file.
//

// 1. Import packages to run the server and work with files
const express = require('express'); // Web server framework for Node.js
const fs = require('fs');           // For reading/writing files
const path = require('path');       // For joining file paths safely

const app = express();                    // Make our server
const PORT = 3000;                        // Listen on this port
const DB_PATH = path.join(__dirname, 'feedbacks.json'); // File to store feedbacks in

// 2. Allow JSON in requests, and let us serve our frontend files
app.use(express.json());              // Accept JSON request bodies
app.use(express.static(__dirname));   // Serve static files: index.html, CSS, JS, etc

// 3. Functions to read and save feedback data from/to file
function readFeedbacks() {
  if (!fs.existsSync(DB_PATH)) return []; // If no file, return empty list
  try {
    return JSON.parse(fs.readFileSync(DB_PATH, 'utf-8')); // Read and parse JSON
  } catch (err) {
    return [];
  }
}
function saveFeedbacks(arr) {
  fs.writeFileSync(DB_PATH, JSON.stringify(arr, null, 2)); // Write pretty JSON
}

// 4. API endpoints that the browser JS calls
// --- Get all feedbacks ---
app.get('/feedbacks', (req, res) => {
  res.json(readFeedbacks());
});
// --- Add a new feedback ---
app.post('/feedbacks', (req, res) => {
  const { name, feedback } = req.body;
  if (!name || !feedback) return res.status(400).json({ error: 'Missing field' });
  const arr = readFeedbacks();
  arr.push({ name, feedback });
  saveFeedbacks(arr);
  res.sendStatus(201); // Success, created
});
// --- Delete all feedbacks ---
app.delete('/feedbacks', (req, res) => {
  saveFeedbacks([]); // Save empty list
  res.sendStatus(204); // Success, no content
});

// 5. Start the server!
app.listen(PORT, () => {
  console.log('Feedback server running on http://localhost:' + PORT);
});
