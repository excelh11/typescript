namespace AbstractNamespace {
   export abstract class Vehicle{
    // 필드선언을 일반으로 해도 되지만, constructor를 써야 자식에게 상속해줄수 있음. - super()사용
      constructor(protected wheelCount: number){}
        abstract updateWheelCount(newWheelCount:number):void;
        showNumberOfWheels(){
            console.log(`This vehicle has ${this.wheelCount} wheels.`);
        }
    }


class Motorcycle extends AbstractNamespace.Vehicle{
    constructor(){
        super(2);
        console.log(`Wheel count updated to ${this.wheelCount}`);
    }
 
    updateWheelCount(newWheelCount: number): void {
        this.wheelCount = newWheelCount;
        console.log(`Wheel count updated to ${this.wheelCount}`);
    }   
}

class Automobile extends AbstractNamespace.Vehicle{
    constructor(){
        super(4);
    }
    updateWheelCount(newWheelCount: number): void {
        this.wheelCount = newWheelCount;
        console.log(`Wheel count updated to ${this.wheelCount}`);
    }
    showNumberOfWheels(): void {
        console.log(`This automobile has ${this.wheelCount} wheels.`);              
    }   
}
const myMotorcycle = new Motorcycle();
myMotorcycle.updateWheelCount(3);
const myAutomobile = new Automobile();
myAutomobile.updateWheelCount(5);

}