class ClassA{
    static typeName:string;
    constructor(){}

    static getFullName(){
        return "ClassA " + this.typeName;
    }
}

const a = new ClassA();
console.log(ClassA.getFullName());

// --------------------------------
class Runner{
    static lastRunTypeName:string;
    constructor(private typeName:string){}
    run(){
        Runner.lastRunTypeName = this.typeName;
        console.log(`${this.typeName} is running...`);
    }
}

const runner1 = new Runner("fast");
const runner2 = new Runner("slow");

runner1.run();
runner2.run();

console.log(Runner.lastRunTypeName);