const person = {
  firstName: "John",
  lastName: "Doe",
  age: 30
};

const { firstName, age } = person;

console.log(firstName); 
console.log(age);     

const { lastName: surname, country = "Nigeria" } = person;

console.log(surname); 
console.log(country);