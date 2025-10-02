//* Here is the js code
console.log("functions");

  //Step 1. function decleration (creating the function)
  function sayHello(){
    //body of the function
    console.log("Hello cohort 62");
  } 
  
  // step 2. call/trigger/run/execute the function
  sayHello();

  //example #2 - with 1 paremeter (input)
  function greet(name){
    console.log("hello" + name); // concatenation join strings
  }

  greet("Kirt");
  greet("Ashton");
  greet("Tyler");

  // example #3 - with 2 parameters
  function greet2( fname,lname){
    console.log("Welcome to the system" + fname + " " + lname);
  }

greet2("Dustin","Sisson");

// Challenge 1: Double the Number
// Task:
// - Create a function called `doubleNumber` that takes one number as a parameter.
// - The function should display the number multiplied by 2.
// - Print the result when you call the function with 3 different numbers.

function doubleNumber(num1){
    let total = num1*2;
    console.log(total);
}
doubleNumber(3);
doubleNumber(4);

// example # 4 - with the prompt
function welcome(){
    let name = prompt("Enter your name");
    console.log("Welcome" + name);
}  
//trigger from the console

// Example #5 - with default perameters
function addNumbers(num1=0, num2=0){
    let total = num1 + num2;
    console.log(`The total is: ${total}`);
}
addNumbers(2,5);
addNumbers(5);
addNumbers();



// Challenge 2: Combine Names
// Task:
// - Create a function called `combineNames` that takes two parameters: `firstName` and `lastName`.
// - The function should return the full name in the format: `"firstName lastName"`.
// - If either parameter is missing, it should use the default value `"Unknown"` for that parameter.

function combineNames( firstName="Unknown",lastName="Unknown"){
   
    console.log(`${firstName}${lastName}`);
}


combineNames("Alice","Johnson"); // Alice Johnson
combineNames("Alice");// Alice Unknown
combineNames(); // Unknown Unknown


// Challenge 3: Convert Minutes to Seconds

// Task:
// - Create a function called `convertToSeconds` that takes one parameter, `minutes`.
// - The function should return the number of seconds by multiplying the minutes by 60.
// - Call the function with different values of minutes and print the results.

function convertToSeconds(){
    let mins = Number(prompt("Enter the min"));
    let sec = mins*60;
    
    document.getElementById("results").innerHTML=`<p>${sec}S</p>`;                                                   
}