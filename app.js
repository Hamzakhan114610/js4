// Q:1
// 03161624346 ibrahim bansan wala bartan gali

// var firstname = prompt("enter first name");
// var lastname = prompt("enter last name");

// var fullname = firstname+lastname;

// alert ("Hello, " + fullname + "! Welcome to the program.")

// Q:2

// var favtModel = prompt("What is your favorite mobile phone model?");

// var inputLength = favtModel.length;

// // 3. Display the results in the browser
// document.write("My favorite phone is: " + favtModel+ "<br>");
// document.write("Length of string: " + inputLength);

// Q:3


// var word = "Pakistani";

// var nIndex = word.indexOf("n");

// // 3. Display the result in the browser
// document.write("String: " + word + "<br>");
// document.write("Index of 'n': " + nIndex);

// Q:4

// var word2 = "Hello World";
// var lastIndex = word2.lastIndexOf("l");

// document.write("String: " + word2 + "<br>");
// document.write("Last index of 'l': " + lastIndex);

// Q:5

// var word = "Pakistani";
// var charAt3 = word.charAt(3);

// document.write("String: " + word + "<br>");
// document.write("Character at index 3: " + charAt3);


// Q:6

// var firstName = prompt("Enter your first name:");
// var lastName = prompt("Enter your last name:");

// var fullName = firstName.concat(" ", lastName);
// alert("Hello, " + fullName );

// Q:7

// var city = "Hyderabad";
// var updatedCity = city.replace("Hyder", "Islam");

// document.write("City: " + city + "<br>");
// document.write("After replacement: " + updatedCity);

// Q:8


// var message = "Ali and Sami are best friends. They play cricket and football together.";
// var updatedMessage = message.replaceAll("and", "&");
// document.write(updatedMessage);

// Q:9 


// var strValue = "472";
// document.write("Value: " + strValue + "<br>");
// document.write("Type: " + typeof(strValue) + "<br>");

// var numValue = Number(strValue);

// document.write("Value: " + numValue + "<br>");
// document.write("Type: " + typeof(numValue) + "<br>");

// Q:10

// var userInput = prompt("Enter some text:");

// var upperCaseInput = userInput.toUpperCase();

// document.write("User input: " + userInput + "<br>");
// document.write("Upper case: " + upperCaseInput);

// Q:11

// var userInput = prompt("Enter a word:");
// var titleCase = userInput.charAt(0).toUpperCase() + userInput.slice(1).toLowerCase();
// document.write("User input: " + userInput + "<br>");
// document.write("Title case: " + titleCase);

// Q:12

// var num = 35.36;
// var numStr = num.toString();
// var result = numStr.replace(".", "");
// document.write("Number: " + num + "<br>");
// document.write("Result: " + result);

// Q:13

// var username = prompt("Enter your username:");
// var isValid = true;

// for (var i = 0; i < username.length; i++) {
//     var charCode = username.charCodeAt(i);
//     if (charCode === 33 || charCode === 44 || charCode === 46 || charCode === 64) {
//         isValid = false;
//         break;
//     }
// }
// if (!isValid) {
//     alert("Please enter a valid username");
// } else {
//     alert("Username saved: " + username);
// }

// Q:14

// var A = ["cake", "apple pie", "cookie", "chips", "patties"];

// var userInput = prompt("Welcome to ABC Bakery. What do you want to order sir/ma'am?");

// var found = false;
// var index = -1;

// for (var i = 0; i < A.length; i++) {
//     // Dono ko lowercase mein convert kar ke check karein
//     if (A[i].toLowerCase() === userInput.toLowerCase()) {
//         found = true;
//         index = i;
//         break;
//     }
// }

// if (found) {
//     document.write(userInput + " is **available** at index " + index + " in our bakery");
// } else {
//     document.write("We are sorry. " + userInput + " is **not available** in our bakery");
// }

// Q:15

// var password = prompt("Enter your password:");

// var hasAlphabet = false;
// var hasNumber = false;
// var startsWithNumber = false;
// var isValidLength = password.length >= 6;

// var firstCharCode = password.charCodeAt(0);
// if (firstCharCode >= 48 && firstCharCode <= 57) {
//     startsWithNumber = true;
// }

// for (var i = 0; i < password.length; i++) {
//     var code = password.charCodeAt(i);
    
//     // Check for alphabets (A-Z: 65-90, a-z: 97-122)
//     if ((code >= 65 && code <= 90) || (code >= 97 && code <= 122)) {
//         hasAlphabet = true;
//     }
//     // Check for numbers (0-9: 48-57)
//     else if (code >= 48 && code <= 57) {
//         hasNumber = true;
//     }
// }

// if (!isValidLength) {
//     alert("Password must be at least 6 characters long.");
// } else if (startsWithNumber) {
//     alert("Password cannot begin with a number. Please enter a valid password.");
// } else if (!hasAlphabet || !hasNumber) {
//     alert("Password must contain both alphabets and numbers.");
// } else {
//     alert("Password is valid!");
// }

// Q:16

// var university = "University of Karachi";
// var arr = university.split("");

// for (var i = 0; i < arr.length; i++) {
//     document.write(arr[i] + "<br>");
// }

// Q:17

// var userInput = prompt("Enter some text:");
// var lastChar = userInput.charAt(userInput.length - 1);

// document.write("User input: " + userInput + "<br>");
// document.write("Last character of input: " + lastChar);

// Q:18

var text = "The quick brown fox jumps over the lazy dog";
// Convert to lowercase and split into an array of words
var words = text.toLowerCase().split(" ");
var count = 0;

for (var i = 0; i < words.length; i++) {
    if (words[i] === "the") {
        count++;
    }
}

document.write("Text: " + text + "<br>");
document.write("There are " + count + " occurrence(s) of word 'the'");