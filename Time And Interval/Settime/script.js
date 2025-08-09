let btn = document.querySelector("button");
let time = document.querySelector("#Timer");
let count = document.querySelector("#Count");

let isRunning = false;
let tm;
function ResetTime(){
     let Cnt = 10;
     count.textContent = Cnt;
     isRunning = true;
     btn.disabled = true; // Unclick

    tm =  setInterval(() => {
        Cnt--;
        count.textContent = Cnt;

        if(Cnt <= 0 ){
            clearInterval(tm)
            isRunning = false;
            btn.disabled = false; // acivated
        }
     }, 1000)

}
btn.addEventListener("click" , function(){
           if(isRunning) return;
           ResetTime();
});