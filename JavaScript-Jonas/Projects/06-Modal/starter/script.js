'use strict';
const modal = document.querySelector('.modal');
const overlay = document.querySelector('.overlay');
const btnCloseModal = document.querySelector('.close-modal');
const btnsOpenModal = document.querySelectorAll('.show-modal');
//querySelectorAll selects more than one class

//Creating a named function to use for opening and closing the modal
const openModal = function () {
    modal.classList.remove('hidden');
    overlay.classList.remove('hidden');
}

const closeModal = function () {
    modal.classList.add('hidden');
    overlay.classList.add('hidden');
}

//Used to make it sure the function woks for every button
for (let i = 0; i < btnsOpenModal.length; i++)
    btnsOpenModal[i].addEventListener('click', openModal);

//Closing the modal window using the 'x' button
btnCloseModal.addEventListener('click', closeModal);

//Closing the modal window by clicking on the overlay
overlay.addEventListener('click', closeModal);

//Handling an 'esc' keypress event
document.addEventListener('keydown', function(e){
   //Seeing witch button on the keyboard represents what console.log(e.key);
    
    if(e.key === 'Escape'){
        if(!modal.classList.contains('hidden')){
            closeModal();
        }
    }
})