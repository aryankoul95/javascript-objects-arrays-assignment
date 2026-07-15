// Task 1: Create a Student Object
let student = {
  name: "Raghu",
  age: 27,
  phoneNumber: 9089809090,
  course: "JavaScript",
  isPlaced: false,
};
console.log("Task 1");
console.log(student);

// Task 2: Access Object Properties

console.log("Task 2");
console.log(student.name);
console.log(student.age);
console.log(student["course"]);
console.log(student["phoneNumber"]);

// Task 3: Update Object Properties
console.log("Task 3");
console.log("Before Update");
console.log(student);
student.age = 28;
student.course = "React JS";
student.isPlaced = true;
console.log("After Update");
console.log(student);

// Task 4: Add New Properties
console.log("Task 4");
student.rollNumber = 101;
student.city = "Jammu";
student.email = "raghu@gmail.com";
console.log(student);

// Task 5: Delete a Property
console.log("Task 5");
delete student.phoneNumber;
console.log(student);

// Task 6: Nested Object
console.log("Task 6");
let employee = {
  name: "Rahul",
  age: 30,
  department: "Development",
  address: {
    city: "Hyderabad",
    state: "Telangana",
    pincode: 500032,
  },
};
console.log(employee.name);
console.log(employee.address);
console.log(employee.address.city);
console.log(employee.address.pincode);

// Task 7: Duplicate Object Keys
console.log("Task 7");
let person = {
  name: "Rahul",
  city: "Hyderabad",
  pincode: 500032,
  city: "Jammu",
};
console.log(person);
// Task 8: Basic Array Operations

console.log("Task 8");
let scores = [100, 50, 40];
console.log(scores);
scores.push(400);
console.log(scores);
scores.unshift(500);
console.log(scores);
scores.pop();
console.log(scores);
scores.shift();
console.log(scores);

// Task 9: City Array

console.log("Task 9");
let cities = ["Jammu", "Delhi", "Mumbai", "Pune", "Hyderabad"];
console.log(cities[0]);
console.log(cities[cities.length - 1]);
cities.push("Chennai");
cities.unshift("Bangalore");
cities.pop();
cities.shift();
console.log(cities);

// Task 10: Array of Student Objects
console.log("Task 10");
let students = [
  {
    name: "Rahul",
    age: 25,
    course: "JavaScript",
  },
  {
    name: "Raghu",
    age: 30,
    course: "Python",
  },
  {
    name: "Ravi",
    age: 45,
    course: "Java",
  },
  {
    name: "Sai",
    age: 20,
    course: "React",
  },
  {
    name: "Asha",
    age: 22,
    course: "Node JS",
  },
];
console.log(students[0]);
console.log(students[0].name);
console.log(students[1].age);
console.log(students[students.length - 1].course);

// Task 11: Print Students Using forEach()
console.log("Task 11");
students.forEach(function (student) {
  console.log(student);
});
students.forEach(function (student) {
  console.log(student.name);
});

// Task 12: Print Student Details
console.log("Task 12");
students.forEach(function (student) {
  console.log(
    student.name +
      " is " +
      student.age +
      " years old and learning " +
      student.course,
  );
});

// Task 13: Filter Even Numbers

console.log("Task 13");
let numbers = [10, 33, 4, 6, 7, 12, 19, 20];
let evenNumbers = numbers.filter(function (number) {
  return number % 2 === 0;
});
console.log(evenNumbers);

// Task 14: Filter Numbers Greater Than 100
console.log("Task 14");
let points = [15, 100, 43, 54, 634, 2365, 463, 2412, 676];
let greaterThan100 = points.filter(function (point) {
  return point > 100;
});
console.log(greaterThan100);

// Task 15: Filter Students by Age

console.log("Task 15");
let ageStudents = [
  { name: "Rahul", age: 25 },
  { name: "Raghu", age: 30 },
  { name: "Ravi", age: 45 },
  { name: "Sai", age: 18 },
  { name: "Asha", age: 27 },
];
let filteredStudents = ageStudents.filter(function (student) {
  return student.age > 25;
});
filteredStudents.forEach(function (student) {
  console.log(student.name);
});

// Task 16: Filter Products by Category

console.log("Task 16");
let products = [
  { name: "Laptop", category: "Electronics" },
  { name: "US POLO", category: "Clothing" },
  { name: "Mobile", category: "Electronics" },
  { name: "Gold", category: "Jewellery" },
  { name: "Earphones", category: "Electronics" },
];
let electronics = products.filter(function (product) {
  return product.category === "Electronics";
});
console.log(electronics);
electronics.forEach(function (product) {
  console.log(product.name);
});

