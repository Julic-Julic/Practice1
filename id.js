/*
let name = prompt("Введите ваше имя:");
let surname = prompt("Введите вашу фамилию:");
let age = prompt("Введите ваш возраст:");
console.log(`Привет, ${name} ${surname}! Тебе ${age} лет.`);
alert(`Привет, ${name} ${surname}! Тебе ${age} лет.`);
*/

/*
const input = prompt("Введите строку:");
const num = Number(input);
if (isNaN(num)) {
    console.log(`"${input}" - не является числом`);
} else {
    console.log(
        !Number.isInteger(num) ? 
        `"${input}" - дробное число` :
        `Число ${num} - ${num % 2 === 0 ? 'чётное' : 'нечётное'}`
    );
}
*/


const name = prompt("Как вас зовут?");
const age = parseInt(prompt("Сколько вам лет?"));

const message = age < 18 ? 
    `Привет, ${name}! Ты ещё школьник.` :
    age <= 65 ? 
    `Привет, ${name}! Ты взрослый человек, заходи.` :
    `Привет, ${name}! Для возрастных лиц у нас скидки.`;

console.log(message);