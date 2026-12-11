const car = {
  brand: "Toyota",
  year: 2024,
  colors: ["White", "Black", "Silver"],
  isElectric: false,
};
console.log(car);

console.log(typeof car);
console.log(car.colors[0]);
console.log(car["isElectric"]);

console.log(car.brand);
console.log((car.brand = "Honda"));

car.model = "Civic";
console.log(car);