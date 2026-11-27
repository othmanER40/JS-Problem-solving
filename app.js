//1. Personalized Greeting Easy
//Ask user for their name and age, then display a personalized message using console.log()

// let name = prompt("Enter your name:");

// let age = Number(prompt("Enter your age"));
// console.log(`you name is ${name}`);
// console.log(`your age is ${age} and you were born ${2026 - age}`);

//2. Currency Converter Easy
//Currency converter: get amount in EGP, convert to USD, EUR, GBP. USD=47.22, EUR=54.35, GBP=61.95
//Concepts: prompt() · Number() · arithmetic operators · variables · string formatting
//EXAMPLES
//In: egp = "1000" → Console: "1000 EGP = $21.18 USD, €18.40 EUR, £16.14 GBP"
//In: egp = "500" → Console: "500 EGP = $10.58 USD, €9.20 EUR, £8.07 GBP"

// let egp = Number(prompt("Enter amount in EGP:"));

// let usdRate = 47.22;
// let eurRate = 54.35;
// let gbpRate = 61.95;

// let usd = egp / usdRate;
// let eur = egp / eurRate;
// let gbp = egp / gbpRate;

// console.log(`${egp} EGP = $${usd} USD, €${eur} EUR, £${gbp} GBP`);

//3. Even or Odd Checker Easy
//Get a number from user, check if it's even or odd, display result
//Concepts: prompt() · Number() · modulus operator · if-else · string concatenation
//EXAMPLES
//In: "24" → Console: "24 is an even number"
//In: "17" → Console: "17 is an odd number"
//In: "100" → Console: "100 is an even number"

// let num = Number(prompt("Enter a number:"));

// if (num % 2 === 0) {
//     console.log(num + " is an even number");
// } else {
//     console.log(num + " is an odd number");
// }

/*
4. Time of Day Greeting Easy
Declare a variable hour and assign it a number between 0 and 23. Use an if-else if-else statement to log "Good morning!" (0-11), "Good
afternoon!" (12-17), or "Good evening!" (18-23)
Concepts: variables · if-else statements · comparison operators · console.log()
EXAMPLES
In: hour = 14 → Good afternoon!
In: hour = 8 → Good morning!
In: hour = 20 → Good evening!


*/

// let hour = 14;

// if (hour >= 0 && hour <= 11) {
//     console.log("Good morning!");
// }
// else if (hour >= 12 && hour <= 17) {
//     console.log("Good afternoon!");
// }
// else if (hour >= 18 && hour <= 23) {
//     console.log("Good evening!");
// }
// else {
//     console.log("Invalid hour!");
// }
/*

5. Average Score Calculator Easy
Ask for three subject scores, calculate average and display pass/fail status (pass >= 50)
Concepts: prompt() · Number() · arithmetic operators · comparison · if statement
EXAMPLES
In: score1 = "60", score2 = "70", score3 = "55" → Console: "Average: 61.67, Status: Pass"
In: score1 = "40", score2 = "45", score3 = "35" → Console: "Average: 40.00, Status: Fail"
In: score1 = "80", score2 = "90", score3 = "85" → Console: "Average: 85.00, Status: Pass"
*/

// let score1 = Number(prompt("Enter first subject score:"));
// let score2 = Number(prompt("Enter second subject score:"));
// let score3 = Number(prompt("Enter third subject score:"));

// let average = (score1 + score2 + score3) / 3;

// if (average >= 50) {
//     console.log("Average: " + average + ", Status: Pass");
// } else {
//     console.log("Average: " + average + ", Status: Fail");
// }

/*6. Simple Calculator Easy
Get two numbers and an operator (+,-,*,/), perform calculation and display result
Concepts: prompt() · Number() · switch statement · arithmetic operators · string formatting
EXAMPLES
In: num1 = "10", num2 = "5", operator = "+" → Console: "10 + 5 = 15"
In: num1 = "20", num2 = "4", operator = "/" → Console: "20 / 4 = 5"
In: num1 = "7", num2 = "3", operator = "*" → Console: "7 * 3 = 21" */

// let num1 = Number(prompt("Enter first number:"));
// let num2 = Number(prompt("Enter second number:"));
// let operator = prompt("Enter operator (+, -, *, /):");

// let result;

// switch (operator) {

//     case "+":
//         result = num1 + num2;
//         break;

//     case "-":
//         result = num1 - num2;
//         break;

//     case "*":
//         result = num1 * num2;
//         break;

//     case "/":
//         if (num2 === 0) {
//             console.log("Cannot divide by zero!");
//         } else {
//             result = num1 / num2;
//         }
//         break;

//     default:
//         console.log("Invalid operator!");
// }

// if (result !== undefined) {
//     console.log(`${num1} ${operator} ${num2} = ${result}`);
// }
/*7. Multiplication Table Easy
Get a number, print its multiplication table from 1 to 10 with formatting
Concepts: prompt() · Number() · for loop · arithmetic operators · string formatting
EXAMPLES
In: num = "7"
Console: "7 x 1 = 7
7 x 2 = 14
...
7 x 10 = 70"

In: num = "5"
Console: "5 x 1 = 5
5 x 2 = 10
...
5 x 10 = 50"

In: num = "3"
Console: "3 x 1 = 3
3 x 2 = 6
... */

