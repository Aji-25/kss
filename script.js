// Feedback Board - Vanilla JS

// ---- DOM Element References ----
const form = document.getElementById('feedback-form');
const nameInput = document.getElementById('name');
const feedbackInput = document.getElementById('feedback');
const feedbackList = document.getElementById('feedback-list');
const clearBtn = document.getElementById('clear-btn');

// ---- Helper functions ----

// Get feedbacks from localStorage or return empty array
function getFeedbacks() {
    const feedbacks = localStorage.getItem('feedbacks');
    return feedbacks ? JSON.parse(feedbacks) : [];
}

// Save feedback array to localStorage
function saveFeedbacks(feedbacks) {
    localStorage.setItem('feedbacks', JSON.stringify(feedbacks));
}

// Render all feedback cards from array
function renderFeedbacks(feedbacks) {
    feedbackList.innerHTML = '';
    // Most recent first
    feedbacks.slice().reverse().forEach(item => {
        const card = document.createElement('div');
        card.className = 'feedback-card';
        card.innerHTML = `
            <div class="feedback-name">${escapeHTML(item.name)}</div>
            <div class="feedback-text">${escapeHTML(item.feedback)}</div>
        `;
        feedbackList.appendChild(card);
    });
}

// Escape HTML to prevent injection
function escapeHTML(str) {
    return str.replace(/[&<>"']/g, function (m) {
        return ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        })[m];
    });
}

// ---- Event Handlers ----

// On form submit
form.addEventListener('submit', function(e) {
    e.preventDefault(); // Prevent page reload

    const name = nameInput.value.trim();
    const feedback = feedbackInput.value.trim();

    // Basic validation
    if (!name || !feedback) {
        alert('Please enter both your name and feedback.');
        return;
    }

    // Create feedback object
    const newFeedback = { name, feedback };

    // Get old feedbacks, add new, save
    const feedbacks = getFeedbacks();
    feedbacks.push(newFeedback);
    saveFeedbacks(feedbacks);

    // Re-render
    renderFeedbacks(feedbacks);

    // Clear form
    nameInput.value = '';
    feedbackInput.value = '';
});

// Load existing feedbacks on page load
window.addEventListener('DOMContentLoaded', () => {
    const feedbacks = getFeedbacks();
    renderFeedbacks(feedbacks);
});

// Clear all feedbacks
clearBtn.addEventListener('click', function() {
    if (confirm('Are you sure you want to delete all feedback?')) {
        localStorage.removeItem('feedbacks');
        renderFeedbacks([]);
    }
});
