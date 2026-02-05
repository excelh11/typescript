// 1. literal 변수에는 오직 이 3가지 글자만 올 수 있다고 선언함
let literal: "tom" | "jia" | "sujin"; 

// 2. "sujin"은 허용 목록에 있으므로 통과!, 우선순위에 따라 "tom"이 아닌 "sujin"이 할당됨
literal = "sujin"; 

// 3. 만약 literal = "anna" 라고 쓰면?
// 에러 발생: Type '"anna"' is not assignable to type '"tom" | "jia" | "sujin"'.

console.log(literal); // sujin