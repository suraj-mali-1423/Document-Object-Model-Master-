let nav = document.querySelector("#nav");
let btn = document.querySelector("button");
nav.addEventListener("click" , function(dets){
        dets.preventDefault();
        dets.target.classList.toggle("LS");
});