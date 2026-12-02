JavaScript mein **OOP (Object-Oriented Programming)** samajhne ke liye main tumhe concepts, complete code aur examples ke saath samjhata hoon, Java se compare karke bhi, taaki samajhna easy rahe.

# OOP in JavaScript

OOP ke 4 main pillars hain:

1. Encapsulation
2. Abstraction
3. Inheritance
4. Polymorphism

OOP mein hum code ko **objects aur classes** ke through organize karte hain.

---

## 1. Object kya hota hai?

Object ek aisi entity hai jisme properties (data) aur methods (functions) hote hain.

```javascript
const user = {
    username: "Ankit",
    age: 21,

    greet: function(){
        console.log(`Hello ${this.username}`);
    }
};

console.log(user.username);
user.greet();
```

**Output:**
```text
Ankit
Hello Ankit
```

- `username`, `age` → Properties.
- `greet()` → Method.
- `this` → Current object ko refer karta hai.

---

# 2. Constructor Function

Constructor function ka use multiple objects create karne ke liye kiya ja sakta hai.

```javascript
function User(username, age){
    this.username = username;
    this.age = age;
}

const user1 = new User("Ankit", 21);
const user2 = new User("Rahul", 22);

console.log(user1.username);
console.log(user2.username);
```

### `new` kya karta hai?

Jab tum `new` keyword use karte ho:

1. Ek empty object create hota hai.
2. Object constructor ke prototype se connect hota hai.
3. Constructor ke andar `this` us new object ko refer karta hai.
4. Object return hota hai (jab constructor explicitly koi overriding object return nahi karta).

---

# 3. Class in JavaScript

JavaScript mein `class` keyword se class define kar sakte hain.

```javascript
class User {

    constructor(username, email, password){
        this.username = username;
        this.email = email;
        this.password = password;
    }

    greet(){
        console.log(`Hello ${this.username}`);
    }
}

const user1 = new User("Ankit", "ankit@gmail.com", "12345");

console.log(user1.username);
console.log(user1.email);
user1.greet();
```

### Output:

```text
Ankit
ankit@gmail.com
Hello Ankit
```

- `class` → Blueprint.
- `constructor()` → Object initialize karta hai.
- `this` → Current instance ko refer karta hai.
- `greet()` → Class ka method.

---

# 4. Encapsulation

Encapsulation ka matlab data aur usse related methods ko ek unit (class) mein organize karna aur data access ko control karna.

JavaScript mein `#` se private fields banaye ja sakte hain.

### Complete example:

```javascript
class BankAccount {

    #balance = 0;

    deposit(amount){
        if(amount > 0){
            this.#balance += amount;
        }
    }

    getBalance(){
        return this.#balance;
    }
}

const account = new BankAccount();

account.deposit(5000);

console.log(account.getBalance());
```

**Output:**
```text
5000
```

Agar tum ye karoge:

```javascript
console.log(account.#balance);
```

Toh error aayega, kyunki `#balance` private field hai.

**Benefit:** Data ko direct access se protect karna aur controlled access provide karna.

---

# 5. Abstraction

Abstraction ka matlab unnecessary implementation details ko hide karna aur user ko sirf required functionality provide karna.

JavaScript mein abstraction ko private methods aur public methods ke through implement kar sakte hain.

```javascript
class CoffeeMachine {

    #makeCoffee(){
        console.log("Coffee is being prepared");
    }

    start(){
        this.#makeCoffee();
        console.log("Coffee is ready");
    }
}

const coffee = new CoffeeMachine();

coffee.start();
```

**Output:**
```text
Coffee is being prepared
Coffee is ready
```

Tum `start()` call karte ho, lekin internal `#makeCoffee()` implementation ko directly access nahi karte.

**Benefit:** Implementation details hide karna aur simple interface provide karna.

---

# 6. Inheritance

Inheritance mein ek class doosri class ke properties aur methods ko inherit kar sakti hai.

JavaScript mein `extends` aur `super()` use hote hain.

### Complete example:

