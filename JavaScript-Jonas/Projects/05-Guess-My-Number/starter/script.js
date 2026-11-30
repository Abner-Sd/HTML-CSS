'use strict';

//Stablishing connection to js and the hmtml - DOM manipulation
console.log(document.querySelector('.message').textContent);

/* Section 2 - What's the DOM and DOM manipulation
 DOM (Dcument Object Model) - A representation of HTML that allows JavaScript to access their elements and styles to manipulate them.
 
 DOM's entry point is the 'document' object that represnts the entire HTML document. EX: document.querySelector()*/

/* Section 3 - Selectng and manipulating elements */

document.querySelector('.message').textContent = "Correct Number!";

document.querySelector('.number').textContent = 13;
document.querySelector('.score').textContent   = 5;