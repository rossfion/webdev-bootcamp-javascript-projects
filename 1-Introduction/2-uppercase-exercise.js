// 1. create var that stores the name of the user that they enter via prompt
var name = prompt("What is your name");

// 2. capitalize the first letter 

// a) isolate the first character
var firstchar = name.slice(0,1);

// b)convert the first char to uppercase
var uppercase_firstchar = firstchar.toUpperCase();

// c)isolate the rest of the name
var = rest_of_name = name.slice(1,name.length);

// extra step
rest_of_name = rest_of_name.toLowerCase();

// d) concatenate the first char with the rest of the name
var capializedName = upperCaseFirstChar + rest_of_name;

// 3.  use the capitalized version of their name to gree them using an alert
alert("Hello, " + capializedName);