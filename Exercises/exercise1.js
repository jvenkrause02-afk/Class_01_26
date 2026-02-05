// 1) Declare a variable called city and assign it the string "Chicago". 
// Log the variable to the console.
 let city = "Chicago";
console.log(city);

// 2) Create a boolean variable named isLoggedIn and set it to false. 
// Log the type of this variable.
let isLoggedIn = false;
console.log(typeof isLoggedIn)

// 3) Create a variable bigNum with the value 12345678901234567890n 
// and log its type to the console.
let bigNum = 12345678901234567890n
console.log(typeof bigNum);

// 4) Convert the string "42" into a number using Number(). 
// Log the type and value.
let n1 = Number("42");
console.log(typeof n1)

// 5) Convert the string "Hello" into a number using Number(). 
// What gets logged?
let n2 = Number("Hello");
console.log(typeof n2, n2)

// 6) Test the following with Boolean(): 
// Boolean(0), Boolean("text"), Boolean(undefined), Boolean(null) 
// Log each result.
let b1 = Boolean(0);
let b2 = Boolean("text");
let b3 = Boolean(undefined);
let b4 = Boolean(null)
console.log(b1); // false
console.log(b2); // true
console.log(b3); // false
console.log(b4); // false

// 7) Create an object called student with keys: name, age, email. 
// Give it any values you like and log the entire object.
let student = {
    name: "Jven",
    age: 23,
    email: "jven@example.com",
    "age-2026": 24
};
console.log(student);

// 8) Add a new property grade to the student object. 
// Then log just the grade.
    student.grade = "A"
    console.log(student.grade);

// 9) Access and log the value of the name property using dot notation 
// and the age property using bracket notation.
    console.log(student.name, student["age"])

// 10) Create a nested object inside student called address 
// with keys: city and zip. Log just the city.
    student.address = {
        city: "Chicago",
        zip: "60601"
    }
    console.log(student.address.city);

// 11) Declare an array fruits with elements "apple", "banana", "pear". 
// Log the first element.
    let arr = ["apple", "banana", "pear"];
    console.log(arr[0]);
// 12) Change the second element of the fruits array to "strawberry". 
// Log the entire array.
    arr[1] = "strawberry";
    console.log(arr);

// 13) Create an array numbers with elements [1, 2, 3, 4]. 
// Log the length of the array.
    let numbers = [1,2,3,4];
    console.log(numbers.length);

// 14) Add a nested array [10, 20, 30] as the last element of numbers. 
// Log the first element of the nested array.
        numbers = [1,2,3,4,[10, 20, 30]];
        console.log(numbers[4][0]);

// 15) Check if numbers is an array using instanceof. 
// Log the result.
    console.log(numbers instanceof Array);



//------------------------------------------------------------------------------------
// Find the error and explain what is happening!

// 1) Accessing an out-of-range index
let arr1 = [1, 2, 3];
console.log(arr1[10]); 
// Why is this happening?
/* that is because there are no element at index 10 in the array, so it returns undefined */

// 2) Using a property that doesn’t exist
let user = { name: "Sam" };
console.log(user.age); 
// What gets logged and why?
/*the one that gets logged is undefined because they are logging age instead of name*/

// 3) Calling a non-function
let num = 5;
num(); 
// What kind of error does this throw?
/*that is because num is not a function*/

// 4) Mixing BigInt and Number
let big = 10n;
let small = 5;
console.log(big + small); 
// What error do you see?
/*TypeError: Cannot mix BigInt and other types, use explicit conversions*/

// 5) Misspelling a variable name
let cityName = "Chicago";
console.log(cityname); 
// Why does this break?
/*This breaks because JavaScript is case-sensitive, and cityname is not defined. The correct variable name is cityName.*/
