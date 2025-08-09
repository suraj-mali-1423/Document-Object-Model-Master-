const form = document.querySelector("form");
const userName = document.getElementById("name");
const userBio = document.getElementById("bio");
const userRole = document.getElementById("role");
const userPhoto = document.getElementById("photo");
const maincard = document.querySelector(".Main-Card");
const userManeger = {
    user : [] ,
    init : function (){
          form.addEventListener("submit", this.submitForm.bind(this))
     } ,
    submitForm : function (dets){
            dets.preventDefault();
           this.addUser();
    },
    addUser : function (){
      
            const userData = {
               name: userName.value,
               bio: userBio.value,
               role: userRole.value,
               photo: userPhoto.value,
            };

            this.user.push(userData)
            form.reset();
          this.renderUI();
    }, 

    renderUI : function (){
          maincard.innerHTML = "";
          this.user.forEach( (user , idx) => {
                  const card = document.createElement("div");
                  card.className = "card";

// Add inner HTML to card
card.innerHTML = `
                <img src= ${user.photo }>
                <h2>${user.name}</h2>
                <h3>${user.role}</h3>
                <p>${user.bio}</p>
                `;
                 maincard.appendChild(card);
                card.addEventListener("click" , () => {
                    this.user.splice(idx , 1);
                    this.renderUI();
                });
        
          });
    },
   
}

userManeger.init();

