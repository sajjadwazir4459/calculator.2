
var num1 = prompt("Enter the first number:");
num1 = Number(num1);
var num2 = prompt("Enter the second number:");
num2 = Number(num2); 
var operation = prompt("Enter operation (+, -, *, /):");
if (operation === "+") {
    result = num1 + num2;
} else if (operation === "-") {
    result = num1 - num2;
} else if (operation === "*") {
    result = num1 * num2;
} else if (operation === "/") {
    if (num2 === 0) {
        
    } else {
        result = num1 / num2;
    }
} else {
    result = "Invalid operation!";
}
alert("Result: " + result);



