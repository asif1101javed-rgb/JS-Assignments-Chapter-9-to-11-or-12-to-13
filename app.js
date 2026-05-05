// Chapter 9 to 11 
// Task 1

var city = prompt("Enter City Name")

if(city=="Karachi"){
    alert("Welcome to city of lights")
}
else{
    alert("Invalid city name")
}



// Task 2

var gender = prompt("Enter your gender")

if(gender=="M" || gender=="m" || gender=="Male" || gender=="male"){
    alert("Good Morning Sir")
}
else if(gender=="F" || gender=="f" || gender=="Female" || gender=="female"){
    alert("Good Morning Ma'am")
}
else{
    alert("Invalid Gender")
}


// Task 3

var trafficSignal = prompt("Enter Signal Colour")

if(trafficSignal=="Red"){
    alert("Must Stop")
}
else if(trafficSignal=="Yellow"){
    alert("Ready to move")
}
else if(trafficSignal=="Green"){
    alert("Move now")
}
else{
    alert("Invalid Signal Colour")
}


// Task 4

var fuel = prompt("Enter remaining fuel in car (in litres)")

if(fuel<0.25){
    alert("Please refill the fuel in your car")
}


// Task 5

// A
var a = 4;
if (++a === 5){
alert("given condition for variable a is true");
}

// B
var b = 82;
if (b++ === 83){
alert("given condition for variable b is true");
}

// C
var c = 12;
if (c++ === 13){
alert("condition 1 is true");
}
if (c === 13){
alert("condition 2 is true");
}
if (++c < 14){
alert("condition 3 is true");
}
if(c === 14){
alert("condition 4 is true");
}

// D
var materialCost = 20000;
var laborCost = 2000;
var totalCost = materialCost + laborCost;
if (totalCost === laborCost + materialCost){
alert("The cost equals");
}

// E
if (true){
alert("True");
}
if (false){
alert("False");
}

// F
if("car" < "cat"){
alert("car is smaller than cat");
}


// Task 6

var totalMarks = 500;
var obtainedMarks = prompt("Enter Obtained Marks");

var percentage = (obtainedMarks / totalMarks) * 100;
var grade; 
var remarks;
if (percentage >= 80) {
    grade = "A-one";
    remarks = "Excellent";
} else if (percentage >= 70) {
    grade = "A";
    remarks = "Good";
} else if (percentage >= 60) {
    grade = "B";
    remarks = "You need to improve";
} else {
    grade = "Fail";
    remarks = "Sorry";
}

document.write("<h2>Marks Sheet</h2>");
document.write("Total Marks: " + totalMarks + "<br>");
document.write("Marks Obtained: " + obtainedMarks + "<br>");
document.write("Percentage: " + percentage.toFixed(2) + "%<br>");
document.write("Grade: " + grade + "<br>");
document.write("Remarks: " + remarks);


// Task 7

var secretNumber = 4;
var userInput = +prompt("Guess the Secret Number");
if(userInput==4){
    alert("Bingo! Correct answer")
}
else if(userInput==3){
    alert("Close enough to the correct answer")
}
else{
    alert("Try Again!")
}


// Task 8

var num = prompt("Enter a number:");

if (num % 3 === 0) {
    alert("The number is divisible by 3");
}


// Task 9

var num = prompt("Enter a number:");

if (num % 2 === 0) {
    alert("The number is even");
}
else {
    alert("The number is odd");
}


// Task 10

var T = prompt("Enter Today's Wheather");

if(T>40){
    alert("It is too hot outside.");
}
else if(T>30){
    alert("The Weather today is Normal.");
}
else if(T>20){
    alert("Today's Weather is cool.");
}
else if(T>10){
    alert("OMG! Today's weather is so Cool.");
}


//  Task 11

 var userInput1 = +prompt("Enter User Input");
var userInput2 = +prompt("Enter User Input");
var operator = prompt("Enter Operator");
if(operator=="+"){
    var res = userInput1+userInput2
    document.write("<h1>Sum of " + userInput1 +" & " + userInput2 + " : " + res +"</h1>");
}
else if(operator=="-"){
    var res = userInput1-userInput2
    document.write("<h1>Sub of " + userInput1 +" & " + userInput2 + " : " + res +"</h1>");
}
else if(operator=="*"){
    var res = userInput1*userInput2
    document.write("<h1>Multi of " + userInput1 + " & " + userInput2 + " : " + res +"</h1>");
}
else if(operator=="/"){
    var res = userInput1/userInput2
    document.write("<h1>Divide of " + userInput1 + " & " + userInput2 + " : " + res +"</h1>");
}
else if(operator=="**"){
    var res = userInput1**userInput2
    document.write("<h1>Modulus of " + userInput1 + " & " + userInput2 + " : " + res +"</h1>");
}
else{
    document.write("Enter Correct Operator");
}


// Chapter 12 to 13

// Task 1

var input = prompt("Enter a character");

if (input >= "0" && input <= "9") {
    alert("It is a number");
}
else if (input >= "A" && input <= "Z") {
    alert("It is an Uppercase letter");
}
else if (input >= "a" && input <= "z") {
    alert("It is a Lowercase letter");
}
else {
    alert("It is not a number or letter");
}


// Task 2

var num1 = +prompt("Enter first integer");
var num2 = +prompt("Enter second integer");

if (num1 > num2) {
    alert("The larger number is : " + num1);
}
else if (num2 > num1) {
    alert("The larger number is : " + num2);
}
else {
    alert("Both numbers are equal");
}


// Task 3

var i = prompt("Enter a  Number");

if(i < 0){
    alert("It is a Negative number")
}
else if(i == 0){
    alert("It is Zero")
}
else if(i > 0){
    alert("It is a Positive number")
}


// Task 4

var character = prompt("Enter an alphabet");

if (character === "a" || character === "e" || character === "i" || character === "o" || character === "u" || character === "A" || character === "E" || character === "I" || character === "O" || character === "U") {
    alert("true");
}
else {
    alert("false");
}

// Task 5

var correctPassword = prompt("Enter a Password");
var userPassword = prompt("Enter your password");

if (!userPassword) {
    alert("Please enter your password");
}
else if (userPassword === correctPassword) {
    alert("Correct! The password you entered matches the original password");
}
else {
    alert("Incorrect password");
}


// Task  6

// Unfixed Code
/*var greeting;
var hour = 13;
if (hour < 18) {
greeting = "Good day";
else
greeting = "Good evening";
}*/

// Fixed Code
var greeting;
var hour = 13;

if (hour < 18) {
    greeting = "Good day";
} else {
    greeting = "Good evening";
}

// Task 7

var time = +prompt("Enter time in 24-hour format (e.g., 1900)");

if (time >= 0 && time < 1200) {
    alert("Good morning");
}
else if (time >= 1200 && time < 1700) {
    alert("Good afternoon");
}
else if (time >= 1700 && time < 2100) {
    alert("Good evening");
}
else if (time >= 2100 && time <= 2359) {
    alert("Good night");
}
else {
    alert("Invalid time");
}