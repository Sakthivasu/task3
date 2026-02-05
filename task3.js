TASK – 3
//Part 1 – Logical & Ternary Operator

//Q1: Check whether a number is between 10 and 50 using logical AND.
//Input: let num = 25
//Output: "Valid Number" or "Invalid Number"

let num = 25;

let result = (num > 10 && num < 50) ? "Valid Number" : "Invalid Number";
console.log(result);
//Explanation:
//The condition num > 10 && num < 50 checks if num is greater than 10 AND less than 50.
//If both conditions are true, it returns "Valid Number"; otherwise, it returns "Invalid Number".


//Q2: Check if a user is eligible to log in.
//Condition:
//username must be "admin"
//password must be "1234"
//Use logical AND.

let username = "admin";
let password = "1234";

if (username === "admin" && password === "1234") {
  console.log("Login Successful");
} else {
  console.log("Invalid Credentials");
}
//Explanation:
//The condition checks if both username and password match the required values.
//If both are true, it logs "Login Successful"; otherwise, it logs "Invalid Credentials".



//Q3: Using ternary operator:
//Check if a number is even or odd.

let n = 10;

let ans = (n % 2 === 0) ? "Even" : "Odd";
console.log(ans);
//Explanation:
//n % 2 === 0 checks if the remainder when n is divided by 2 is zero.
//If true, the number is even; otherwise, it's odd.


// Q4: What is the output?
// console.log((10 === "10") || (5 > 2) && !(3 < 1));
// Explain step by step.

OUTPUT: true
//Explanation:
//10 === "10"  --> false (strict equality checks both value and type)
//5 > 2        --> true
//3 < 1        --> false, so !(3 < 1) becomes true
//false || true && true 
//true && true  --> true
//false || true  --> true
//Final output is true.

//Part 2 Type Conversion

// Q5: Find the output and explain:

console.log("5" + 2);
OUTPUT:52

console.log("5" - 2);
OUTPUT: 3

console.log("5" * 2);
OUTPUT: 10

console.log("5" / 2);
OUTPUT: 2.5

//Explanation:
//only the + operator concatenates when one operand is a string.
//The other operators (-, *, /) convert the string to a number for arithmetic operations.

// Q6: Convert the following using explicit conversion:
// let value = "100";
// - Convert to Number
// - Convert to Boolean
let value = "100";

let numValue = Number(value);
console.log(numValue); // Output: 100

let boolValue = Boolean(value);
console.log(boolValue); // Output: true (non-empty string is true)
//Explanation:
//Number("100") converts the string "100" to the numeric value 100.
//Boolean("100") converts the non-empty string to true, as all non-empty strings are truthy in JavaScript.


// Q7: What will be the output?
console.log(Boolean(""));
console.log(Boolean(" "));
console.log(Boolean(0));
console.log(Boolean([]));
// Explain why.

OUTPUT:
false       
true
false
true
//Explanation:
//Boolean("") is false because an empty string is false.
//Boolean(" ") is true because a string with a space is non-empty and thus true.
//Boolean(0) is false because 0 is a false value.
//Boolean([]) is true because an empty array is an object, and all objects are truthy in JavaScript.


// Part 3 – Conditional Statements

// Q8: Write a program:
// If marks >= 90 --> Grade A
// If marks >= 75 --> Grade B
// If marks >= 50 --> Grade C
// Else --> Fail
// Use if else if.
let marks = 82;

if (marks >= 90) {  
    console.log("Grade A");
}   
else if (marks >= 75) {  
    console.log("Grade B");
}
else if (marks >= 50) {  
    console.log("Grade C");
}
else {  
    console.log("Fail");
}

//OUTPUT: Grade B


// Q9: Traffic Signal Program using switch case:
// "red" --> Stop
// "yellow" --> Ready
// "green" --> Go
// Default --> Invalid Signal

let signal = "yellow";

switch (signal) {   
    case "red":
        console.log("Stop");
        break;
    case "yellow":
        console.log("Ready");
        break;
    case "green":
        console.log("Go");
        break;
    default:
        console.log("Invalid Signal");
}

//OUTPUT: Ready

