// Get HTML elements
const weightInput = document.getElementById('weightInput');
const heightInput = document.getElementById('heightInput');
const calculateBtn = document.getElementById('calculateBtn');
const resultText = document.getElementById('resultText');

// Function to calculate BMI
function calculateBMI() {
    const weight = parseFloat(weightInput.value);
    const heightCm = parseFloat(heightInput.value);

    if (isNaN(weight) || isNaN(heightCm) || weight <= 0 || heightCm <= 0) {
        resultText.textContent = "Please enter valid positive values!";
        resultText.style.color = 'red';
        return;
    }

    const heightM = heightCm / 100; // convert cm to meters
    const bmi = weight / (heightM * heightM);
    const bmiRounded = bmi.toFixed(2);

    // Determine BMI category
    let category = '';
    if (bmi < 18.5) {
        category = 'Underweight';
    } else if (bmi < 24.9) {
        category = 'Normal weight';
    } else if (bmi < 29.9) {
        category = 'Overweight';
    } else {
        category = 'Obese';
    }

    resultText.textContent = `Your BMI is ${bmiRounded} (${category})`;
    resultText.style.color = 'green';
}

// Button click event
calculateBtn.addEventListener('click', calculateBMI);
