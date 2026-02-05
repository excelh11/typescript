// 1. 고객 관리 관련 네임스페이스
namespace CustomerSystem {
    // export가 없으면 외부(다른 네임스페이스 포함)에서 접근 불가
    class PrivateLogger {
        log(msg: string) { console.log(`[Customer Log]: ${msg}`); }
    }

    // 외부에서 사용하려면 export 키워드가 필수!
    export class Manager {
        constructor(public name: string) {
            new PrivateLogger().log(`고객 ${name} 생성됨`);
        }
    }
}

// 2. 주문 관리 관련 네임스페이스
namespace OrderSystem {
    export class Manager {
        constructor(public orderId: number) {
            console.log(`주문 ID: ${orderId} 처리 중...`);
        }
    }

    // 오류 발생 지점 확인하기
    // const logger = new PrivateLogger(); 
    // ❌ 에러: 'PrivateLogger' 이름은 CustomerSystem에만 존재하므로 여기선 보이지 않음.
    
    // const customer = new Manager("Kim"); 
    // ⚠️ 주의: 여기서 Manager는 OrderSystem의 Manager를 의미함.
    const orderNode2 = new OrderSystem.Manager(555);
}

// 3. 외부에서 사용 시
const customerNode = new CustomerSystem.Manager("이순신");
const orderNode = new OrderSystem.Manager(101);