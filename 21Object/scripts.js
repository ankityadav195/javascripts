// const math = Math.PI
// console.log(math)

const descritpter = Object.getOwnPropertyDescriptor(Math,"PI")
// console.log(descritpter);

const chai = {
    name: "ginger chai",
    price:"150",
    isAvilable : true
}
console.log(Object.getOwnPropertyDescriptor(chai,"name"));


// Object.defineProperty(chai,'name',{
//     writable :  false,
//     enumerable : false ,
    

// })
// console.log(Object.getOwnPropertyDescriptor(chai,"name"));

for (let [key, value] of Object.entries(chai)) {
    if(typeof value != 'function'){

        console.log(`${key} : ${value}`);
    }
    
}
