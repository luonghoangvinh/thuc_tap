
// 1. Interface
//=====================================================

interface Animal {
    name: string;
    speak(): void;
}


// 2. Abstract Class
//=====================================================

abstract class LivingThing {

    constructor(
        protected species: string
    ) { }

    abstract move(): void;

    getSpecies(): string {
        return this.species;
    }
}


// 3. Class + Inheritance + Interface
//=====================================================

class Dog extends LivingThing implements Animal {

    // public
    public name: string;

    // private
    private age: number;

    // protected
    protected color: string;

    // readonly
    readonly id: number;

    constructor(
        id: number,
        name: string,
        age: number,
        color: string
    ) {
        super("Dog");

        this.id = id;
        this.name = name;
        this.age = age;
        this.color = color;
    }

    speak(): void {
        console.log(`${this.name} says Woof!`);
    }

    move(): void {
        console.log(`${this.name} is running`);
    }

    public getAge(): number {
        return this.age;
    }

    protected getColor(): string {
        return this.color;
    }
}

const dog = new Dog(
    1,
    "Lucky",
    3,
    "Brown"
);

dog.speak();
dog.move();

console.log(dog.name);
console.log(dog.getAge());

// 4. Inheritance
//=====================================================

class Husky extends Dog {

    constructor(
        id: number,
        name: string,
        age: number
    ) {
        super(id, name, age, "White");
    }

    showColor() {
        console.log(this.getSpecies());
        console.log(this.getColor());
    }

}

const husky = new Husky(
    2,
    "Snow",
    2
);

husky.speak();
husky.move();


// 5. Generic Function
//=====================================================

function firstElement<T>(
    arr: T[]
): T {

    return arr[0];
}

console.log(firstElement([1, 2, 3]));
console.log(firstElement(["A", "B"]));


// 6. Generic Class
//=====================================================

class Box<T> {

    constructor(
        private value: T
    ) { }

    getValue(): T {
        return this.value;
    }
}

const numberBox = new Box<number>(100);
const stringBox = new Box<string>("Hello");

console.log(numberBox.getValue());
console.log(stringBox.getValue());


// 7. Generic Interface
//=====================================================

interface ApiResponse<T> {

    success: boolean;

    data: T;
}

const response: ApiResponse<Dog> = {
    success: true,
    data: dog
};

console.log(response.data.name);

// 8. keyof
//=====================================================

interface User {
    id: number;
    username: string;
    email: string;
}

type UserKey = keyof User;

function getValue<T, K extends keyof T>(
    obj: T,
    key: K
) {

    return obj[key];
}

const user: User = {
    id: 1,
    username: "vinh",
    email: "abc@gmail.com"
};

console.log(getValue(user, "username"));

// 9. typeof
//=====================================================

const student = {
    id: 100,
    name: "Alice",
    score: 9
};

type Student = typeof student;

const student2: Student = {
    id: 101,
    name: "Bob",
    score: 10
};


// 10. Partial
//=====================================================

type PartialUser = Partial<User>;
const updateUser: PartialUser = {
    email: "new@gmail.com"
};


// 11. Required
//=====================================================

type RequiredUser = Required<User>;
const fullUser: RequiredUser = {
    id: 2,
    username: "admin",
    email: "admin@gmail.com"
};

// 12. Readonly
//=====================================================

type ReadonlyUser = Readonly<User>;
const readonlyUser: ReadonlyUser = {
    id: 1,
    username: "readonly",
    email: "readonly@gmail.com"
};


// 13. Pick
//=====================================================
type UserLogin = Pick<
    User,
    "username" | "email"
>;
const loginInfo: UserLogin = {
    username: "vinh",
    email: "abc@gmail.com"
};


// 14. Omit
//=====================================================
type UserWithoutEmail = Omit<
    User,
    "email"
>;
const user2: UserWithoutEmail = {
    id: 3,
    username: "guest"
};


// 15. Record
//=====================================================
type Role = "admin" | "user" | "guest";
const permissions: Record<Role, string[]> = {
    admin: ["create", "delete", "update"],
    user: ["read"],
    guest: ["view"]
};

console.log(permissions.admin);

// 16. Generic Constraint
//=====================================================
interface HasId {
    id: number;
}

function printId<T extends HasId>(
    obj: T
) {
    console.log(obj.id);
}
printId(user);

printId(student);

// 17. Generic + keyof
//=====================================================

function updateField<
    T,
    K extends keyof T
>(
    obj: T,
    key: K,
    value: T[K]
) {
    obj[key] = value;
}

updateField(
    user,
    "username",
    "newUser"
);

console.log(user);


// 18. Generic Repository
//=====================================================
class Repository<T extends HasId> {
    private data: T[] = [];
    add(item: T) {

        this.data.push(item);
    }
    getAll() {
        return this.data;
    }
    findById(id: number) {
        return this.data.find(
            item => item.id === id
        );
    }
}

const repo = new Repository<User>();
repo.add(user);
repo.add({
    id: 5,
    username: "abc",
    email: "abc@gmail.com"
});

console.log(repo.getAll());

console.log(repo.findById(5));

console.log("========== END ==========");