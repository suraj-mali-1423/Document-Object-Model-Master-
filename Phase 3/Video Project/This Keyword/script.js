console.log(this)

function abc(){
    console.log(this);
}
abc()


let obj  = { 
    Name : "Suraj Mali",
    Age : 19,
    sayNumber : function (){
        console.log(this.Age);
    }
}
// Event Handalor

document.querySelector("h1").addEventListener("click" , function() {
                   console.log(this);
});