// Q10 (Nested If): Check eligibility:
// Age >= 18
// Height >= 160
// Weight >= 50
// If all true --> "Selected"
// Else --> show which condition failed.

let age = 20;
let height = 170;
let weight = 55;
if (age >= 18) {
    if (height <= 160) {
        if (weight >= 50) { 
            console.log("Selected");
        } else {
            console.log("Weight condition failed");
        }   
    } else {
        console.log("Height condition failed");
    }
} else {
    console.log("Age condition failed");
}

//OUTPUT: Height condition failed


// Part 4 – Loops

// Q11: Print numbers from 1 to 20 using for loop.

for (let i = 1; i <= 20; i++) {
    console.log(i);
}

//OUTPUT: 1 to 20 printed line by line


// Q12: Print only odd numbers from 1 to 20.

for (let i = 1; i <= 20; i++) {
    if (i % 2 !== 0) {   // OR if (i % 2 === 1)
        console.log(i);
    }
}
//OUTPUT: 1,3,5,7,9,11,13,15,17,19 printed line by line


// Q13: Using while loop:
// Print numbers from 10 to 1.

let j = 10;
while (j >= 1) {
    console.log(j);
    j--;
}

//OUTPUT: 10 to 1 printed line by line

// Q14: Using do-while loop:
// Print numbers from 1 to 5.

let k = 1;
do {
    console.log(k);
    k++;
} while (k <= 5); 

//OUTPUT: 1 to 5 printed line by line


// Q15: Using for-of loop:
// Print each character from:
// let word = "STACKLY"

let word = "STACKLY";
for (let char of word) {
    console.log(char);
}   

//OUTPUT: S T A C K L Y printed line by line


//Q16: Using for-in loop:
//Print both key and value from:

let student = {
name: "Arun",
course: "MERN",
duration: "6 months"
}
for (let key in student) {
    console.log(key + ": " + student[key]);
}

//OUTPUT:
//name: Arun
//course: MERN
//duration: 6 months

// Real-Time Questions

// RT-1: Login System
// If username = "admin" AND password = "1234" --> "Login Success"
// Else --> "Invalid Credentials"
// Use logical operator + ternary.

let user = "admin";
let pass = "1234";

let loginResult = (user === "admin" && pass === "1234") ? "Login Success" : "Invalid Credentials";
console.log(loginResult);

//OUTPUT: Login Success

// RT-2: Salary Bonus System
// If employee salary > 50000 AND experience > 3 years
// --> Eligible for bonus
// Else --> Not eligible

let salary = 40000;
let experience = 4;
let bonusEligibility = (salary > 50000 && experience > 3) ? "Eligible for bonus" : "Not eligible";
console.log(bonusEligibility);

//OUTPUT: Not eligible

// RT-3: Shopping Discount
// If cart amount:
// >= 5000 --> 20% discount
// >= 2000 --> 10% discount
// < 2000 --> No discount
// Use if-else if.

let cartAmount = 3500;
if (cartAmount >= 5000) {
    console.log("20% discount");    
} else if (cartAmount >= 2000) {
    console.log("10% discount");
} else {
    console.log("No discount");
}

//OUTPUT: 10% discount

// RT-4: Even/Odd Counter
// Count how many even numbers between 1 to 50.

let evenCount = 0;
for (let i = 1; i <= 50; i++) {
    if (i % 2 === 0) {  
        evenCount++;
    }
}
console.log("Total even numbers between 1 to 50: " + evenCount);

//OUTPUT: Total even numbers between 1 to 50: 25

// RT-5: Dynamic Greeting System
// If hour between:
// 1–6 --> Good Morning
// 7–12 --> Morning
// 13–16 --> Good Afternoon
// 17–19 --> Good Evening
// Else --> Good Night

let hour = 14;
if (hour >= 1 && hour <= 6) {
    console.log("Good Morning");    
} else if (hour >= 7 && hour <= 12) {
    console.log("Morning");
} else if (hour >= 13 && hour <= 16) {
    console.log("Good Afternoon");
} else if (hour >= 17 && hour <= 19) {
    console.log("Good Evening");
} else {
    console.log("Good Night");
}

//OUTPUT: Good Afternoon