function user(email, password) {



    Object.defineProperty(this, 'email', {
        get: function () {
            return this._email.toUpperCase()
        },
        set: function (value) {
            this._email = value

        }
    })


    Object.defineProperty(this, 'password', {
        get: function () {
            return this._password
        },
        set: function (value) {
            this._password = value

        }
    })
    this.email = email,
        this.password = password
}

const hh = new user('asdifugasf', '1234')
console.log(hh.email);
console.log(hh.password);
