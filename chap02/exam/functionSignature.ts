type Run = (miles:number)=> boolean;
let runner: Run = function(miles:number):boolean {
        if(miles >10){
            return miles > 10;
        }
        return false;
    }

console.log(runner(9));
console.log(runner(15));