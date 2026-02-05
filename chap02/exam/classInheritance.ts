class Vehicle{
    constructor(protected wheelCount: number){}
    showNumberOfWheels() {
        console.log(`This vehicle has ${this.wheelCount} wheels.`);
    }
}

class Motorcycle extends Vehicle {
    constructor() {
        super(2);
    }
    updateWheelCount(newWheelCount: number) {
       this.wheelCount = newWheelCount; // private이기 때문에 접근 불가

    }   
}

class Automobile extends Vehicle {
    constructor() {
        super(4);
    }
}
const myMotorcycle = new Motorcycle();
myMotorcycle.showNumberOfWheels(); 
const myAutomobile = new Automobile();
myAutomobile.showNumberOfWheels();