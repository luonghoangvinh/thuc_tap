
//1.CLASS
// Khai báo class
class Student {

    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    study() {
        console.log(`${this.name} is studying.`);
    }
}

const student1 = new Student("Vinh", 20);

student1.study();

console.log(student1.name);
console.log(student1.age);


//=====================================

class Car {

    brand: string;
    model: string;
    year: number;

    constructor(
        brand: string,
        model: string,
        year: number
    ) {
        this.brand = brand;
        this.model = model;
        this.year = year;
    }

    display() {
        console.log(
            `${this.brand} ${this.model} (${this.year})`
        );
    }
}

const car = new Car(
    "Toyota",
    "Camry",
    2024
);

car.display();

/*
 * 02 - INHERITANCE (KẾ THỪA)
 */

/*
    extends
    super()
    override
    instanceof
*/
//Ví dụ 1 - Kế thừa cơ bản


class Animal {
    name: string;
    constructor(name: string) {
        this.name = name;
    }
    move(): void {
        console.log(`${this.name} is moving.`);
    }
}

class Dog extends Animal {
    bark(): void {
        console.log(`${this.name} says Woof!`);
    }

}

const dog = new Dog("Lucky");

dog.move();
dog.bark();

console.log("--------------------");

/*
 * Ví dụ 2 - super()
 */

class Vehicle {
    brand: string;
    constructor(brand: string) {
        this.brand = brand;
    }
}

class Car2 extends Vehicle {
    model: string;
    constructor(
        brand: string,
        model: string
    ) {
        super(brand);
        this.model = model;
    }

    display() {
        console.log(
            `${this.brand} ${this.model}`
        );
    }
}

const car2 = new Car2(
    "Toyota",
    "Camry"
);
car2.display();
console.log("--------------------");


//Ví dụ 3 - Override Method


class Bird {
    fly() {
        console.log("Bird is flying.");
    }

}

class Eagle extends Bird {
    override fly() {
        console.log("Eagle flies very fast.");
    }

}

const eagle = new Eagle();
eagle.fly();
console.log("--------------------");

//Ví dụ 4 - Đa hình

class Shape {

    draw() {
        console.log("Drawing shape");
    }

}

class Circle extends Shape {

    override draw() {
        console.log("Drawing circle");
    }

}

class Rectangle extends Shape {

    override draw() {
        console.log("Drawing rectangle");
    }

}

const shapes: Shape[] = [

    new Circle(),

    new Rectangle(),

    new Shape()

];

for (const shape of shapes) {

    shape.draw();

}

console.log("--------------------");

/*
 * Ví dụ 5 - instanceof
 */

console.log(dog instanceof Dog);
console.log(dog instanceof Animal);

console.log(car2 instanceof Vehicle);

console.log("--------------------");

/*
Ví dụ 6 - Nhiều cấp kế thừa
 */

class LivingThing {

    eat() {
        console.log("Eating...");
    }
}

class Animal2 extends LivingThing {
    sleep() {
        console.log("Sleeping...");
    }

}

class Cat extends Animal2 {
    meow() {
        console.log("Meow...");
    }
}

const cat = new Cat();
cat.eat();
cat.sleep();
cat.meow();
console.log("--------------------");


class Person {

    constructor(
        public name: string
    ) { }

    introduce() {
        console.log(`Hi, I'm ${this.name}`);
    }

}

class Employee extends Person {

    constructor(
        name: string,
        public salary: number
    ) {
        super(name);
    }

    work() {
        console.log(`${this.name} is working.`);
    }

}

class Manager extends Employee {

    constructor(
        name: string,
        salary: number,
        public department: string
    ) {
        super(name, salary);
    }

    manage() {
        console.log(
            `${this.name} manages ${this.department}`
        );
    }

}

const manager = new Manager(
    "Vinh",
    2000,
    "IT"
);

manager.introduce();

manager.work();

manager.manage();

console.log("--------------------");
