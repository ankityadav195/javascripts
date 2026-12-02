function SetNameUser (username){
    this.username = username
    console.log("called");
    
}
function createUser (username , email , password ){
    SetNameUser.call(this,username)
    this.email = email
    this.password = password
 
}
const chai = new createUser("chai",'ankit@123gmail.com', 1234)
console.log(chai);
