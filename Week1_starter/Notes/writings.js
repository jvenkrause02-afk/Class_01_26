//THESE ARE PRIMITIVE DATA TYPES

console.log ("hello"); // control forward slash removes the comment

//{} is scope
// A scope is a region of the code where a set of variables are accessible.
// Variables defined inside a scope are not accessible outside of it.
// Example:
{
    let x = 10; // x is only accessible within this block
    console.log(x); // 10
}
// console.log(x); // Error: x is not defined

// Variables declared with var are function-scoped, not block-scoped
function example() {
    var y = 20;
    if (true) {
        var y = 30; // same variable!
        console.log(y); // 30
    }
    console.log(y); // 30
}
example();
// console.log(y); // Error: y is not defined

// = sign is used for assignment operator
let z = 40; // assigns the value 40 to the variable z
console.log(z); // 40

// aString is a sequence of characters
let aString = "Hello, World!";
console.log(aString); // "Hello, World!" which is links, names, or any other text

//randomString is a string with random characters
let randomString = "a1b2c3d4";
console.log(randomString); // "a1b2c3d4"    which is a sequence of random characters

// aNumber is a numeric value
let aNumber = 100;
console.log(aNumber); // 100 which is a numeric value // integer and floating-point are both numeric values or number
// integer is a whole number without a decimal point
// floating-point is a number with a decimal point

// aBool is a boolean value
let aBool = true;
console.log(aBool); // true which is a boolean value // can be either true or false

// bBool is a boolean value
let bBool = false;
console.log(bBool); // false which is a boolean value // can be either true or false

//what does boolean mean?
// A boolean is a data type that can have one of two values: true or false. It is often used in conditional statements to control the flow of a program.

// undefined is a special value that represents the absence of a value or a variable that has been declared but not assigned a value
let undefinedVar;
console.log(undefinedVar); // undefined which represents the absence of a value, it also counts as a falsy value in boolean contexts or a bug
//undefined is unintentional, it usually indicates that a variable has been declared but not yet assigned a value

// null is another special value that represents the intentional absence of any object value
let nullVar = null;
console.log(nullVar); // null which represents the intentional absence of any object value
//null is intentional, it is used to explicitly indicate that a variable should have no value


//aBig is a big integer value
let aBig = 9007199254740991n;
console.log(aBig); // 9007199254740991n which is a big integer value
console.log(Number.MAX_SAFE_INTEGER)
// BigInt is a built-in object that provides a way to represent whole numbers larger than 2^53 - 1, which is the largest number 
//JavaScript can reliably represent with the Number primitive.
// BigInt values are created by appending "n" to the end of an integer literal or by calling the BigInt() constructor.
/* bigInt is used when you need to work with numbers larger than Number.MAX_SAFE_INTEGER and bigint is used with other bigint values NOT numbers */

//asym unique and immutable identifier
let aSymbol = Symbol("uniqueIdentifier");
console.log(aSymbol); // Symbol(uniqueIdentifier) which is a unique and immutable identifier
// Symbols are often used to add unique property keys to an object that won't collide with keys any other code might add to the object.
// Each Symbol value is unique, even if they have the same description.

//and bSymbol is 
let bSymbol = Symbol("uniqueIdentifier");
console.log(bSymbol); // Symbol(uniqueIdentifier) which is a unique and immutable identifier
// Even though aSymbol and bSymbol have the same description, they are different and unique Symbol values.


//typeof operator is used to determine the type of a variable
console.log(typeof aString); // "string"
console.log(typeof aNumber); // "number"
console.log(typeof aBool); // "boolean"
console.log(typeof undefinedVar); // "undefined"
console.log(typeof nullVar); // "object" (this is a known quirk in JavaScript)
console.log(typeof aBig); // "bigint"
console.log(typeof aSymbol); // "symbol"



//TYPE CONVERSION
// Type conversion is the process of converting a value from one data type to another
let num = 42;
let str = String(num); // converts number to string
console.log(str); // "42"
console.log(typeof str); // "string"

let bool = Boolean(num); // converts number to boolean
console.log(bool); // true
console.log(typeof bool); // "boolean"

let strNum = "123";
let numFromStr = Number(strNum); // converts string to number //NaN if the string cannot be converted to a number or its a bug
console.log(numFromStr); // 123
console.log(typeof numFromStr); // "number"



let total = 19.50;
total += 4;
console.log(total);

let userInput = "19.50";
console.log(Number(userInput) + 4);
//console.log(userInput);