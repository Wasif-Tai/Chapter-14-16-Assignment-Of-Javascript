// // Q1
// var studentNames = [];

// Q2
// var studentNames = new Array();

// Q3
// var stringsArray = ["Wasif Tai", "Ayaz", "ayan", "aan"];

// Q4
// var numbersArray = [10, 20, 30, 40, 50];

// Q5
// var booleanArray = [true, false, true, false];

// Q6
// var mixedArray = ["aan", 25, true, 3.14, "Pakistan"];

// Q7
// var educationQualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil", "PhD"];

// console.log("Qualifications:");
// for (var i = 0; i < educationQualifications.length; i++) {
//     console.log((i + 1) + ") " + educationQualifications[i] );
// }

// Q8
// var studentNames = ["ar", "wasif", "ayan"];
// var studentScores = [450, 380, 400];
// var totalMarks = 500;

// for (var i = 0; i < studentNames.length; i++) {
//     var percentage = (studentScores[i] / totalMarks) * 100;
//     console.log(
//         "Score of " + studentNames[i] + " is " + studentScores[i] +
//         ". Percentage: " + percentage + "%"
//     );
// }

// Q9
// var colors = ["Red", "Green", "Blue"];
// console.log("Initial Array:", colors);

// // a. Add color to the beginning
// var addStart = prompt("Enter a color to add at the beginning:");
// colors.unshift(addStart);
// console.log("After adding color at beginning:", colors);

// // b. Add color to the end
// var addEnd = prompt("Enter a color to add at the end:");
// colors.push(addEnd);
// console.log("After adding color at end:", colors);

// // c. Add two colors to the beginning
// colors.unshift("Purple", "Yellow");
// console.log("After adding two more colors at beginning:", colors);

// // d. Remove first color
// colors.shift();
// console.log("After deleting first color:", colors);

// // e. Remove last color
// colors.pop();
// console.log("After deleting last color:", colors);

// // f. Add color at user-defined index
// var indexToAdd = parseInt(prompt("Enter the index where you want to add a color:"));
// var colorName = prompt("Enter the color name:");
// colors.splice(indexToAdd, 0, colorName);
// console.log("After adding color at index", indexToAdd, ":", colors);

// // g. Delete color(s) from user-defined index
// var indexToDelete = parseInt(prompt("Enter the index from where you want to delete color(s):"));
// var deleteCount = parseInt(prompt("How many colors do you want to delete?"));
// colors.splice(indexToDelete, deleteCount);
// console.log("After deleting color(s):", colors);

// Q10
// Store student scores in an array
// var studentScores = [320, 450, 210, 390, 500];

// // Sort the array in ascending order
// studentScores.sort(function(a, b) {
//     return a - b;
// });

// // Display the sorted array
// console.log("Student scores in ascending order:", studentScores);

// Q11

// var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];

// var selectedCities = cities.slice(0, 3);

// console.log("Original Cities Array:", cities);
// console.log("Selected Cities Array:", selectedCities);

//Q12
// var arr = ["This ", " is ", " my ", " cat"];

// var singleString = arr.join("");

// console.log(singleString);

//Q13
// var devices = ["Keyboard", "Mouse", "Printer", "Monitor"];

// console.log("FIFO Order:");
//if (devices.length > 0) {
//     console.log(devices.shift());
// }

//Q14
// Create an empty array
// var lifoArray = [];

// // Add values one by one
// lifoArray.push("Keyboard");
// lifoArray.push("Mouse");
// lifoArray.push("Printer");
// lifoArray.push("Monitor");

// // Access and remove values in LIFO order
// console.log("LIFO Order:");
// while (lifoArray.length > 0) {
//     console.log(lifoArray.pop()); // removes the last element
// }

//Q15
// var manufacturers = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];

// console.log("Phone Manufacturers Dropdown:");
// for (var i = 0; i < manufacturers.length; i++) {
//     console.log((i + 1) + ". " + manufacturers[i]);
// }