// let num = Number(prompt("Enter a number:"));

// for (let i = 1; i <= 10; i++) {

//     let result = num * i;

//     console.log(num + " x " + i + " = " + result);
// }

// 9. Factorial Calculator Easy
// Use a for loop to calculate the factorial of 5 (5*4*3*2*1). Log the final result, not the intermediate steps
// Concepts: for loop · variables · arithmetic operators · accumulator pattern
// EXAMPLES
// In: N/A → Console: 120

// let factorial = 1;

// for (let i = 1; i <= 5; i++) {

//     factorial = factorial * i;

// }
// console.log(factorial);

// 10. Smallest Integer Finder Easy
// Use a while loop to find the smallest integer n such that n * n is greater than 50. Log n
// Concepts: while loop · arithmetic operators · comparison operators · increment
// EXAMPLES
// In: None → Console: 8

// let n = 1;

// while(n*n <=50){

//     n++
// }

// console.log(n)

// 11. Value Swapper Intermediate
// Get two numbers from user, swap their values without using a third variable, display them after swapping
// Concepts: prompt() · Number() · arithmetic operators · console.log() · variable reassignment
// EXAMPLES
// In: num1 = "5", num2 = "10" → Console: "After Swapping: num1=10, num2=5"
// In: num1 = "15", num2 = "25" → Console: "After Swapping: num1=25, num2=15"
// In: num1 = "7", num2 = "3" → Console: "After Swapping: num1=3, num2=7"

// var num1 = Number(prompt('Enter the first number'))
// var num2 = Number(prompt('Enter the secound number'))

// num1 = num1 + num2;
// num2 = num1 - num2
// num1 = num1 5- num2
// console.log("After Swapping: num1=" + num1 + ", num2=" + num2);

// 12. Movie Access Checker Easy
// Get user age and ticket status, determine if can enter movie (age >= 18 OR hasTicket)
// Concepts: prompt() · Number() · Boolean() · logical operators (||) · comparison · if statement
// EXAMPLES
// In: age = "16", hasTicket = "yes" → Console: "Access granted: true"
// In: age = "20", hasTicket = "no" → Console: "Access granted: true"
// In: age = "15", hasTicket = "no" → Console: "Access granted: false"

// let age = Number(prompt("Enter the age"));
// let hasTicket = prompt("Enter Yes or No");
// if (age >= 18 && hasTicket.toLowerCase() === "yes") {
//   console.log("Access granted: true");
// } else {
//   console.log("Access granted: false");
// }

// 13. Largest Number Finder Easy
// Get three numbers, find and display the largest using nested if statements
// Concepts: prompt() · Number() · comparison operators · nested if-else statements
// EXAMPLES
// In: a = "45", b = "67", c = "23" → Console: "Largest number is: 67"
// In: a = "100", b = "50", c = "75" → Console: "Largest number is: 100"
// In: a = "12", b = "30", c = "85" → Console: "Largest number is: 85"

// var a = Number(prompt('Enter the first number:'));
// var b = Number(prompt('Enter the second number:'));
// var c = Number(prompt('Enter the third number:'));

// let largest;

// if (a > b) {
//     if (a > c) {
//         largest = a;
//     } else {
//         largest = c;
//     }
// } else {
//     if (b > c) {
//         largest = b;
//     } else {
//         largest = c;
//     }
// }

// console.log(`Largest number is: ${largest}`);

// 14. Salary Calculator Easy
// Ask for hours worked and hourly rate, calculate salary with overtime (>40 hrs = 1.5x rate)
// Concepts: prompt() · Number() · if-else · arithmetic operators · multiple calculations
// EXAMPLES
// In: hours = "45", rate = "20" → Console: "Regular: $800, Overtime: $150, Total: $950"
// In: hours = "35", rate = "15" → Console: "Regular: $525, Overtime: $0, Total: $525"
// In: hours = "50", rate = "25" → Console: "Regular: $1000, Overtime: $375, Total: $1375"

// var hours = Number(prompt('Enter hours worked:'));
// var rate = Number(prompt('Enter hourly rate:'));

// var regular;
// var overtime;
// var total;

// if (hours > 40) {
//     regular = 40 * rate;

//     var overtimeHours = hours - 40;
//     overtime = overtimeHours * rate * 1.5;

// } else {
//     regular = hours * rate;
//     overtime = 0;
// }

// total = regular + overtime;

// console.log(`Regular: $${regular}, Overtime: $${overtime}, Total: $${total}`);

// 15. BMI Calculator Easy
// BMI Calculator: get weight(kg) and height(m), calculate BMI, categorize. Categories: Underweight(<18.5), Normal(18.5-24.9), Overweight(25-
// 29.9), Obese(30+)
// Concepts: prompt() · Number() · division · arithmetic · if-else ladder · formatting
// EXAMPLES
// In: weight = "70", height = "1.75" → Console: "BMI: 22.86 - Normal weight"
// In: weight = "90", height = "1.80" → Console: "BMI: 27.78 - Overweight"
// In: weight = "55", height = "1.70" → Console: "BMI: 19.03 - Normal weight"

