// lecxical scrope
// yeh aapne parent se le skta hai value par apne nhi de skta even parent ke scrope  ke ander hi apne bhai ki value bhi inherite nhi kar skta hai



// function outer() {
//     let username = 'hitesh'
//     function inner() {
//         let secret = "my123"
//         console.log("inner", username);

//     }
//     function twoinner() {

//         console.log("inner", username);
//         console.log(secret);
        

//     }
//     inner()
//     twoinner()
// }
// outer()
// console.log("Too outer ",username);


// Closure

// function makeFun (){
//     const name = "ram"
//     function display (){
//         console.log(name);
        
//     }
//     return display;
// }
// const myFun = makeFun()
// myFun()


// when a myFun then makeFun ka sara lexical scrope uth jayega .. khali uske ander ka nhi jayega vo ... sab ka sab jayega vo 

// document.getElementById('green').onclick = function(){
//     document.body.style.backgroundColor = 'green'
// }
// document.getElementById('orange').onclick = function(){
//     document.body.style.backgroundColor = 'orange'
// }


// lexiacal scrope
function clickHandle (color){
            //     document.body.style.backgroundColor = `${color}`

    return function(){
            document.body.style.backgroundColor = `${color}`

    }
}
document.getElementById('orange').onclick = clickHandle("orange")
document.getElementById('green').onclick = clickHandle("green")