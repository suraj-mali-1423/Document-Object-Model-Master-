let form = document.querySelector("#Form");
let nameInput = document.querySelector("#name");
let hiddenElement = document.querySelector("#Hide");

form.addEventListener("submit", function (event) {
  event.preventDefault();
   let regex = /^[a-zA-Z][a-zA-Z0-9_@]{2,15}$/;
   
   if(!regex.test(nameInput.value)){
       hiddenElement.style.display = "initial";
   }else{
       hiddenElement.computedStyleMap.display = "none";
       alert("Successfully!")
   }
});
