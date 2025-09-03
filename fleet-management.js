// Vehicle class definition
class Vehicle {
  constructor(type, make, model, year, mileage = 0) {
    this.type = type;
    this.make = make;
    this.model = model;
    this.year = year;
    this.mileage = mileage;
  }

  // Method to simulate driving the vehicle
  drive(distance) {
    if (distance > 0) {
      this.mileage += distance;
      console.log(`${this.make} ${this.model} drove ${distance} miles.`);
    } else {
      console.log("Distance must be greater than 0.");
    }
  }

  // Method to return formatted vehicle details
  getDetails() {
    return `${this.year} ${this.make} ${this.model} (${this.type}) - Mileage: ${this.mileage} miles`;
  }
}

// Create and test vehicles
const car = new Vehicle("Car", "Toyota", "Corolla", 2020);
const truck = new Vehicle("Truck", "Ford", "F-150", 2018);
const motorcycle = new Vehicle("Motorcycle", "Honda", "CBR500R", 2022);

// Simulate driving
car.drive(150);
truck.drive(300);
motorcycle.drive(75);

// Print details
console.log(car.getDetails());
console.log(truck.getDetails());
console.log(motorcycle.getDetails());
