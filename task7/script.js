// Get HTML elements
const num1 = document.getElementById('num1');
const num2 = document.getElementById('num2');
const sum = document.getElementById('sum');

// Function to calculate sum
function calculateSum() {
    const val1 = parseInt(num1.value);
    const val2 = parseInt(num2.value);

    // Check if both numbers are entered
    if (isNaN(val1) && isNaN(val2)) {
        sum.value = "";
    } else if (!isNaN(val1) && isNaN(val2)) {
        sum.value = "NaN"; // only first number entered
    } else {
        sum.value = val1 + val2; // both numbers entered
    }
}

// Add event listeners to update sum on input
num1.addEventListener('input', calculateSum);
num2.addEventListener('input', calculateSum);
