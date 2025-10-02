// JS_Assignment_Code.js
// Clean, runnable code that matches the THEORY explanations.

// --------------------
// Q1 — Examples
// --------------------

// 1a) Object
let person = {
  name: "Helen",
  age: 30,
  job: "Developer",
};
console.log(person.name); // "Helen"

// 1b) Array
let fruits = ["apple", "banana", "orange"];
console.log(fruits[0]);   // "apple"
fruits.push("mango");
fruits.shift();
console.log(fruits);      // ["banana", "orange", "mango"]

// 1c) Parameter vs Argument
function add(a, b) {
  return a + b;
}
let addResult = add(2, 3);
console.log(addResult);   // 5

// 1d) Function
function greet(name) {
  return "Hello, " + name + "!";
}
console.log(greet("World")); // "Hello, World!"

// 1e) Class
class Animal {
  constructor(name) {
    this.name = name;
  }
  speak() {
    console.log(this.name + " makes a sound");
  }
}
const cat = new Animal("Misty");
cat.speak(); // "Misty makes a sound"

// 1f) Method
const calculator = {
  add(x, y) {
    return x + y;
  },
};
console.log(calculator.add(5, 7)); // 12

// --------------------
// Q2 — Function Types
// --------------------

// a) Function Declaration
function multiply(x, y) {
  return x * y;
}
console.log(multiply(3, 4)); // 12

// b) Function Expression
const divide = function (x, y) {
  return x / y;
};
console.log(divide(10, 2)); // 5

// c) Arrow Function
const square = (n) => n * n;
console.log(square(5)); // 25

// d) Anonymous Function (inside setTimeout)
setTimeout(function () {
  console.log("This ran later");
}, 0);

// --------------------
// Q3 — Practical Tasks
// --------------------

// 1) Car object with start()
const car = {
  brand: "Toyota",
  model: "Camry",
  year: 2020,
  start() {
    console.log("Car started");
  },
};
car.start(); // "Car started"

// 2) Fruits array operations
let fruits2 = ["apple", "banana", "orange"];
console.log(fruits2[0]); // "apple"
fruits2.push("mango");
fruits2.shift();
console.log(fruits2);    // ["banana", "orange", "mango"]

// 3) Sum function with parameters and arguments
function sum(a, b) {
  return a + b;
}
const result = sum(10, 15);
console.log(result); // 25

// 4) Student class with introduce()
class Student {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  introduce() {
    console.log(`Hi, I am ${this.name} and I am ${this.age} years old`);
  }
}
const s1 = new Student("Aisha", 18);
const s2 = new Student("Ben", 20);
s1.introduce(); // Hi, I am Aisha and I am 18 years old
s2.introduce(); // Hi, I am Ben and I am 20 years old

// 5) Demonstrate all function types (already demonstrated above)
