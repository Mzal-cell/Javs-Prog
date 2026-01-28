// Get the value from the input field
const num = parseInt(document.getElementById('userInput').value);
const resultElement = document.getElementById('result');
        
// 1. Handle edge cases (numbers less than 2 aren't prime)
if (isNaN(num)) {
resultElement.innerHTML = "Please enter a valid number.";
return;
}
if (num < 2) {
resultElement.innerHTML = `❌ ${num} is not a prime number.`;
return;
}

// 2. The Logic Loop
let isPrime = true;
for (let i = 2; i <= Math.sqrt(num); i++) {
if (num % i === 0) {
isPrime = false; // Found a factor, so it's not prime
break;
}
}

// 3. Output the result
if (isPrime) {
resultElement.innerHTML = `✅ ${num} is a PRIME number!`;
resultElement.style.color = "#28a745"; // Green
} else {
resultElement.innerHTML = `❌ ${num} is not prime.`;
resultElement.style.color = "#dc3545"; // Red
}