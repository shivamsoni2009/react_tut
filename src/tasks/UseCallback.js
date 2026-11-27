import React,{memo,useCallback,useState} from 'react'


const ChildComponent = memo(({handleClick})=>{

    console.log("child rendered")
    return(
        <>
        <button onClick={handleClick}>
            Child Button
        </button>
        </>
    )
})



const ParentComponent = () => {

    const[count,setCount] = useState(0)
     const handleClick = useCallback(() => {
    console.log("Button clicked");
  }, []);
  return (
    <div>
    <h1>{count}</h1>

    <button onClick={()=>setCount(count+1)}>Add</button>

    <ChildComponent handleClick={handleClick}/>


    </div>
  )
}

export default ParentComponent