// Get HTML elements
const nameInput = document.getElementById('nameInput');
const capitalizeBtn = document.getElementById('capitalizeBtn');
const resultText = document.getElementById('resultText');

// Function to capitalize first letter
function capitalizeName() {
    let name = nameInput.value.trim();

    if (name === '') {
        resultText.textContent = 'Please enter your name!';
        resultText.style.color = 'red';
        return;
    }

    // Capitalize first letter + keep rest lowercase
    let capitalizedName = name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();

    resultText.textContent = `Hello, ${capitalizedName}!`;
    resultText.style.color = 'green';
}

// Event listener for button
capitalizeBtn.addEventListener('click', capitalizeName);

// Optional: Enter key support
nameInput.addEventListener('keypress', function(event) {
    if(event.key === 'Enter') {
        capitalizeName();
    }
});
