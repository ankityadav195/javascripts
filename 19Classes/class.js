// class user {
//     constructor ( username , email, password ){
//         this.username = username 
//         this.email = email
//         this.password = password
//     }
//     encrypassword(){
//           return `${this.password}abc`
//     }
//     changeUserName (){
//         return `${this.username.toUpperCase()}`
//     }
// }

// const chai = new user('chai' ,'nakit' ,'123')
// console.log(chai.encrypassword());
// console.log(chai.changeUserName());

// behind the secne 

function user ( username , email, password){
   this.username = username 
        this.email = email
        this.password = password
}

user.prototype.encrypassword = function(){
         return `${this.password}abc`
}
user.prototype.changeUserName = function(){
       return `${this.username.toUpperCase()}`
}

const tea = new user('chai' ,'nakit' ,'123')
console.log(tea.encrypassword());
console.log(tea.changeUserName());