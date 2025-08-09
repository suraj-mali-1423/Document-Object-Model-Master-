let Coffee = {
      color : "dark",
       drink : function (){
          console.log("gut gut gut ....")
       }
}

let newobj = Object.create(Coffee);
console.log(newobj);

newobj.taste = "Good";