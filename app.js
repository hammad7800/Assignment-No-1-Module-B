// Question No 1
// var sub1 = prompt("Enter marks for English");
// var sub2 = prompt("Enter marks for Maths:");

// sub1 = Number(sub1);
// sub2 = Number(sub2);

// if (isNaN(sub1) || isNaN(sub2) || sub1 < 0 || sub1 > 100 || sub2 < 0 || sub2 > 100) {
//     document.write("Error: Please enter valid marks between 0 and 100.");
// } 
// else {

//     if (sub1 < 40 || sub2 < 40) {
//         document.write("Result: Fail"); } 
//     else {

//         var avg = (sub1 + sub2) / 2;

//         document.write("Average Marks: " + avg + "<br>");

//         if (avg >= 75) {
//             document.write("Grade: Excellent<br>");
//         } 
//         else if (avg >= 60) {
//             document.write("Grade: Good<br>");
//         } 
//         else if (avg >= 50) {
//             document.write("Grade: Pass<br>");
//         } 
//         else {
//             document.write("Grade: Fail<br>");
//         }

//         if (sub1 > 85 && sub2 > 85) {
//    document.write("Outstanding Performance");
//         }
//     }
// }


// Question No 2

// var correctUsername = "hammad";
// var correctPassword = "12345";

// var username = prompt("Enter Username:");
// var attempts = 0;

// if (username !== correctUsername) {
//     document.write("Access Denied: Incorrect Username");
// } 
// else {

//     var password;

//     while (attempts < 3) {

//         password = prompt("Enter Password:");

//         if (password === correctPassword) {

//             if (attempts === 0) {
//                 document.write("Login Successful – Welcome Back");
//             } else {
//                 document.write("Login Successful");
//             }
//             break;
//         } 
//         else {
//             attempts++;
            
//             if (attempts >= 3) {
//                 document.write("Too many attempts");
//             } else {
//                 alert("Incorrect Password");
//             }
//         }
//     }
// }

// Question No 3


// var product1 = "laptop";
// var price1 = 60000;

// var product2 = "mobile";
// var price2 = 30000;

// var product3 = "headphones";
// var price3 = 2000;

// var product4 = "mouse";
// var price4 = 1000;

// var userProduct = prompt("Enter product name:").toLowerCase();

// var total = 0;

// if (userProduct === product1) {
//     total = price1;
// } 
// else if (userProduct === product2) {
//     total = price2;
// } 
// else if (userProduct === product3) {
//     total = price3;
// } 
// else if (userProduct === product4) {
//     total = price4;
// } 
// else {
//     document.write("Product not available");
// }

// if (total > 0) {

//     document.write("Original Price: " + total + "<br>");

//     if (total > 4000) {
//         document.write("Premium Product Selected<br>");
//     }

//     var discount = 0;

//     if (total > 5000) {
//         discount = total * 0.15;
//     } 
//     else if (total > 3000) {
//         discount = total * 0.10;
//     }

//     var finalAmount = total - discount;

//     document.write("Discount: " + discount + "<br>");
//     document.write("Final Bill: " + finalAmount);
// }

// Question No 4


// var hours = prompt("Enter working hours:");
// hours = Number(hours);

// if (isNaN(hours) || hours < 0 || hours > 24) {
//     document.write("Error: Please enter valid hours (0 - 24)");
// } 
// else {

//     document.write("Working Hours: " + hours + "<br>");

//     if (hours >= 8) {
//         document.write("Status: Full Working Day<br>");
//     } 
//     else if (hours >= 4) {
//         document.write("Status: Partially Present<br>");
//     } 
//     else {
//         document.write("Status: Absent<br>");
//     }

//     if (hours > 10) {
//         document.write("Overtime Detected");
//     }
// }

// Question No 5

// var password = prompt("Enter your password:");

// if (password.length < 6) {
//     document.write("Weak Password");
// } 
// else {

//     var hasLetter = false;
//     var hasNumber = false;

//     for (var i = 0; i < password.length; i++) {
//         var ch = password[i];

//         if ((ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z')) {
//             hasLetter = true;
//         } 
//         else if (ch >= '0' && ch <= '9') {
//             hasNumber = true;
//         }
//     }

//     if (hasLetter && hasNumber) {
//         document.write("Strong Password<br>");
//     } 
//     else if (hasLetter) {
//         document.write("Medium Password<br>");
//     } 
//     else {
//         document.write("Weak Password<br>");
//     }

