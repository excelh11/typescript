interface HasLength {
    length: number;// length속성의 값이 숫자라는것. 
}

// T는 반드시 length 속성을 가진 타입(HasLength)이어야 한다고 제약을 겁니다.
function getLength<T extends HasLength>(arg: T): number {
    return arg.length; 
}

console.log(getLength<string>("Hello, TypeScript!")); // ✅ 정상: string은 length가 있음
console.log(getLength<string[]>(["a", "b"]));         // ✅ 정상: 배열은 length가 있음