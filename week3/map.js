// map คือการสร้าง array ใหม่ จาก array เดิม

const numbers = [1, 2, 3];

// const double = numbers.map( (i) => { return i*2 } )
const double = numbers.map( (num) => num*2);

console.log(double);
console.log(numbers);


//filter()

const com = [
    {ram: 4, hdd: 100},
    {ram: 8, hdd: 200},
    {ram: 16, hdd: 300},
    {ram: 32, hdd: 400},
    {ram: 64, hdd: 500},
];

const newCom = com.filter(
    (com) => com.ram > 16,
);

console.log(newCom);

const ihvecpu= com.filter( (c) => c.ram === 32 );

const ihvecpu1 = ihvecpu.map( (num) => num);

console.log(ihvecpu1);

console.log(ihvecpu);