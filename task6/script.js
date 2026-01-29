// Get elements
const arraySizeInput = document.getElementById('arraySize');
const generateBtn = document.getElementById('generateBtn');
const arrayDisplay = document.getElementById('arrayDisplay');
const firstLastDisplay = document.getElementById('firstLastDisplay');

// Function to generate random array
function generateRandomArray(size) {
    const arr = [];
    for (let i = 0; i < size; i++) {
        // random number between 1 and 100
        arr.push(Math.floor(Math.random() * 100) + 1);
    }
    return arr;
}

// Function to display first and last element
function displayFirstLast(array) {
    if (array.length === 0) return "Array is empty!";
    return `First element: ${array[0]}, Last element: ${array[array.length - 1]}`;
}

// Event listener for button
generateBtn.addEventListener('click', () => {
    const size = parseInt(arraySizeInput.value);

    if (isNaN(size) || size <= 0) {
        arrayDisplay.textContent = "Please enter a valid array size!";
        arrayDisplay.style.color = 'red';
        firstLastDisplay.textContent = "";
        return;
    }

    const randomArray = generateRandomArray(size);
    arrayDisplay.textContent = `Generated Array: [${randomArray.join(', ')}]`;
    arrayDisplay.style.color = 'yellowgreen';
    firstLastDisplay.textContent = displayFirstLast(randomArray);
});
