// Get elements from HTML
const hoursInput = document.getElementById('hoursInput');
const convertBtn = document.getElementById('convertBtn');
const resultText = document.getElementById('resultText');

// Function to convert hours to seconds
function convertHoursToSeconds() {
    const hours = hoursInput.value;

    // Check if input is empty
    if (hours === '' || hours === null) {
        resultText.textContent = 'Please enter the number of hours!';
        resultText.className = 'error';
        return;
    }

    // Check if hours is negative
    if (hours < 0) {
        resultText.textContent = 'Hours cannot be negative!';
        resultText.className = 'error';
        return;
    }

    // Convert hours to seconds
    const seconds = hours * 3600;

    // Display result
    resultText.textContent = `${hours} hour(s) = ${seconds.toLocaleString()} seconds`;
    resultText.className = 'success';
}

// Button click event
convertBtn.addEventListener('click', convertHoursToSeconds);

// Enter key support
hoursInput.addEventListener('keypress', function (event) {
    if (event.key === 'Enter') {
        convertHoursToSeconds();
    }
});

// Clear result when typing
hoursInput.addEventListener('input', function () {
    resultText.textContent = 'Enter hours and click convert';
    resultText.className = '';
});

// Focus input on page load
window.addEventListener('load', function () {
    hoursInput.focus();
});
