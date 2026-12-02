function multiple(num){
    return num*5
}
multiple.power = 2
console.log(multiple(5))
console.log(multiple.power)
console.log(multiple.prototype)

function createUser(username, score){
    this.username = username
    this.score = score
    console.log(this.username, this.score);
    
}
createUser.prototype.increment = function(){
     this.score++
}




createUser.prototype.printme = function(){
    console.log(`score : ${this.score}`);
    }
 const chai =  new createUser("chai",25)
 const tea = new  createUser("tea",40)
 chai.printme()