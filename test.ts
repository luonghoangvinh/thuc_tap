
interface GreetProp {
    name: string;
    age: number;
}
function greet(person: GreetProp) {
    return "Hello " + person.name;
}

const greatPro: GreetProp[] = [{ name: "Alice", age: 30 }];
console.log(greet(greatPro[0]));
const array: number[] = [1, 2, 3, 4, 5];
array.forEach((value) => {
    console.log(`giá trị: ${value}`);
})
function sum(...numbers:number[]):number{
    numbers=[...numbers,10];
    return numbers.reduce((total, current) => total + current, 0);
}
console.log(sum(1, 2, 3, 4, 5));