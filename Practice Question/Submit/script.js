let inputs = document.querySelectorAll("input");
// console.log(inputs)

let form = document.querySelector("form");

form.addEventListener("submit" , function(dets) {
    dets.preventDefault();
    
    let card = document.createElement("div");
    card.classList.add("card");

    let Profile = document.createElement("div");
    Profile.classList.add("Profile") 

    let img = document.createElement("img");
    img.setAttribute("src" , inputs[0].value)
    console.dir(img)
    
    let h3 = document.createElement("h3");
    h3.textContent = inputs[1].value;;
    
    let h5 = document.createElement("h5");
    h5.textContent = inputs[2].value;
    
    let p = document.createElement("p");
    p.textContent = inputs[3].value;
   
    
    Profile.appendChild(img);
    card.appendChild(Profile)

    card.appendChild(h3);
    card.appendChild(h5);
    card.appendChild(p);
    main.appendChild(card);
    
    inputs.forEach(function (int) {
         if(int.type !== "submit"){
            int.value = "";
         }
    });
})