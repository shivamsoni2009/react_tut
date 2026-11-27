import React,{useState,useMemo} from 'react'




function UseMemo1() {

const[count,setCount] = useState(1)
const[number,setNumber] = useState(10)

const expensivecalulation = (num) =>{
     console.log("Calculation running...");
let result = 0
for (let i = 0; i < 100000000; i++) {
    result+=num
    
}
return result
}

const result = useMemo(()=>{
   return expensivecalulation(number)
},[number])
  return (
    <div>
        <h1>Result {result} </h1>
        <h1>{count}</h1>
        <button onClick = {()=>setCount(count+1)}>Add</button>
        <button onClick = {()=>setNumber(number+1)}>Number</button>
        
    </div>
  )
}

export default UseMemo1