import React,{useState} from 'react'


const ChildComponent = React.memo(({props}) =>{
    console.log("child rerender")
   return (
    <h1>{props}</h1>
   )
})


const ParentComp = ()=>{
const[count,setCount] = useState(0)

return(
    <>
    <h2>{count}</h2>
    <ChildComponent props="John cena"/>

    <button onClick={()=>setCount(count+1)}>Add +</button>
    </>
)



}

export default ParentComp