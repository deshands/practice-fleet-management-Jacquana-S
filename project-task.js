/*

What this program does:
- Defines a Vehicle class (blueprint) with properties: type, make, model, year, mileage (default 0)
- Adds two methods:
    • drive(distance): updates mileage by a positive distance
    • getDetails(): returns a formatted string with vehicle info
- Instantiates 3 vehicles, simulates trips, and prints updated details

Concepts demonstrated:
- class, constructor, this, default parameter
- methods that update object state
- clean, reusable design that matches single responsibility
*/

// 1) Class Definition
class Vehicle {
  constructor(type, make, model, year, mileage = 0) {
    this.type = type;
    this.make = make;
    this.model = model;
    this.year = year;
    this.mileage = mileage; // default starts at 0 unless provided
  }

  // Updates the vehicle's mileage by a positive distance
  drive(distance) {
    // simple guard so we don't add bad values
    if (typeof distance !== "number" || distance <= 0) {
      console.log("drive(distance) requires a positive number.");
      return;
    }
    this.mileage += distance;
  }

  // Returns a readable summary of this vehicle
  getDetails() {
    return `${this.year} ${this.make} ${this.model} (${this.type}) - Mileage: ${this.mileage} miles`;
  }
}

// 2) Create vehicles (instances)
const car = new Vehicle("Car", "Toyota", "Camry", 2018);        // mileage defaults to 0
const truck = new Vehicle("Truck", "Ford", "F-150", 2020, 10);  // example starting mileage
const motorcycle = new Vehicle("Motorcycle", "Honda", "CBR600RR", 2022);

// 3) Simulate trips
car.drive(120);         // +120 miles
truck.drive(250);       // +250 miles (started at 10)
motorcycle.drive(75);   // +75 miles

// 4) Print updated details
console.log(car.getDetails());
console.log(truck.getDetails());
console.log(motorcycle.getDetails());

