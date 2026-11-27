import React,{useState,useEffect} from 'react';



const PaginationAPI = () =>{

const[data,setData] = useState([]) 
const[search,setSearch] = useState("")
const [currentPage,setCurrentPage] = useState(1)
const rowsPerPage = 10

useEffect(()=>{
    fetch(`https://jsonplaceholder.typicode.com/posts?_page=${currentPage}&_limit=${rowsPerPage}`)
    .then((response)=>response.json())
    .then((result)=>setData(result))

},[currentPage])

const handleFilter = (value) =>{
setSearch(value)
}

const FilterItems = data.filter((item)=>item.title.toLowerCase().includes(search.toLowerCase())||item.body.toLowerCase().includes(search.toLowerCase()))
console.log(data,currentPage,"data")
    return (

        <>
        <input value={search}  onChange={(e)=>handleFilter(e.target.value)}/>
        <table>
            <thead>
                <tr>
                    <td>title</td>
                     <td>ID</td>
                      <td>Body</td>
                </tr>
            </thead>
            <tbody>
                {FilterItems.map((item)=>(
                    <tr key={item.id}>
                        <td>{item.title}</td>
                        <td>{item.id}</td>
                        <td>{item.body}</td>
                    </tr>
                ))}
                <tr>
                
                </tr>
            </tbody>
        </table>
        <button onClick={()=>setCurrentPage((prev)=>prev-1)}>Previous</button>
        <button onClick={()=>setCurrentPage((prev)=>prev+1)}>Next</button>
        </>
    )
}

export default PaginationAPI;