```javascript
class User {

    constructor(username){
        this.username = username;
    }

    login(){
        console.log(`${this.username} logged in`);
    }
}

class Teacher extends User {

    constructor(username, subject){
        super(username);
        this.subject = subject;
    }

    teach(){
        console.log(`${this.username} teaches ${this.subject}`);
    }
}

const teacher1 = new Teacher("Ankit", "JavaScript");

teacher1.login();
teacher1.teach();
```

**Output:**
```text
Ankit logged in
Ankit teaches JavaScript
```

### `super()` kya karta hai?

`super()` parent class ke constructor ko call karta hai aur parent ke initialization logic ko execute karta hai.

- `extends` → Parent class inherit karna.
- `super()` → Parent constructor call karna.

---

# 7. Polymorphism

Polymorphism ka matlab ek hi method ka alag-alag objects ke liye alag behavior hona.

JavaScript mein inheritance ke saath method overriding iska ek common example hai.

### Complete example:

```javascript
class Animal {

    speak(){
        console.log("Animal makes a sound");
    }
}

class Dog extends Animal {

    speak(){
        console.log("Dog barks");
    }
}

class Cat extends Animal {

    speak(){
        console.log("Cat meows");
    }
}

const animal = new Animal();
const dog = new Dog();
const cat = new Cat();

animal.speak();
dog.speak();
cat.speak();
```

**Output:**
```text
Animal makes a sound
Dog barks
Cat meows
```

Teeno objects ke paas `speak()` method hai, lekin har object alag behavior perform karta hai.

Isse **Method Overriding** kehte hain.

---

# 8. Prototype in JavaScript

JavaScript prototype-based language hai.

Har object doosre object se properties aur methods inherit kar sakta hai, prototype chain ke through.

```javascript
function User(username){
    this.username = username;
}

User.prototype.greet = function(){
    console.log(`Hello ${this.username}`);
};

const user1 = new User("Ankit");

user1.greet();
```

**Output:**
```text
Hello Ankit
```

Yahan `greet()` method `User.prototype` par hai, isliye `user1` prototype chain ke through ise access kar sakta hai.

JavaScript mein `class` syntax prototype-based inheritance ke upar ek convenient syntax hai.

---

# 9. `this` in JavaScript

`this` ka meaning depend karta hai ki function kaise call hua.

```javascript
const user = {
    username: "Ankit",

    greet(){
        console.log(this.username);
    }
};

user.greet();
```

Output:
```text
Ankit
```

Yahan `this` `user` object ko refer karta hai.

---

# 10. Complete OOP Project Example

Ek chhota sa example jisme Encapsulation, Inheritance aur Polymorphism ek saath use ho rahe hain.

```javascript
class User {

    constructor(username){
        this.username = username;
    }

    login(){
        console.log(`${this.username} logged in`);
    }
}

class Student extends User {

    #marks;

    constructor(username, marks){
        super(username);
        this.#marks = marks;
    }

    showMarks(){
        console.log(`Marks: ${this.#marks}`);
    }

    login(){
        console.log(`${this.username} logged in as Student`);
    }
}

const student1 = new Student("Ankit", 85);

student1.login();
student1.showMarks();
```

**Output:**

```text
Ankit logged in as Student
Marks: 85
```

Is example mein:

| Concept | Code |
|---|---|
| Class | `User`, `Student` |
| Constructor | `constructor()` |
| Inheritance | `extends User` |
| Parent constructor | `super(username)` |
| Encapsulation | `#marks` |
| Polymorphism | `login()` overriding |
| Object | `student1` |

---

## OOP padhne ka order

JavaScript mein OOP seekhne ke liye ye sequence follow karo:

1. Objects
2. `this`
3. Constructor Function
4. `new` keyword
5. Classes
6. Constructor
7. Prototype
8. Prototype Chain
9. Inheritance
10. Encapsulation
11. Abstraction
12. Polymorphism

Agar tum Java mein OOP padh chuke ho, toh JavaScript OOP tumhe comparatively easy lagega, lekin **Prototype aur `this`** ko JavaScript ke context mein zaroor samajhna.

