class Car {
    constructor(brand, model, year) {
        this.brand = brand;
        this.model = model;
        thid.year = year;
    }
    displaInfo() {
        return `${this.year} ${this.brand} ${this.model}`;
    }
}

const car1 = new Car("Toyoota", "Corolla", 2020);
const car2 = new Car("Honda", "Civic", 2022);

console.log(car1.displaInfo());
console.log(car1.displaInfo());