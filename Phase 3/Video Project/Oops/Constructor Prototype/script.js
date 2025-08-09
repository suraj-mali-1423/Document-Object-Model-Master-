

function CreatPensile(name , price , color){
      this.name = name;
      this.price = price;
      this.color = color;
}

CreatPensile.prototype.write = function (text){
        let h1 = document.createElement("h1");
        h1.textContent = text;  
        h1.style.color = this.color;
        document.body.appendChild(h1);
    }

CreatPensile.prototype.company = "Surendra!!!"

let Pencile = new CreatPensile( "Apsara" , 5 , "yellow");
let Pencile2 = new CreatPensile( "Natraj" , 5 , "red");