// Task 17: Filter Products by Price

console.log("Task 17");
let productsPrice = [
  { name: "Laptop", price: 60000 },
  { name: "Mouse", price: 800 },
  { name: "Keyboard", price: 1500 },
  { name: "Monitor", price: 12000 },
  { name: "Earphones", price: 2000 },
];
let cheapProducts = productsPrice.filter(function (product) {
  return product.price < 5000;
});
cheapProducts.forEach(function (product) {
  console.log(product.name, product.price);
});

// Main Challenge
console.log("Main Challenge");
let collegeStudents = [
  {
    rollNumber: 101,
    name: "Asha",
    age: 20,
    course: "JavaScript",
    marks: 85,
    isPlaced: true,
    address: {
      city: "Hyderabad",
      pincode: 500032,
    },
  },
  {
    rollNumber: 102,
    name: "Rahul",
    age: 21,
    course: "Python",
    marks: 38,
    isPlaced: false,
    address: {
      city: "Delhi",
      pincode: 110001,
    },
  },
  {
    rollNumber: 103,
    name: "Ravi",
    age: 22,
    course: "JavaScript",
    marks: 78,
    isPlaced: true,
    address: {
      city: "Hyderabad",
      pincode: 500033,
    },
  },
  {
    rollNumber: 104,
    name: "Sai",
    age: 20,
    course: "React",
    marks: 55,
    isPlaced: false,
    address: {
      city: "Chennai",
      pincode: 600001,
    },
  },
  {
    rollNumber: 105,
    name: "Aman",
    age: 23,
    course: "Java",
    marks: 92,
    isPlaced: true,
    address: {
      city: "Jammu",
      pincode: 180001,
    },
  },
  {
    rollNumber: 106,
    name: "Riya",
    age: 19,
    course: "JavaScript",
    marks: 34,
    isPlaced: false,
    address: {
      city: "Hyderabad",
      pincode: 500034,
    },
  },
];
// 1
collegeStudents.forEach(function (student) {
  console.log(student);
});
// 2
collegeStudents.forEach(function (student) {
  console.log(student.name, student.course);
});
// 3
let marks40 = collegeStudents.filter(function (student) {
  return student.marks >= 40;
});
marks40.forEach(function (student) {
  console.log(student.name);
});
// 4
let marks75 = collegeStudents.filter(function (student) {
  return student.marks > 75;
});
marks75.forEach(function (student) {
  console.log(student.name);
});
// 5
let jsStudents = collegeStudents.filter(function (student) {
  return student.course === "JavaScript";
});
jsStudents.forEach(function (student) {
  console.log(student.name);
});
// 6
let placedStudents = collegeStudents.filter(function (student) {
  return student.isPlaced === true;
});
placedStudents.forEach(function (student) {
  console.log(student.name);
});
// 7
let hyderabadStudents = collegeStudents.filter(function (student) {
  return student.address.city === "Hyderabad";
});
hyderabadStudents.forEach(function (student) {
  console.log(student.name);
});
// Bonus Challenge
console.log("Bonus Challenge");
let inventory = [
  {
    id: 1,
    name: "Laptop",
    category: "Electronics",
    price: 60000,
    inStock: true,
  },
  { id: 2, name: "Mouse", category: "Electronics", price: 800, inStock: true },
  { id: 3, name: "Shirt", category: "Clothing", price: 1200, inStock: false },
  {
    id: 4,
    name: "Keyboard",
    category: "Electronics",
    price: 2000,
    inStock: true,
  },
  { id: 5, name: "Ring", category: "Jewellery", price: 20000, inStock: true },
  { id: 6, name: "Book", category: "Education", price: 600, inStock: false },
];
inventory.push({
  id: 7,
  name: "Monitor",
  category: "Electronics",
  price: 15000,
  inStock: true,
});
inventory.unshift({
  id: 0,
  name: "Pen",
  category: "Stationery",
  price: 20,
  inStock: true,
});
inventory.pop();
inventory.shift();
inventory.forEach(function (product) {
  console.log(product);
});
let electronicProducts = inventory.filter(function (product) {
  return product.category === "Electronics";
});
electronicProducts.forEach(function (product) {
  console.log(product.name);
});
let below10000 = inventory.filter(function (product) {
  return product.price < 10000;
});
below10000.forEach(function (product) {
  console.log(product.name);
});
let availableProducts = inventory.filter(function (product) {
  return product.inStock === true;
});
availableProducts.forEach(function (product) {
  console.log(product.name);
});
