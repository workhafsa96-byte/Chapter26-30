// ===================== Problem 01 =====================
let num1 = +prompt("Enter a positive number:");

console.log("Problem 01");
console.log("Number:", num1);
console.log("Round off value:", Math.round(num1));
console.log("Floor value:", Math.floor(num1));
console.log("Ceil value:", Math.ceil(num1));


// ===================== Problem 02 =====================
let num2 = +prompt("Enter a negative floating number:");

console.log("\nProblem 02");
console.log("Number:", num2);
console.log("Round off value:", Math.round(num2));
console.log("Floor value:", Math.floor(num2));
console.log("Ceil value:", Math.ceil(num2));


// ===================== Problem 03 =====================
let num3 = +prompt("Enter a number:");

console.log("\nProblem 03");
console.log("Absolute value:", Math.abs(num3));


// ===================== Problem 04 =====================
let dice = Math.floor(Math.random() * 6) + 1;

console.log("\nProblem 04");
console.log("Random dice value:", dice);


// ===================== Problem 05 =====================
let coin = Math.floor(Math.random() * 2);

console.log("\nProblem 05");
if (coin === 0) {
    console.log("Random coin value: Heads");
} else {
    console.log("Random coin value: Tails");
}


// ===================== Problem 06 =====================
let randomNum = Math.floor(Math.random() * 100) + 1;

console.log("\nProblem 06");
console.log("Random number between 1 and 100:", randomNum);


// ===================== Problem 07 =====================
let weight = prompt("Enter your weight (e.g. 50, 50kgs, 50.2kgs):");
let parsedWeight = parseFloat(weight);

console.log("\nProblem 07");
console.log("The weight of user is:", parsedWeight, "kilograms");


// ===================== Problem 08 =====================
let secretNumber = Math.floor(Math.random() * 10) + 1;
let userGuess = +prompt("Guess the secret number (1 to 10):");

console.log("\nProblem 08");
if (userGuess === secretNumber) {
    console.log("🎉 Congratulations! You guessed the secret number.");
} else {
    console.log("Try again! Secret number was:", secretNumber);
}
