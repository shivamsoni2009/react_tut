import {createSlice} from '@reduxjs/toolkit'

const initialState = {
    value:0
}


const Countslice = createSlice({
    name:"counter",
    initialState,
    reducers:{
        Increment:(state)=>{
           state.value+=1
        },
        Decrement:(state)=>{
            state.value-=1
        },
        incrementByAmount:(state,action)=>{
            state.value+=action.payload
        }
    }
})

export const {Increment,Decrement,incrementByAmount} = Countslice.actions

export default Countslice.reducer