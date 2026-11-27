import React from 'react'
import {useSelector,useDispatch} from 'react-redux'
import {Increment,Decrement} from './Countslice'

 
const Counter = () =>{
 const count = useSelector((state)=>state.counter.value)
 const dispatch = useDispatch()

 return(
    <>
    <div>
        <button onClick={()=>dispatch(Increment())}>+</button>
        <h1>{count}</h1>
        <button onClick={()=>dispatch(Decrement())}>-</button>
    </div>
    </>
 )
}

export default Counter