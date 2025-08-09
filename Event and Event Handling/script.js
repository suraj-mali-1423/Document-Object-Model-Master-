let h1 = document.querySelector("h1");

function Click (){
     h1.classList.add("H1");
}

h1.addEventListener("click" , Click);
// h1.removeEventListener("click" , Click)


let int = document.querySelector("input");

int.addEventListener("input" , function (dets){
         if(dets.data !== " "){
          console.dir(dets.data)
         }
}); 

// change
let select = document.querySelector("select");
let h3 = document.querySelector(".H3");
select.addEventListener("change" , function (dets){
       h3.textContent = `${dets.target.value} Device Selected`;
       console.log(h3)
});