1. Introduction

JavaScript is a lightweight, interpreted programming language used to make web pages interactive. It runs in browsers and is also widely used in backend development with Node.js.

2. Variables

Variables are used to store data.

var → Function-scoped (old, avoid using).

let → Block-scoped, value can change.

const → Block-scoped, value cannot be reassigned.

let name = "Subasri";
const age = 22;

3. Data Types
Primitive Types:

Number → let x = 10;

BigInt → For very large integers → let big = 12345678901234567890n;

String → let s = "Hello";

Boolean → let flag = true;

Undefined → let a;

Null → let b = null;

Symbol → Unique identifier

Non-Primitive Types:

Object → let person = { name: "John", age: 25 };

Array → let colors = ["red", "green"];

Function → function greet() { console.log("Hi"); }

4. Operators
🔹 Arithmetic Operators
let a = 10, b = 3;
console.log(a + b); // 13
console.log(a - b); // 7
console.log(a * b); // 30
console.log(a / b); // 3.33
console.log(a % b); // 1
console.log(a ** b); // 1000

🔹 Assignment Operators
let x = 5;
x += 3; // 8
x -= 2; // 6
x *= 2; // 12
x /= 3; // 4

🔹 Comparison Operators
console.log(5 == "5");  // true (loose equality)
console.log(5 === "5"); // false (strict equality)
console.log(5 != 4);    // true
console.log(5 > 2);     // true

🔹 Logical Operators
console.log(true && false); // false
console.log(true || false); // true
console.log(!true);         // false

🔹 Bitwise Operators
console.log(5 & 1); // 1 (AND)
console.log(5 | 1); // 5 (OR)
console.log(5 ^ 1); // 4 (XOR)
console.log(~5);    // -6 (NOT)
console.log(5 << 1);// 10 (Left shift)
console.log(5 >> 1);// 2 (Right shift)

🔹 Ternary Operator

Shorthand for if...else.

let age = 20;
let status = (age >= 18) ? "Adult" : "Minor";
console.log(status);

5. Control Flow
if Statement
let age = 18;
if (age >= 18) {
  console.log("Adult");
}

if...else Statement
let age = 16;
if (age >= 18) {
  console.log("Adult");
} else {
  console.log("Minor");
}

if...else if...else Statement
let marks = 80;
if (marks >= 90) {
  console.log("Grade A");
} else if (marks >= 75) {
  console.log("Grade B");
} else {
  console.log("Grade C");
}

switch Statement
let day = 3;
switch(day) {
  case 1: console.log("Monday"); break;
  case 2: console.log("Tuesday"); break;
  case 3: console.log("Wednesday"); break;
  default: console.log("Invalid Day");
}

Conditional (Ternary)
let num = 10;
let result = (num % 2 === 0) ? "Even" : "Odd";
console.log(result);

✅ Summary

Variables: let, const, var

Data Types: Number, BigInt, String, Boolean, Object, Array, etc.

Operators: Arithmetic, Assignment, Comparison, Logical, Bitwise, Ternary

Control Flow: if, else if, else, switch, ternary