//     if (password.includes("123")) {
//         document.write("Avoid common patterns");
//     }
// }

// Question No 6

// var balance = 50000;

// var deposit = prompt("Enter deposit amount:");
// deposit = Number(deposit);

// if ((deposit) || deposit <= 0) {
//     document.write("Error: Please enter a valid positive amount");
// } 
// else {

//     balance = balance + deposit;

//     document.write("Deposit Amount: " + deposit + "<br>");

//     if (deposit > 20000) {
//         document.write("Large Deposit Detected<br>");
//     }

//     if (balance > 100000) {
//         document.write("High Account Balance<br>");
//     }

//     document.write("Updated Balance: " + balance);
// }

// Question No 7

// var totalDays = 30;

// var presentDays = prompt("Enter number of days present:");
// presentDays = Number(presentDays);

// if (isNaN(presentDays) || presentDays < 0 || presentDays > totalDays) {
//     document.write("Error: Please enter valid days (0 - 30)");
// } 
// else {

//     var percentage = (presentDays / totalDays) * 100;

//     document.write("Attendance Percentage: " + percentage + "%<br>");

//     if (percentage >= 75) {
//         document.write("Status: Eligible<br>");
//     } 
//     else if (percentage >= 50) {
//         document.write("Status: Warning<br>");
//     } 
//     else {
//         document.write("Status: Not Eligible<br>");
//     }

//     if (percentage === 100) {
//         document.write("Perfect Attendance");
//     }
// }

// Question No 8

// var brands = ["samsung", "apple", "xiaomi", "infinix"];

// var prices = [60000, 120000, 30000, 18000];

// var userBrand = prompt("Enter mobile brand:").toLowerCase();

// var foundIndex = -1;

// for (var i = 0; i < brands.length; i++) {
//     if (userBrand === brands[i]) {
//         foundIndex = i;
//         break;
//     }
// }

// if (foundIndex === -1) {
//     document.write("Brand not available");
// } 
// else {

//     var price = prices[foundIndex];

//     document.write("Brand: " + userBrand + "<br>");
//     document.write("Price: " + price + "<br>");

//     if (price > 50000) {
//         document.write("High-End Device<br>");
//     } 
//     else if (price >= 20000) {
//         document.write("Mid-Range Device<br>");
//     } 
//     else {
//         document.write("Budget Device<br>");
//     }

//     if (foundIndex === 0) {
//         document.write("Top Selling Brand");
//     }
// }

// Question No 9

// var score = 0;

// var q1 = prompt("Q1: HTML stands for?");
// if (q1.toLowerCase() === "hyper text markup language") {
//     score++;
// }

// var q2 = prompt("Q2: CSS stands for?");
// if (q2.toLowerCase() === "cascading style sheets") {
//     score++;
// }

// var q3 = prompt("Q3: JS stands for?");
// if (q3.toLowerCase() === "javascript") {
//     score++;
// }

// document.write("Your Score: " + score + "/3<br>");

// if (score === 3) {
//     document.write("Excellent Performance<br>");
//     document.write("Perfect Score"); 
// } 
// else if (score === 2) {
//     document.write("Good Job");
// } 
// else if (score === 1) {
//     document.write("Needs Improvement");
// } 
// else {
//     document.write("Try Again");
// }

// Question No 10


// var item1 = Number(prompt("Enter price of item 1:"));
// var item2 = Number(prompt("Enter price of item 2:"));
// var item3 = Number(prompt("Enter price of item 3:"));

// if (isNaN(item1) || isNaN(item2) || isNaN(item3) || item1 <= 0 || item2 <= 0 || item3 <= 0) {
//     document.write("Error: Please enter valid prices greater than 0");
// } 
// else {

//     var total = item1 + item2 + item3;

//     document.write("Total Bill: " + total + "<br>");

//     if (item1 > 2000 || item2 > 2000 || item3 > 2000) {
//         document.write("Expensive Item Included<br>");
//     }

//     var discount = 0;

//     if (total > 5000) {
//         discount = total * 0.15;
//     } 
//     else if (total > 3000) {
//         discount = total * 0.10;
//     }

//     var finalBill = total - discount;

//     document.write("Discount: " + discount + "<br>");
//     document.write("Final Bill: " + finalBill);
// }
