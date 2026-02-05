# TypeScript 기본 문법 예제

TypeScript를 학습하기 위해 알아야 할 기본 문법들을 예제와 함께 정리했습니다.

## 목차

1. [기본 타입 (Basic Types)](#1-기본-타입-basic-types)
2. [변수 선언과 타입 지정](#2-변수-선언과-타입-지정)
3. [함수 (Functions)](#3-함수-functions)
4. [인터페이스 (Interfaces)](#4-인터페이스-interfaces)
5. [클래스 (Classes)](#5-클래스-classes)
6. [유니온 타입 (Union Types)](#6-유니온-타입-union-types)
7. [제네릭 (Generics)](#7-제네릭-generics)
8. [고급 타입 (Advanced Types)](#8-고급-타입-advanced-types)

---

## 1. 기본 타입 (Basic Types)

TypeScript의 기본 타입에 대해 알아봅니다.

![기본 타입](images/1.png)

### 예제 코드

```typescript
// 숫자 타입
let a: number = 5;
let b: number = 6;
console.log(a + b); // 11

// 문자열 타입
let name: string = "TypeScript";

// 불리언 타입
let isActive: boolean = true;

// 배열 타입
let numbers: number[] = [1, 2, 3, 4, 5];
let names: Array<string> = ["Alice", "Bob", "Charlie"];
```

---

## 2. 변수 선언과 타입 지정

변수를 선언하고 타입을 지정하는 방법을 학습합니다.

![변수 선언과 타입 지정](images/2.png)

### 예제 코드

```typescript
// let: 재할당 가능
let count: number = 0;
count = 10; // ✅ 가능

// const: 재할당 불가능
const PI: number = 3.14159;
// PI = 3.14; // ❌ 에러

// 타입 추론
let age = 25; // number로 추론
let message = "Hello"; // string으로 추론
```

---

## 3. 함수 (Functions)

함수의 타입 지정과 시그니처에 대해 알아봅니다.

![함수](images/3.png)

### 예제 코드

```typescript
// 함수 타입 정의
type Run = (miles: number) => boolean;

let runner: Run = function(miles: number): boolean {
    if(miles > 10) {
        return miles > 10;
    }
    return false;
}

console.log(runner(9));  // false
console.log(runner(15)); // true

// 함수 시그니처
function greet(name: string): string {
    return `Hello, ${name}!`;
}

// 화살표 함수
const add = (a: number, b: number): number => {
    return a + b;
};
```

---

## 4. 인터페이스 (Interfaces)

인터페이스를 사용하여 객체의 구조를 정의하는 방법을 학습합니다.

![인터페이스](images/4.png)

### 예제 코드

```typescript
// 기본 인터페이스
interface User {
    name: string;
    age: number;
}

function canDrive(usr: User) {
    console.log("user is ", usr.name);
    
    if(usr.age >= 18) {
        console.log(usr.name + " can drive");
    } else {
        console.log(usr.name + " cannot drive");
    }
}

const tom = {
    name: "tom",
    age: 20
}

canDrive(tom); // user is tom, tom can drive

// 메서드를 포함한 인터페이스
interface Employee {
    name: string;
    id: number;
    isManager: boolean;
    getUniqueId: () => string;
}

const linda: Employee = {
    name: "linda",
    id: 2,
    isManager: false,
    getUniqueId: (): string => {
        let uniqueId = linda.id + "-" + linda.name;
        if (!linda.isManager) {
            return "emp-" + uniqueId;
        }
        return uniqueId;
    }
}
console.log(linda.getUniqueId()); // emp-2-linda
```

---

## 5. 클래스 (Classes)

클래스를 정의하고 사용하는 방법을 알아봅니다.

![클래스](images/5.png)

### 예제 코드

```typescript
// 기본 클래스
class Person {
    constructor(private readonly msg: string) {}
    
    speak() {
        console.log(this.msg);
    }
}

const tom = new Person("hello");
tom.speak(); // hello

// 클래스 상속
class Vehicle {
    constructor(protected wheelCount: number) {}
    
    showNumberOfWheels() {
        console.log(`This vehicle has ${this.wheelCount} wheels.`);
    }
}

class Motorcycle extends Vehicle {
    constructor() {
        super(2);
    }
    
    updateWheelCount(newWheelCount: number) {
        this.wheelCount = newWheelCount; // protected이므로 접근 가능
    }
}

class Automobile extends Vehicle {
    constructor() {
        super(4);
    }
}

const myMotorcycle = new Motorcycle();
myMotorcycle.showNumberOfWheels(); // This vehicle has 2 wheels.

const myAutomobile = new Automobile();
myAutomobile.showNumberOfWheels(); // This vehicle has 4 wheels.
```

---

## 6. 유니온 타입 (Union Types)

여러 타입 중 하나를 허용하는 유니온 타입을 학습합니다.

![유니온 타입](images/6.png)

### 예제 코드

```typescript
// 유니온 타입
let unionObj: null | { name: string } = null;
unionObj = { name: 'jon' };

console.log(unionObj); // { name: 'jon' }

// 여러 타입 허용
let value: string | number;
value = "Hello";  // ✅ 가능
value = 42;       // ✅ 가능
// value = true;  // ❌ 에러

// 함수에서 유니온 타입 사용
function printId(id: number | string) {
    console.log("Your ID is: " + id);
}

printId(101);      // Your ID is: 101
printId("202");    // Your ID is: 202
```

---

## 7. 제네릭 (Generics)

제네릭을 사용하여 재사용 가능한 타입을 만드는 방법을 알아봅니다.

![제네릭](images/7.png)

### 예제 코드

```typescript
// 제네릭 인터페이스
interface HasLength {
    length: number;
}

// 제네릭 함수 with 제약 조건
function getLength<T extends HasLength>(arg: T): number {
    return arg.length;
}

console.log(getLength<string>("Hello, TypeScript!")); // 19
console.log(getLength<string[]>(["a", "b"]));         // 2

// 기본 제네릭 함수
function identity<T>(arg: T): T {
    return arg;
}

let output1 = identity<string>("myString"); // 타입: string
let output2 = identity<number>(123);        // 타입: number
```

---

## 8. 고급 타입 (Advanced Types)

인터섹션 타입, 리터럴 타입 등 고급 타입에 대해 학습합니다.

![고급 타입](images/8.png)

### 예제 코드

```typescript
// 인터섹션 타입 (Intersection Types)
let obj: { name: string } & { age: number } = {
    name: 'jia',
    age: 30
};

console.log(obj); // { name: 'jia', age: 30 }

// 리터럴 타입
type Direction = "up" | "down" | "left" | "right";
let move: Direction = "up"; // ✅ 가능
// let move2: Direction = "diagonal"; // ❌ 에러

// never 타입
function throwError(message: string): never {
    throw new Error(message);
}

// unknown 타입
let userInput: unknown;
userInput = 5;
userInput = "Hello";

// any와 달리 타입 체크가 필요
if (typeof userInput === "string") {
    let text: string = userInput; // ✅ 타입 체크 후 사용 가능
}
```

---

## 프로젝트 구조

```
typescript/
├── chap01/              # 1장: 기본 타입과 변수
│   ├── string-vs-number.ts
│   └── test-age.ts
├── chap02/              # 2장: 고급 타입과 클래스
│   └── exam/
│       ├── classes.ts
│       ├── interface.ts
│       ├── union.ts
│       ├── functionGeneric.ts
│       ├── intersection.ts
│       └── ...
├── images/              # 예제 이미지
│   ├── 1.png
│   ├── 2.png
│   ├── ...
│   └── 8.png
└── README.md
```

---

## 실행 방법

각 예제 파일을 실행하려면:

```bash
# TypeScript 컴파일
tsc 파일명.ts

# 실행
node 파일명.js
```

또는 `ts-node`를 사용하여 직접 실행:

```bash
npx ts-node 파일명.ts
```

---

## 참고 자료

- [TypeScript 공식 문서](https://www.typescriptlang.org/docs/)
- [TypeScript 핸드북](https://www.typescriptlang.org/docs/handbook/intro.html)

---

## 라이선스

이 프로젝트는 학습 목적으로 제작되었습니다.
