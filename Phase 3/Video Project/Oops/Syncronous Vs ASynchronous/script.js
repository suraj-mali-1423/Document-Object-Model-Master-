// console.log("Number 1 ")
// console.log("Number 2")
// setInterval( () => {
//    console.log("Number 3")
// } , 2000);


// console.log("Number 4..."


let pr = new Promise(function(res , rej){
    setTimeout(() => {
      let t = Math.floor(Math.random() * 10);

    if(t > 5)  res("Resolve with "+t);
    else rej("Reject With "+ t) 
    }, 1000);
});

// All the Promise work
// pr.then(function(value){
//    console.log(value);
// }).catch(function (value){
//    console.log(value);
// })

async function abcd(){
    try{
        let val = await pr;

        console.log(val);
    }catch(err){
      console.log(err)
    }
}

abcd()