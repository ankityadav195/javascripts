const myname = 'ankit      '
const surname = 'yadav    '
// console.log(myname.truelength());


const myhero = ['thor', 'spiderman ']

let heroPower = {
    thor: 'hammer',
    spiderman : 'sling',

    getspiderMan : function(){
        console.log(`spider power is ${this.spiderman}`);
        
    }
}
Object.prototype.ankit = function(){
    console.log(`ankit is present in object `);
    
}

Array.prototype.hyyankit = function(){
    console.log(`hyy ankit present in array `);
    
}
// heroPower.ankit()
// myhero.ankit()
// myhero.hyyankit()
// heroPower.hyyankit()



// inheritance 

const user = {
    name : "chai",
    email : "chai@gmail.com"
}
const teacher= {
    makevidero : true
}
const teachingSupport = { 
    isAvaible :false
}
const TaSupport  = {
    makeAssigment : 'JS assigment ',
    fulltime : true,
    __proto__ : teachingSupport
}
teacher.__proto__ = user

// modern type 

Object.setPrototypeOf (teachingSupport,teacher)








let AnotherName = "ChaiOrCode     "

String.prototype.trueLength = function(){
    console.log(`${this}`);
    // console.log(`${this.myname}`);
    console.log(`True length is:  ${this.trim().length}`);
    
}

//  jo call kar rha hai yeh isko prefer karega 
// AnotherName.trueLength()
"ankit         ".trueLength();