/**
 * 1. 에러 전담 함수 (반환 타입: never)
 * 이 함수는 항상 예외를 던지므로 결코 값을 반환하는 지점에 도달하지 않습니다.
 */
function reportError(message: string): never {
    throw new Error(message);
}

/**
 * 2. 성인 판별 함수 (반환 타입: boolean)
 */
function adult(age: number): boolean {
    if (age > 18) {
        return true;
    }
    
    if (age < 0) {
        // 여기서 never 타입을 반환하는 함수를 호출합니다.
        // 이 코드가 실행되는 순간 함수는 중단됩니다.
        reportError("나이는 음수가 될 수 없습니다!"); 
    }
    
    return false;
}

// 테스트
console.log(adult(20)); // true
console.log(adult(15)); // false
console.log(adult(-1)); // 여기서 프로그램이 멈추며 에러 메시지 출력