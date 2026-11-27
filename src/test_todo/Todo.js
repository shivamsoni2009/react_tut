import React,{useState} from 'react'

const Todo = ()=>{
    const[task,setTasks] = useState([])

    const[inputValue,setInputValue] = useState("")


const handleAdd = ()=>{
   setTasks((prev)=>[...prev,{status:"Pending",title:inputValue,id:Date.now()}])
}

const handleChange = (id)=>{
  setTasks((prev)=>prev.map((item)=>item.id===id?{...item,status:"completed"}:item))
}
console.log(task,"tasksss")
    return (
        <>
        <input value={inputValue} onChange={(e)=>setInputValue(e.target.value)} />
        <ul>

        {task.map((item,index)=>(
            <div>
             <l1 key={item.id}>{item.title} <span>{item.status}</span></l1>
             <input type="checkbox" onChange={(e)=>handleChange(item.id)}/>
            </div>
        ))}
        </ul>

        <button onClick = {()=>handleAdd()}>Add</button>
        </>
    )
}

export default Todo;