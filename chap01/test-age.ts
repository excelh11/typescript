interface User{
    name: string;
    age: number;
}


function canDrive(usr: User){
    console.log("user is ", usr.name);

    if(usr.age >=18){
        console.log(usr.name + " can drive");
    }else{
        console.log(usr.name + " cannot drive");
    }
}

const tom ={
    name: "tom",
    age: 20
}

canDrive(tom);