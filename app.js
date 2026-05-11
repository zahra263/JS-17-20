// p1 //

let emptyMatrix = []; 
emptyMatrix.push([]); 
emptyMatrix.push([]); 

// p2 //

let matrix = [
    [0, 1, 2, 3],
    [1, 0, 1, 2],
    [2, 1, 0, 1]
];
console.log(matrix);
document.write(matrix[0][0] + "<br>"); 
document.write(matrix[1][3] + "<br>"); 
document.write(matrix[2][2] + "<br>"); 

// p3 //

 for(let count = 1; count <= 10; count ++){
document.writeln(count + "<br>");
  }
  // p4 //

let table = +prompt('Enter a number');
let start = +prompt('Enter starting number');
let end = +prompt('Enter ending number');

for(let i = start; i <= end; i++){
    document.write(`${table} X ${i} = ${table * i}<br>`);
}

// p5 //

let fruits = ["apple", "banana", "mango", "orange", "strawberry"];

for (let i = 0; i < fruits.length; i++) {
    document.write(fruits[i] + "<br>");
}
// p6 //

// a. 
document.write(" Counting:</b> ");
for (let i = 1; i <= 15; i++) {
    document.write(i);
    if (i < 15) document.write(", ");
}
document.write("<br><br>");

// b.
document.write(" Reverse counting:</b> ");
for (let i = 10; i >= 1; i--) {
    document.write(i);
    if (i > 1) document.write(", ");
}
document.write("<br><br>");

// c. 
document.write(" Even:</b> ");
for (let i = 0; i <= 20; i += 2) {
    document.write(i);
    if (i < 20) document.write(", ");
}
document.write("<br><br>");

// d
document.write(" Odd:</b> ");
for (let i = 1; i <= 19; i += 2) {
    document.write(i);
    if (i < 19) document.write(", ");
}
document.write("<br><br>");
// e
document.write(" Series:</b> ");
for (let i = 2; i <= 20; i += 2) {
    document.write(i + "k");
    if (i < 20) document.write(", ");
} 
// p7 //

let A = ["cake", "apple pie", "cookie", "chips", "patties"];

let userInput = prompt("Welcome to ABC Bakery. What do you want to order?");
userInput = userInput.toLowerCase(); 
let found = false;

for (let i = 0; i < A.length; i++) {
    if (A[i].toLowerCase() === userInput) {
        found = true;
        break; 
    }
}

if (found) {
    document.write(userInput + " is <b>available</b> at index " + A.indexOf(userInput) + " in our bakery");
} else {
    document.write("We are sorry. " + userInput + " is <b>not available</b> in our bakery");
}
// p8 //
let A = [24, 53, 78, 91, 12];
let largest = Math.max(...A);
document.write("The largest number is " + largest);
// p9 //
let A = [24, 53, 78, 91, 12];
let smallest = Math.min(...A);
document.write("The smallest number is " + smallest);
// p10 //

for (let i = 5; i <= 100; i += 5) {
    document.write(i);
    if (i < 100) {
        document.write(", ");
    }
}