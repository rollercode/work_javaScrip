let fruits = ["มะม่วง", "ทุเรียน", "มังคุด", "เงาะ"];

console.log(fruits.includes("ทุเรียน"));
console.log(fruits.join("/"));

console.log(fruits.reverse());
console.log(fruits.slice());

console.log(fruits.reverse());
console.log(fruits.slice(0, 2));
console.log(fruits.slice(1, 4));

let prices = [250, 45, 1200, 80, 300];
let sortDefault = prices.sort();
console.log(sortDefault);

let sortPricesAsc = prices.sort((a, b) => a - b);
console.log(sortPricesAsc);

let sortPricesDesc = prices.sort((a, b) => b - a);
console.log(sortPricesDesc);