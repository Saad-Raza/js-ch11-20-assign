window.onload = function() {
  
  // JavaScript Assignment Chapters 11 to 20

  // 1. Comparison Operators

  // Part 1: Comparison using ==
  let num1 = 5;
  let num2 = 5;

  if (num1 == num2) {
    alert("Both numbers are equal");
  } else {
    alert("Numbers are not equal");
  }

  // Part 2: Age verification using >=
  let age = 20;

  if (age >= 18) {
    alert("Eligible");
  } else {
    alert("Not Eligible");
  }

  // 2. If-Else & Nested Conditions

  // Part 1: Grading System
  let marks = prompt("Enter your marks:");
  marks = Number(marks);

  if (marks >= 80) {
    alert("Grade: Aa");
  } else if (marks >= 60) {
    alert("Grade: Bb");
  } else if (marks >= 40) {
    alert("Grade: Cc");
  } else {
    alert("Grade: Faild");
  }

  // Part 2: Score Evaluation
  let score = prompt("Enter your score:");
  score = Number(score);

  if (score > 90) {
    alert("Excellent");
  } else if (score >= 70 && score <= 90) {
    alert("Good");
  } else {
    alert("Needs Improvement");
  }

  // 3. Arrays

  // Initialize an array with five fruits
  let fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"];

  // Print the first and last elements to the console
  console.log("First fruit:", fruits[0]);                  // Apple
  console.log("Last fruit:", fruits[fruits.length - 1]);   // Grapes

  // 4. Adding, Removing, Inserting, Extracting Elements

  // Reassign fruits array before manipulations
  fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"];

  // 1. Append a new element
  fruits.push("Pineapple");
  console.log("After push:", fruits);

  // 2. Remove the last element
  fruits.pop();
  console.log("After pop:", fruits);

  // 3. Add to beginning
  fruits.unshift("Strawberry");
  console.log("After unshift:", fruits);

  // 4. Remove from beginning
  fruits.shift();
  console.log("After shift:", fruits);

  // 5. Insert in the middle (at index 2)
  fruits.splice(2, 0, "Kiwi");
  console.log("After inserting at midpoint:", fruits);

  // 6. Extract a specific element ("Mango") into new array
  let mangoIndex = fruits.indexOf("Mango");
  let newArray = fruits.slice(mangoIndex, mangoIndex + 1);

  console.log("Original array:", fruits);
  console.log("New array with extracted element:", newArray);

  // 5. For Loops

  // Part 1: Inverse Multiplication Table of 5
  for (let i = 10; i >= 1; i--) {
    console.log(5 * i);
  }

  // Part 2: Flag to check if number exists in array
  let numbers = [2, 4, 6, 7, 9];
  let flag = false;

  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] === 7) {
      flag = true;
      console.log("Found");
      break;
    }
  }

  if (!flag) {
    console.log("Not Found");
  }

  // Part 3: Stop loop when number 5 is found
  let nums = [1, 2, 3, 4, 5, 6, 7];

  for (let i = 0; i < nums.length; i++) {
    if (nums[i] === 5) {
      console.log("Number 5 detected. Stopping loop.");
      break;
    }

    console.log("Checking number:", nums[i]);
  }
};
