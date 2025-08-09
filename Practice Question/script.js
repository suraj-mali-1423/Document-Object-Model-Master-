let ul = document.querySelectorAll("ul li:nth-child(2n)");

ul.forEach(function(ele)  {
 
      ele.classList.add("highlight")

}) ;


let p = document.querySelectorAll("p");
p.forEach(function(P){
    P.style.fontSize = "40px";
})