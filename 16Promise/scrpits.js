// fetch('https://google.com') . then() .catch(). finally()

const promiseOne = new Promise(function (resolve, reject) {
    setTimeout(function () {
        console.log("Async tast is compelete");
        resolve()

    }, 1000)

});
promiseOne.then(function () {
    console.log("Promise consumed")
})

new Promise(function (resolve, reject) {
    setTimeout(function () {
        console.log("Async Task");
        resolve();
    }, 1000)

}).then(function () {
    console.log("Async is resolved");

})

const kk = new Promise(function (resolve, reject) {
    setTimeout(function () {
        console.log("third ")
        resolve({ username: "chai", email: "966484954@gmail.com" })

    }, 1000)


})

kk.then(function (user) {
    console.log(user)
})


const promiseFour = new Promise(function (resolve, reject) {

    setTimeout(function () {
        let error = false
        if (!error) {
            resolve({ username: "hitesh", password: "1234" })

        }
        else {
            reject('Error : something is wrong')
        }

    }, 1000)
})
promiseFour.then((user) => {
    console.log(user)
    return user.username

})

    .then((username) => {
        console.log(username);

    })
    .catch((error) => {
        console.log(error);

    })
    .finally(()=> console.log("The promise either resolved or reject Finally"))

 const promiseFive = new Promise(( resolve, reject)=>{
    setTimeout(()=>{
        let error = false
        if (!error) {
            resolve("Not Error")

        }
        else{
            reject("Something is wrong ");
            
        }

    },1000)
 })
 async function consumePromisefive(params) {
    try {
        const response = await promiseFive
    console.log(response);
    } catch (error) {
        console.log(error);
        
    }
    
 }
 consumePromisefive()

async function getAllUers() {
     try {
        const response = await fetch('https://api.github.com/users/ankityadav195')
      const data = response.json()
      console.log(data);
     } catch (error) {
        console.log(error);
        
     }
      
}
getAllUers()

async function getAllUers() {                  
    try {
     const response = await fetch('https://api.github.com/users/ankityadav195')
     const data = await response.json()
     console.log(data);
    } catch (error) {
        console.log("E : error");
        
    }
     
}
getAllUers()

fetch = ('https://api.github.com/users/ankityadav195')
.then((response) =>{
    return response.json()

})
.then((data)=>{
console.log(data);

})

.catch((error)=> console.log(error))