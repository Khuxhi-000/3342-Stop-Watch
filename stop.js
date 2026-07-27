const display=document.getElementById("display")
const start=document.getElementById("one")
const stop=document.getElementById("two")
const reset=document.getElementById("three")
const lap=document.getElementById("four")
const laps=document.getElementById("laps")

let hour=0;
let min=0;
let sec=0;
let millisecond=0;

let timer=null;

start.addEventListener("click",()=>{

    if(timer!=null){
        return;
    }

    timer=setInterval(()=>{
        millisecond++;

        if(millisecond==100){
            millisecond=0;
            sec++;
        }
        if(sec==60){
            sec=0;
            min++;
        }
        if(min==60){
            min=0;
            hour++;
        }
        updateTimer()
    },10)
})

stop.addEventListener("click",()=>{
    clearInterval(timer);
});

reset.addEventListener("click",()=>{
    clearInterval(timer);
    timer=null;

    hour=0;
    min=0;
    sec=0;
    millisecond=0;

    updateTimer();

    laps.innerText="";
})

lap.addEventListener("click",()=>{
    const li = document.createElement("li")
    li.innerText=display.innerText

    laps.appendChild(li)
})

function updateTimer(){

    let h= hour<10?"0"+hour : hour;
    let m= min<10?"0"+min : min;
    let s= sec<10?"0"+sec : sec;
    let ms= millisecond<10?"0"+millisecond : millisecond;

    display.innerText=`${h}:${m}:${s}:${ms}`
}

