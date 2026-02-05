// 1. type이라는 키워드를 사용하여 Point라는 별칭(Alias)을 만듦. 
// 이 이름은 이제 20, 30, 40, 50 중 하나라는 뜻이 됩니다.
type Point = 20 | 30 | 40 | 50;

// 2. 변수 score의 타입을 Point로 지정함.
let score: Point = 20;

console.log(score);