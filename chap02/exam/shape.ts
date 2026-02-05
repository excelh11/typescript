class Person{
    name:string;
}

const jia: {name:string} = {
    name: "jia"
};

const person: Person = jia; // OK: jia has all properties required by Person
console.log(person);
