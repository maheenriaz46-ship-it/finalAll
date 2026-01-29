// ---------- Scenario 1: Find next number in array ----------
const array = [2, 5, 8, 10, 15];
const arrayInput = document.getElementById('arrayInput');
const arrayBtn = document.getElementById('arrayBtn');
const arrayResult = document.getElementById('arrayResult');

arrayBtn.addEventListener('click', () => {
    const value = Number(arrayInput.value);
    const index = array.indexOf(value);

    if (index === -1) {
        arrayResult.textContent = `Number ${value} not found in array!`;
        arrayResult.style.color = 'red';
    } else if (index === array.length - 1) {
        arrayResult.textContent = `No next number! ${value} is last in array.`;
        arrayResult.style.color = 'orange';
    } else {
        arrayResult.textContent = `Next number after ${value} is ${array[index + 1]}`;
        arrayResult.style.color = 'green';
    }
});

// ---------- Scenario 2: User input ----------
const userInput = document.getElementById('userInput');
const userBtn = document.getElementById('userBtn');
const userResult = document.getElementById('userResult');

userBtn.addEventListener('click', () => {
    const value = parseFloat(userInput.value);

    if (isNaN(value)) {
        userResult.textContent = "Please enter a valid number!";
        userResult.style.color = 'red';
    } else {
        userResult.textContent = `Next number after ${value} is ${value + 1}`;
        userResult.style.color = 'green';
    }
});
