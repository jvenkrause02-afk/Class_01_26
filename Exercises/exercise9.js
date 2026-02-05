/* =========================================================
   EXERCISES — Arrow Functions, Hoisting, Callbacks (BEGINNER)
   =========================================================
   RULES:
   - Use arrow functions when asked
   - Remember: arrow functions are NOT hoisted
   - Callbacks must be functions (not booleans / strings)
   - If starter code has blanks, fill ONLY the blanks
========================================================= */


/* =========================
   SECTION 1: ARROW FUNCTION BASICS
   ========================= */

// 1) Write an arrow function called triple that returns a number * 3.
//    Test it with 4.
const triple = n => n * 3;
console.log(triple(4)); // 12

// 2) Write an arrow function called fullName that takes (first, last)
//    and returns "first last" (use a template literal).
//    Test it with ("Alex", "Johnson").
   const fullName = (first, last) => `${first} ${last}`;
   console.log(fullName("Alex", "Johnson")); // "Alex Johnson"

// 3) Write an arrow function called isOdd that returns true if a number is odd.
//    Test it with 5 and 8.
const isOdd = n => n % 2 !== 0;
console.log(isOdd(5)); // true
console.log(isOdd(8)); // false 


/* =========================
   SECTION 2: ARROW FUNCTIONS (BLOCK BODY)
   ========================= */

// 4) Write an arrow function called calcTotal that takes (price, qty)
//    and returns price * qty.
//    Use a block body { } and an explicit return.
//    Test it with (9.99, 3).
const calcTotal = (price, qty) => {
  return price * qty;
}

// 5) Starter code (fill in blanks):
//    Finish this arrow function so it returns the LAST letter of the string.

const lastLetter = (word) => {
  // return the last character in word
  return word[word.length - 1];
};

// Test: console.log(lastLetter("hello")) should be "o"



/* =========================
   SECTION 3: HOISTING (PREDICT + FIX)
   ========================= */

// 6) Predict: Will this work or throw an error?
//    Then FIX it so it works without changing the function into a statement.
const double = (n) => n * 2;

console.log(double(5));


// Fix it below (write the corrected code version)
function double(n) {
  return n * 2;
}
console.log(double(5)); // 10

// 7) Predict: What happens here? (works or error?)
sayHi();

const sayHi = () => console.log("Hi");

// Fix it below so it works (still keep it an arrow function)
const sayHiFixed = () => console.log("Hi");
sayHiFixed(); // "Hi"


/* =========================
   SECTION 4: CALLBACKS (BASIC)
   ========================= */

// 8) Starter code (fill in blanks):
//    Make doTwice call the callback two times.

function doTwice(cb) {
  cb();
  cb();
}
 
// Create a callback named shoutHi that logs "HI!"
// Then pass shoutHi into doTwice
function shoutHi() {
  console.log("HI!");
}
doTwice(shoutHi);

// 9) Write a function named runWithMessage that takes:
//    - message (string)
//    - cb (function)
//    It should call cb(message)


const logMessage = (message) => {
  console.log(`Message: ${message}`);
};



/* =========================
   SECTION 5: CALLBACK + LOOP (STARTER CODE)
   ========================= */

// 10) Fill in the blanks:
//     loopThrough should call cb on every item in arr

function loopThrough(arr, cb) {
  for (let i = 0; i < arr.length; i++) {
    cb(arr[i]);
  }
}

let nums = [2, 4, 6];

// Create a callback that logs each number doubled
// Pass nums and your callback into loopThrough
const logDoubled = (num) => {
  console.log(num * 2);
}
loopThrough(nums, logDoubled); // 4, 8, 12

/* =========================
   SECTION 6: MINI PROJECT (NO STARTER CODE)
   =========================
   Build a "Simple Timer Helper"

   Requirements:
   - Create a function named repeatMessage
   - It takes 3 parameters:
       message (string)
       times (number)
       cb (function)

   Behavior:
   - Use a loop to run cb(message) exactly "times" times
   - Test it by calling repeatMessage("Drink Water", 3, callback)

   Notes:
   - Your callback should console.log the message.
   - No setTimeout needed (keep it synchronous).
*/

function repeatMessage(message, times, cb) {
  for (let i = 0; i < times; i++) {
    cb(message);
  }
}

// Test
repeatMessage("Drink Water", 3, (msg) => console.log(msg));