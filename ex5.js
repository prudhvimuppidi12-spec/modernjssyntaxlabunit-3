const anotherCar = {
  make: 'Toyota',
  model: 'RAV4',
};

const myCar = { ...anotherCar };

myCar.make = 'Honda';
myCar.model = 'Civic';

console.log("Original:", anotherCar);
console.log("My Car:", myCar);
