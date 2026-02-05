class Person {
  //  msg: string;

    // constructor(message: string = "") {
    //     this.msg = message;
    // }

    constructor(private readonly msg: string) {}

    speak() {
        // this.msg ="speak " + this.msg;
        console.log(this.msg);
    }
}

const tom = new Person("hello");
// tom.msg = "Hello";
tom.speak();