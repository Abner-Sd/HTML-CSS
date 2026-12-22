'use strict';
/* Hoisting: Make some types of variables accessible/usable in the code before they are actually declared */
/* TDZ - Temporal Dead Zone */

/* --------Lesson 1 - Hoisting and TDZ 
//Variables
console.log(me);
//console.log(job);
//console.log(year);

var me = 'Abner'; //undefined
let job = 'teacher'; //Uncaught Reference
const year = 1920; //Uncaught Reference

//Functions
//console.log(addDecl(2, 3)); //5
//console.log(addExpr(2, 3)); //Uncaught Reference
//console.log(addArrow(2, 3)); //Uncaught Reference

function addDecl(a, b) {
  return a + b;
}

var addExpr = function (a, b) {
  return a + b;
};

var addArrow = (a, b) => a + b;

//Ecample

if (!numProducts) deleteShoppingCart();
var numProducts = 10;

function deleteShoppingCart() {
  console.log('All products deleted!');
}

var x = 1;
let y = 3;
const z = 3;

console.log(x === window.x);
console.log(y === window.y);
console.log(z === window.z);
*/

/* --------Lesson 2 - The this keyword */

  //• THIS keyword/variable: Special variable that is created for every execution context (every function). Takes the value of (points to) the "owner" of the function the this keyword used.
