// Get elements from HTML
const ageInput = document.getElementById('ageInput');
const convertBtn = document.getElementById('convertBtn');
const resultText = document.getElementById('resultText');

// Function to convert age to days
function convertAgeToDays() {
    // Get the age value from input
    const age = ageInput.value;
    
    // Check if input is empty
    if (age === '' || age === null) {
        resultText.textContent = 'Please enter your age!';
        resultText.style.color = '#e74c3c';
        return;
    }
    
    // Check if age is negative
    if (age < 0) {
        resultText.textContent = 'Age cannot be negative!';
        resultText.style.color = '#e74c3c';
        return;
    }
    
    // Check if age is too large
    if (age > 150) {
        resultText.textContent = 'Please enter a realistic age!';
        resultText.style.color = '#e74c3c';
        return;
    }
    
    // Convert age to days (1 year = 365 days)
    const days = age * 365;
    
    // Display the result
    resultText.textContent = `You are approximately ${days.toLocaleString()} days old!`;
    resultText.style.color = 'green';
}

// Add click event listener to button
convertBtn.addEventListener('click', convertAgeToDays);

// Add enter key event listener to input field
ageInput.addEventListener('keypress', function(event) {
    // If user presses Enter key
    if (event.key === 'Enter') {
        convertAgeToDays();
    }
});

// Clear result when user starts typing again
ageInput.addEventListener('input', function() {
    resultText.textContent = 'Enter your age and click convert';
    resultText.style.color = '#333';
});