// var weight = Number(prompt('Enter your weight in kg:'));
// var height = Number(prompt('Enter your height in meters:'));

// var bmi = weight / (height * height);

// var category;

// if (bmi < 18.5) {
//     category = 'Underweight';
// }
// else if (bmi < 25) {
//     category = 'Normal weight';
// }
// else if (bmi < 30) {
//     category = 'Overweight';
// }
// else {
//     category = 'Obese';
// }

// console.log(`BMI: ${bmi} - ${category}`);

// 16. Shopping Cart Total Intermediate
// Get purchase amount, calculate tax (10%), discount if > $100 (5% off), final price
// Concepts: prompt() · Number() · arithmetic · if statement · multiple calculations
// EXAMPLES
// In: amount = "120" → Console: "Subtotal: $120, Tax: $12, Discount: $6, Final: $126"
// In: amount = "80" → Console: "Subtotal: $80, Tax: $8, Discount: $0, Final: $88"
// In: amount = "200" → Console: "Subtotal: $200, Tax: $20, Discount: $10, Final: $210"

// var amount = Number(prompt('Enter the amount'));
// var tax = 0.1;
// var discount = 0.05;
// var final = 0;

// if(amount >=1000 100){

// final = amount + (amount*tax) -(amount*discount)

// }
// else{

// final = amount + (amount*tax)

// }

// document.querySelector('.try').textContent = final

// 17. ATM Simulator Easy
// Create a simple ATM: get operation (1:Balance, 2:Withdraw, 3:Deposit) and amount, process it
// Concepts: prompt() · Number() · switch statement · arithmetic operators · variables
// EXAMPLES
// In: operation = "2", amount = "100", currentBalance = "500" → Console: "Withdrew $100. New balance: $400"
// In: operation = "3", amount = "200", currentBalance = "500" → Console: "Deposited $200. New balance: $700"
// In: operation = "1", currentBalance = "500" → Console: "Your balance is: $500"

// let currentBalance = Number(prompt('Enter your current balance:'));

// var operation = Number(
//   prompt('Choose operation:1: Balance2: Withdraw3: Deposit')
// );

// let amount;

// switch (operation) {

//   case 1:
//     console.log(`Your balance is: $${currentBalance}`);
//     break;

//   case 2:
//     amount = Number(prompt('Enter withdrawal amount:'));

//     if (amount > 0 && amount <= currentBalance) {
//       currentBalance -= amount;

//       console.log(`Withdrew $${amount}. New balance: $${currentBalance}`);
//     } else {
//       console.log('Invalid amount or insufficient balance!');
//     }
//     break;

//   case 3:
//     amount = Number(prompt('Enter deposit amount:'));

//     if (amount > 0) {
//       currentBalance += amount;

//       console.log(`Deposited $${amount}. New balance: $${currentBalance}`);
//     } else {
//       console.log('Invalid deposit amount!');
//     }
//     break;

// }

// 18. FizzBuzz Easy
// Print numbers 1-100, but for multiples of 3 print 'Fizz', for 5 print 'Buzz', for both print 'FizzBuzz'
// Concepts: for loop · modulus operator · if-else statements · string concatenation · console.log()
// EXAMPLES
// In: N/A → Console: 1 2 Fizz 4 Buzz Fizz 7 8 Fizz Buzz 11 Fizz 13 14 FizzBuzz ...

// for (var i = 0; i <= 100; i++) {
//   if (i % 3 === 0 && i % 5 == 0) {
//     console.log("FizzBuzz");
//   } else if (i % 3 === 0) {
//     console.log("Fizz");
//   } else if (i % 5 === 0) {
//     console.log("Buzz");
//   } else {
//     console.log(i);
//   }
// }



// 19. Star Pattern Printer Hard
// The Left Triangular Star Pattern involves printing a series of stars in a left-aligned triangular shape. As you progress through the pattern, the
// number of stars per line increases incrementally, forming a triangular structure.
// Concepts: prompt() · Number() · nested for loops · string concatenation · pattern logic
// EXAMPLES
// In: rows = "5"
// Console:
// *
// **
// ***
// ****
// *****


// var number = Number(prompt('Enter a number'))
// for(var i=0;i<=number;i++){
// var x = '*'.repeat(i)
//     console.log(x)
// }




// 20. Sum of Digits Medium
// Get a number from the user and add up all of its digits.
// Use a loop to take the digits one by one, convert each to a number, keep a running total, then display the sum.
// Concepts: prompt() ∙ strings ∙ Number() ∙ for loop ∙ arithmetic operators ∙ console.log()
// EXAMPLES
// In: num = "123" → Console: "Sum of digits: 6"
// In: num = "4097" → Console: "Sum of digits: 20"
// In: num = "5" → Console: "Sum of digits: 5"



// var num = prompt('Enter a number')

// var sum = 0;
// for(var i =0; i<num.length;i++){
//     sum += Number(num[i])
// }
// console.log(`Sum of digits: ${sum}`);