var sent = false;

var sendbutton = document.querySelector('.inputs button');
var sendbuttonImg = document.querySelector('.inputs button img');

sendbutton.addEventListener("click", () => {
    sendbuttonImg.src = 'assets/sent.png';
})