console.log("สวัสดีครับ");
const name1 = "fluke"
console.log(`I am ${name1}`);
console.log(`I am ${name1}
    and 400 years old `);

// function addTwo(num1, num2) {
//     return num1 + num2;
// }

// // const plusTwo = function (num1 ,num2) {
// //     return num1 + num2;
// // }

// const plusTwo = (num1 ,num2) => {
//     return num1 + num2;
// }

// ทำฟังชันแบบคูณ

const plusTwoVersion2 = (num1, num2) => num1 + num2;

function koonTwo(num1, num2) {
    return num1 * num2;
}

// const koonTwo = function (num1 ,num2) {
//     return num1 * num2;
// }

const koonTwo2 = (num1 ,num2) => {
    return num1 * num2;
}

const koonTwoVersion2 = (num1, num2) => num1 * num2;





////sdfsafsdzc

let mx = Math.max(2,5,6,8);
let mn = Math.min(2,5,6,8);

console.log(mx);
console.log(mn);

const numbers = [100, 200, 400];
console.log(Math.max(numbers));
console.log(Math.max(...numbers));


const numOne = [10, 20, 30];
const numTwo = [40, 50, 60];
const total = [...numOne, ...numTwo];

console.log(total);

//Rest parameters

function user(...userData) {
    console.log(userData);
}

user("fluke", "500", "playPoker", "carDriver", "HeadCacino");

function person(fname, lname, ...hobbies){
    console.log("FirstName :", fname);
    console.log("LastName :", lname);
    console.log("Hobbies :", hobbies);
}

person("peerapat", "sonsang", "sleep", "singing");


const foo = ["one", "two", "three"];
const [red, yellow, green] = foo
console.log(red);
console.log(yellow);
console.log(green);


const students = {
    name: "fluke",
    position: "student",
    age: 21,
}

console.log(students);

const { name, position, age } = students

console.log(name);
console.log(position);
console.log(age);