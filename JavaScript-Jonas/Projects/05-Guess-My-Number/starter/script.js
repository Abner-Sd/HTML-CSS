'use strict';
//Stablishing connection to js and the hmtml - DOM manipulation
//console.log(document.querySelector('.message').textContent);

/* Section 2 - What's the DOM and DOM manipulation
 DOM (Dcument Object Model) - A representation of HTML that allows JavaScript to access their elements and styles to manipulate them.
 
 DOM's entry point is the 'document' object that represnts the entire HTML document. EX: document.querySelector()*/

/* Section 3 - Selectng and manipulating elements

document.querySelector('.message').textContent = "🎉 Correct Number!";

document.querySelector('.number').textContent = 13;
document.querySelector('.score').textContent = 1;

console.log(document.querySelector('.guess').value);
document.querySelector('.guess').value = 23;
console.log(document.querySelector('.guess').value);
 */

/* Section 4 - Handling click events
Using the 'eventListener to attach a eventHandler(the function) to the button so we can see and use the value on the input field
document.querySelector('.check').addEventListener('click', function(){
    const guess = document.querySelector('.guess').value;

    if(!guess){
     document.querySelector('.message').textContent = "🚫 No number!"
    }
})
*/

/* Section 5 - Implementing the game logic*/

//Math.trunc removes the decimal and the '+1' make it so that the random number goes to 1 to 20
let secretNumber = Math.trunc(Math.random() * 20) + 1;
let score = 20;
let highscore = 0;

const displayMessage = function(message) {
    document.querySelector('.message').textContent = message;
}

//Defining the number outside the handler function
document.querySelector('.check').addEventListener(
    'click', function () {
        const guess = Number(document.querySelector('.guess').value);

        if (!guess) {
            /*document.querySelector('.message').textContent = "🚫 No number!"*/
            displayMessage("🚫 No number!");
            //When guess is correct
        } else if (guess === secretNumber) {
            displayMessage("🎉 Corrent Number!");
            document.querySelector('.number').textContent = secretNumber;

            //Changing the style when player wins
            document.querySelector('body').style.backgroundColor = '#60b347';

            //Changing number width
            document.querySelector('.number').style.width = '30rem';

            //Highscore
            if (score > highscore) {
                highscore = score;
                document.querySelector('.highscore').textContent = highscore;
            }

            //When guess is different/Wrong
        } else if (guess !== secretNumber) {
            if (score > 1) {
                displayMessage(guess > secretNumber ? "📈 Too high!" : "📉 Too low!");
                score--; //Decresing the score
                document.querySelector('.score').textContent = score;
            } else { //Losing the game
                displayMessage("💥 You lost the game!");
                document.querySelector('.score').textContent = 0;
            }
        }})

        /*    //When guess is too low
           else if (guess < secretNumber) {
               if (score > 1) {
                   document.querySelector('.message').textContent = "📉 Too low!"
                   score--; //Decresing the score
                   document.querySelector('.score').textContent = score;
               } else { //Losing the game
                   document.querySelector('.message').textContent = "💥 You lost the game!"
                   document.querySelector('.score').textContent = 0;
               }
   
               //When guess is too high
           } else if (guess > secretNumber) {
               if (score > 1) {
                   document.querySelector('.message').textContent = "📈 Too high!"
                   score--; //Decresing the score
                   document.querySelector('.score').textContent = score;
   
               } else { //Losing the game
                   document.querySelector('.message').textContent = "💥 You lost the game!"
                   document.querySelector('.score').textContent = 0;
               }
           } */
    

/*Coding Challenge #1
Implement a game rest functionality, so that the player can make a new guess! Here is how:

1. Select the element with the 'again' class and attach a click event handler V
2. In the handler function, restore initial values of the score and secretNumber variables
3. Restore the initial conditions of the message, number, score and guess input field
4. Also restore the original background bolor (#222) and number width (15rem) V
GOOD LUCK
*/
document.querySelector('.again').addEventListener
    ('click', function () {
        //Restoring secretNumber
        secretNumber = Math.trunc(Math.random() * 20) + 1;

        //Restoring Score, inputfield and message
        score = 20;
        document.querySelector('.score').textContent = score;
        document.querySelector('.number').textContent = '?';
        document.querySelector('.guess').value = '';
        displayMessage("Start guessing...");

        //Restoring backgroun-color and width
        document.querySelector('body').style.backgroundColor = '#222';
        document.querySelector('.number').style.width = '15rem';
    })