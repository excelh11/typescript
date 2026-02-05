function eat(calories:number){
    console.log(`Eating ${calories} calories`);
}

function sleepIn(hours:number): void{
    console.log(`Sleeping for ${hours} hours`);
}

let ate = eat(500); // ate is of type void
let slept = sleepIn(8); // slept is of type void
console.log(ate); // Output: undefined
console.log(slept); // Output: undefined