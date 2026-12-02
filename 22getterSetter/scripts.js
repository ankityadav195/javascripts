class user {
    constructor(email, password) {
        this.email = email,
            this.password = password
    }

    
    get email (){
        return this._email.toUpperCase()
    }
    set email(value){
        this._email = value
    }


    get password() {
        // return this._password.toUpperCase()
        return `${this._password}ankit`

    }

    set password(value){
        this._password = value.toLowerCase()
    }

}
const ankit = new user('ankit', 'abc')
console.log(ankit.password);
console.log(ankit.email);
