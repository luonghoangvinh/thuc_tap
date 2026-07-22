//string
const message: string = "practice typescript";

//enum
enum Gender{
    Male,//0
    Female,//1
    NonBinary//2
}

enum Direction{
    Up = "UP",
    Down = "DOWN",
    Left = "LEFT",
    Right = "RIGHT"
}
//tuple
const stat: [number, string, boolean] = [42, "hello", true];
//object type
const person:{
    name:string,
    age:number,
    jlptLevel:"N5" | "N4" | "N3" | "N2" | "N1",
    gender: Gender
} = {
    name: "Alice",
    age: 30,
    jlptLevel: "N2",
    gender: Gender.NonBinary
};
const testType:string|number="test";

function typeOf(type: unknown, loop?:number): string {
    if(!loop) loop=1;
    if(typeof type==="string"){
        return "string ".repeat(loop);
    } else if(typeof type==="number"){
        return "number ".repeat(loop);
    }
    return "unknown ".repeat(loop);
}

console.log(message);
console.log(stat);
console.log(person);
console.log(`person name: ${person.name}, age: ${person.age}, jlptLevel: ${person.jlptLevel}`);
switch(person.gender){
    case Gender.Male:
        console.log("Gender: Male");
        break;
    case Gender.Female:
        console.log("Gender: Female");
        break;
    case Gender.NonBinary:
        console.log("Gender: NonBinary");
        break;
    default:
        console.log("Gender: Unknown");
        break;
}

console.log(typeOf(testType));
console.log(typeOf(42,3));
console.log(Gender.Male);
console.log(Direction.Up);