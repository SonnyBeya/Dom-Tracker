
// Delaration des variables
let btn_1 = document.getElementById('btn_count_1');
let btn_5 = document.getElementById('btn_count_5');

let cnt = document.getElementById('val_count');


btn_1.addEventListener('click', () => {
    cnt.innerText = parseInt(cnt.innerText) + 1;
});


btn_5.addEventListener('click', () => {
    cnt.innerText = parseInt(cnt.innerText) + 5;
});

console.log(btn);