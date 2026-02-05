class Speaker{
        constructor(private message: string, private name: string){}

    get Message(){
        if(!this.message.includes(this.name)){
            throw Error("Message does not include the speaker's name.");
        }
        return this.message;
    }

    set Message(val: string){
        let tmpMessage = val;
        if(!val.includes(this.name)){
            tmpMessage = `${this.name} says: ${val}`;
        }
        this.message = tmpMessage;
    }
    }

    const speaker = new Speaker("bye~", "jhon");
    speaker.Message = "hello";
    console.log(speaker.Message);