
let Progress = document.querySelector(".progress-bar")
let btn = document.querySelector("button");
console.log(Progress)
let cnt = 0
let isRunning = false;
let tm ;
function ResetProgress(){
   tm = setInterval(function(){
    isRunning = true;
    btn.disabled = true;
      if(cnt < 99 ){
          cnt++;
          Progress.style.width = `${cnt}%`
          Progress.textContent = cnt+"%"
      }else{
        clearInterval(tm)
        isRunning = false;
          btn.disabled = false;
          cnt=0;
      }
} , 30)
}

btn.addEventListener("click" , () => {
           if(isRunning) return;
           ResetProgress();
});

