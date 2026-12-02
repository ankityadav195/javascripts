class react {
    constructor() {
        this.library = "react"
        this.server = "https://locathost:300"

        // requrement 
        document.querySelector('button')
            .addEventListener('click', this.handleClick
                .bind(this))
                // yeh bind ka kaam hota hai ki ek sath sab kuch bind kar ke lekar jayega apne sath matlab ki yeh jo uper ke do this vale hai inko bhi lekar jayega isliye bind ko user karte hai

    }
    handleClick() {
        console.log("button click ");
        console.log(this.server);


    }
}
const app = new react