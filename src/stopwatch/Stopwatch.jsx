import React,{useState,useEffect} from 'react'

function Stopwatch(){
const[timer,setTimer] = useState({seconds:0,minutes:0,hours:0});
const[start,setStart] = useState();
const[stop,setSTop] = useState();

useEffect(()=>{
if(!start){
    return
}
let timerInt = setInterval(()=>{
 setTimer((prev)=>{
    let newSeconds = prev.seconds+1
    let newMinutes = prev.minutes
    let newHours = prev.hours
    if(newSeconds>59){
     newMinutes++
     newSeconds = 0
 }
 
 if(newHours.minutes>59){
    newHours++
    newMinutes=0
 }
    return {...prev,seconds:newSeconds,minutes:newMinutes,hours:newHours}
 })


 
},1000)
return  () => clearInterval(timerInt)
},[start])
console.log(timer,"timer")
    return(
        <>
        <div>
            <button onClick = {()=>setStart(true)}>Start</button>
            <h3>{`${timer.hours}h:${timer.minutes}m:${timer.seconds}S`}</h3>
             <button onClick = {()=>setStart(false)}>Stop</button>
        </div>
        </>
    )
}

export default Stopwatch;