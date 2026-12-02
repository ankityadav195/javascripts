const user = {
    _email: 'email',
    _password: 'password',

    get email() {
        return this._email.toUpperCase();

    },
    set email(value) {
        this._email = value

    }
}
const ankit = Object.create(user)//Object.create i sa factory value
console.log(ankit.email)