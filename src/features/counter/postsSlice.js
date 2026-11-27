import {createSlice,createAsyncThunk } from '@redux/toolkit';
import axios from 'axios';

const API_URL = "https://jsonplaceholder.typicode.com/posts"


export const fetchPosts = createAsyncThunk('posts/fetchPosts',async ()=>{
    const response = await axios.get(API_URL)
    return response.data
})

export const postsData = createAsyncThunk('posts/addPost',async(post)=>{
    const response = await axios.get(API_URL,post)
    return response.data
})

export const updateData = createAsyncThunk('posts/updatePost',async(post)=>{
    const response = await axios.put(`${API_URL}/${post.id}`,post)
    return response.data
})
export const deleteData = createAsyncThunk('posts/deletePost',async(id)=>{
    await axios.delete(`${API_URL}/${id}`)
    return id
})

const postsSlice = createSlice({
    name:'posts',
    initialState:{
        posts:[],
        status:'idle',
        error:null
    }
})