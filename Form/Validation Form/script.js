const form = document.querySelector("form");
const btn = document.querySelector("#form-btn");


 const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

form.addEventListener("submit" , function(dets){
     dets.preventDefault();
      const nameInput = document.querySelector("#form-name");
const imgInput = document.querySelector("#form-img");
const emailInput = document.querySelector("#form-email");
const placeInput = document.querySelector("#form-place");
const genderSelect = document.querySelector("#form-select");
      
     if(nameInput.value.trim().length === 0 ){
            alert("Please Enter the Your Name!!")
            return;
     }
     if(!emailRegex.test(emailInput.value.trim())){
         alert("Please Enter the Your Email correctly!!")
         return;
     }
     
     if(!genderSelect.value){
        alert("Please Enter the Geneder")
        return;
     }
     
     alert("Form Successfully Sunmited!!")
     Store({
        Name : nameInput.value.trim(),
        img : imgInput.value.trim(),
        email : emailInput.value.trim(),
        place : placeInput.value.trim(),
        gender: genderSelect.value.trim()
     });
})

function Store(obj){

    if(localStorage.getItem("form-data") === null){
          let oldTask = [];
          oldTask.push(obj);
          localStorage.setItem("form-data" ,  JSON.stringify(oldTask))
    }
    else{
         let oldTask = localStorage.getItem("form-data");
         oldTask = JSON.parse(oldTask)
         oldTask.push(obj);
         localStorage.setItem("form-data" ,  JSON.stringify(oldTask))
    }

}