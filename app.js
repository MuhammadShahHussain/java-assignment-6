// 1. empty multidimensional array (array of arrays)
var multi = [[]]; // one empty inner array
console.log(multi);
// 2. 3x3 matrix example
var matrix = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];
console.log(matrix);
// 3. counting 1 to 10
for (var i = 1; i <= 10; i++) {
  console.log(i);
}
// 4. multiplication table (use prompt)
var num = prompt("Enter table number (e.g. 5):");
var len = prompt("Enter table length (e.g. 10):");
num = Number(num);
len = Number(len);
if (!isNaN(num) && !isNaN(len) && len > 0) {
  console.log("Multiplication table of " + num + " (length " + len + "):");
  for (var i = 1; i <= len; i++) {
    console.log(num + " x " + i + " = " + (num * i));
  }
} else {
  console.log("Invalid input. Please enter numbers.");
}
// 5. print fruits
var fruits = ["apple", "banana", "mango", "orange", "strawberry"];
for (var i = 0; i < fruits.length; i++) {
  console.log("Element at index " + i + " is " + fruits[i]);
}
// 6a. Counting 1..15
var count = [];
for (var i = 1; i <= 15; i++) count.push(i);
console.log("Counting: " + count.join(", "));

// 6b. Reverse counting 10..1
var rev = [];
for (var i = 10; i >= 1; i--) rev.push(i);
console.log("Reverse counting: " + rev.join(", "));

// 6c. Even numbers 0..20
var even = [];
for (var i = 0; i <= 20; i += 2) even.push(i);
console.log("Even: " + even.join(", "));

// 6d. Odd numbers 1..19
var odd = [];
for (var i = 1; i < 20; i += 2) odd.push(i);
console.log("Odd: " + odd.join(", "));

// 6e. Series: 2k, 4k, ... 20k
var series = [];
for (var i = 2; i <= 20; i += 2) series.push(i + "k");
console.log("Series: " + series.join(", "));
// 7. search in array
var A = ["cake", "apple pie", "cookie", "chips", "patties"];
var item = prompt("Welcome! What do you want to search for?");
if (item !== null) {
  var found = false;
  var foundIndex = -1;
  var lower = item.trim().toLowerCase();
  for (var i = 0; i < A.length; i++) {
    if (A[i].toLowerCase() === lower) {
      found = true;
      foundIndex = i;
      break;
    }
  }
  if (found) {
    alert(item + " is available at index " + foundIndex + " in our bakery.");
  } else {
    alert("We are sorry. " + item + " is not available in our bakery.");
  }
}
// 8. largest number
var arr = [24, 53, 78, 91, 12];
var largest = arr[0];
for (var i = 1; i < arr.length; i++) {
  if (arr[i] > largest) largest = arr[i];
}
console.log("The largest number is " + largest);
// 9. smallest number
var arr2 = [24, 53, 78, 91, 12];
var smallest = arr2[0];
for (var i = 1; i < arr2.length; i++) {
  if (arr2[i] < smallest) smallest = arr2[i];
}
console.log("The smallest number is " + smallest);
// 10. multiples of 5 from 1 to 100
var mult5 = [];
for (var i = 5; i <= 100; i += 5) {
  mult5.push(i);
}
console.log("Multiples of 5: " + mult5.join(", "));
