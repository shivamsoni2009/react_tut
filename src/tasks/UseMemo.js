import React,{useState,useMemo} from 'react'

function UseMemo() {
  const [count,setCount] = useState(0);
  const[number,setNumber]= useState(10)


  const expensiveCalculation = (num)=>{
    console.log("calculating")
    let result = 0
    for(let i =0;i<100000000;i++){
        result+=num
    }
    return result
  }

const result = useMemo(()=>{
   return  expensiveCalculation(number)

},[number])

  return (
    <div>UseMemo

     <h1>{count}</h1>
     <h1>Result {result}</h1>

     <button onClick={()=>setCount(count+1)}>Add Count</button>
     <button onClick={()=>setNumber(number+1)}>Add Number</button>
    </div>
  )
}

export default UseMemo