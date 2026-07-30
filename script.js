let hour = document.getElementById("hours");
let mint = document.getElementById("mint");
let second = document.getElementById("second");
let am_pm = document.getElementById("am_pm");
let date = document.getElementById("date");
let day = document.getElementById("day");
let button  = document.getElementById("set");
let alarm = document.getElementById("alarm");
let heading = document.getElementById("heading")

let setAlm = null;

button.addEventListener("click",()=>{
    setAlm = alarm.value;
    
   if(setAlm==""){
     alert("Please set your alarm" );
   }else{
     alert("Alarm fet for: "+ setAlm );
   }

})




function updateClock(){

    let now = new Date();
    let hours = now.getHours();
    let mints = now.getMinutes();
    let seconds= now.getSeconds()
    let am_pms = "AM";

    if(hours>=12){
        am_pms="pm";

    }
    if(hours>12){
        hours = hours - 12;
    }
    if(hours==0){
        hours=12;
    }

    hours = String(hours).padStart(2,"0");
    mints = String(mints).padStart(2,"0");
    seconds= String(seconds).padStart(2,"0");


    hour.innerText= hours;
    mint.innerText=mints;
    second.innerText=seconds;
    am_pm.innerText=am_pms;

if(hours>6){
    heading.innerText="Good Morning";

    }
    if(hours>1){
         heading.innerText="Good Afternoon";
       
    }
    else{
         heading.innerText="Good Evening ";
      
    }

    let todayDate= now.toLocaleDateString();


    let days = [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
    ];

    let dayes = days[now.getDay()];

date.innerText=todayDate;
day.innerText=dayes;


if(setAlm){
    let currentNow = new Date();
    let currentHours = String(currentNow.getHours()).padStart(2, "0");
    let currentMinutes = String(currentNow.getMinutes()).padStart(2, "0");
    let currentTimeString =`${currentHours}:${currentMinutes}`;
    if(currentTimeString===setAlm){
        alert("GET READY FOR YOUR WORK ");
        setAlm ="";
    }
}


}

updateClock();

setInterval(updateClock,1000);