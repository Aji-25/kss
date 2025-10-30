//
// Feedback Board Website - script.js
// This file makes the page interactive: lets users submit feedback, see feedback, and clear all feedback.
// Uses a backend Node.js server to store feedback in feedbacks.json.
//

// 1. Grab elements from the page by ID
const form = document.getElementById('feedback-form');            // The feedback form
const nameInput = document.getElementById('name');                // Name input field
const feedbackInput = document.getElementById('feedback');        // Feedback textarea
const feedbackList = document.getElementById('feedback-list');    // Where feedbacks show up
const clearBtn = document.getElementById('clear-btn');            // Button to clear all feedback

// 2. Talk to the server: Get all feedbacks from the backend (reads the JSON file)
function getFeedbacksFromServer() {
  return fetch('/feedbacks')              // Ask the server for all feedbacks
    .then(res => res.json());             // Parse the response as JSON (list of feedbacks)
}

// 3. Send new feedback to the backend server to save in the JSON file
function addFeedbackToServer(name, feedback) {
  return fetch('/feedbacks', {
    method: 'POST',                        // Like saying: "please add a new feedback"
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, feedback }) // Send the input fields as an object
  });
}

// 4. Tell the backend to erase all feedbacks (empty the JSON file)
function clearFeedbacksOnServer() {
  return fetch('/feedbacks', { method: 'DELETE' });
}

// 5. Show the feedbacks on the screen by creating elements for each
function showFeedbacks(feedbacks) {
  feedbackList.innerHTML = '';           // Clear what's there first
  // We show the most recent feedback at the top (reverse order)
  feedbacks.slice().reverse().forEach(item => {
    const card = document.createElement('div');      // A box for feedback
    card.className = 'feedback-card';

    const nameDiv = document.createElement('div');   // Bold name text
    nameDiv.className = 'feedback-name';
    nameDiv.textContent = item.name;

    const textDiv = document.createElement('div');   // Main feedback text
    textDiv.className = 'feedback-text';
    textDiv.textContent = item.feedback;

    card.appendChild(nameDiv);  // Add name to card
    card.appendChild(textDiv);  // Add feedback to card
    feedbackList.appendChild(card); // Add card to page
  });
}

// 6. When the user submits the form, do this
form.addEventListener('submit', function (e) {
  e.preventDefault();            // Stop the page from reloading
  const name = nameInput.value.trim();
  const feedback = feedbackInput.value.trim();
  // Check if either input is empty
  if (!name || !feedback) {
    alert("Please enter both your name and feedback.");
    return;
  }
  // Add this feedback to the server (and file), then refresh the list
  addFeedbackToServer(name, feedback).then(() => {
    getFeedbacksFromServer().then(showFeedbacks);
  });
  // Clear the form so it's ready for the next feedback
  nameInput.value = '';
  feedbackInput.value = '';
});

// 7. When "Clear All Feedback" button is clicked
clearBtn.addEventListener('click', function () {
  if (confirm("Are you sure you want to delete all feedback?")) {
    clearFeedbacksOnServer().then(() => {
      showFeedbacks([]); // Show no feedbacks
    });
  }
});

// 8. When the page loads, show all feedbacks already stored
window.addEventListener('DOMContentLoaded', function () {
  getFeedbacksFromServer().then(showFeedbacks);
});
