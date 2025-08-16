// Chapter 26th

// Question 1st

/* let checkNumber = +prompt('Enter a positive integer:');

let roundValue = Math.round(checkNumber);
let floorValue = Math.floor(checkNumber);
let ceilValue = Math.ceil(checkNumber);

document.write("Number: " + checkNumber + "<br>");
document.write("Round off value: " + roundValue + "<br>");
document.write("Floor value: " + floorValue + "<br>");
document.write("Ceil value: " + ceilValue + "<br>"); */

// Question 2nd

/* let numBer = +prompt('Enter a position & negative number');

document.write('Number ' + numBer + '<br><br>');
document.write('Round of Number ' + Math.round(numBer)  + '<br><br>');
document.write('Floor Number ' + Math.floor(numBer)  + '<br><br>');
document.write('Ceil Number ' + Math.ceil(numBer)  + '<br><br>'); */

// Question 3rd

/* let checkValue = +prompt('Enter a number');

let absoluteValue = Math.abs(checkValue);

document.write('Number ' + checkValue + '<br><br>');
document.write('Absolute Number ' + absoluteValue  + '<br><br>'); */

// Question 4th

/* let diceValue = Math.floor(Math.random() * 6) + 1;
document.write('Dice Value ' + diceValue + '<br><br>' ) */;

// Question 5th

/* let toss = Math.floor(Math.random() * 2);
if (toss === 0){
    document.write('Coin Toss Result: Heads');
} else{
     document.write('Coin Toss Result: Tails');
} */

// Question 6th

/* let randomNumber = Math.floor(Math.random() * 100) + 1;
document.write('Random Number (1 to 100): ' + randomNumber + '<br><br>' ); */

// Question 7th

/* let user = prompt('Enter kilograms');

let weight = parseFloat(user);
document.write('Your weight is: ' +  weight + 'kilograms' + '<br><br>'); */

// Question 8th

let userNumbBer = Math.floor(Math.random() * 10) + 1;

let userGuess = parseInt(prompt('Guess a number between 1 and 10:'));

if(userNumbBer === userGuess){
    document.write('Congratulations! You guessed the secret number.')
} else{
    document.write('Sorry! The secret number was ' + userGuess);
}