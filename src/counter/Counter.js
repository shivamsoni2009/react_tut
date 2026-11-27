import React from 'react'
import {useSelector,useDispatch} from 'react-redux'
import {increment,decrement} from '../features/counter/counterslice'


function Counter(){
const count = useSelector((state)=>state.counter.value)
const dispatch = useDispatch()

return (
    <div>
        <button onClick={()=>dispatch(increment())}>+</button>
        <h3>{count}</h3>
        <button onClick={()=>dispatch(decrement())}>-</button>
    </div>
)
}

export default Counter;