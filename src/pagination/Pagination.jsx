import React, { useState, useEffect } from "react";
import '../App.css'
function Pagination() {
  const [data, setData] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 5;

  useEffect(() => {
    fetch(
      `https://jsonplaceholder.typicode.com/posts?_page=${currentPage}&_limit=${rowsPerPage}`,
    )
      .then((res) => res.json())
      .then((response) => setData(response));
  }, [currentPage]);
  console.log(data,"data")
  return (
    <>
    <div className="container">

   
      <table>
        <thead>
          <tr>
            <td>ID</td>
            <td>Title</td>
          </tr>
        </thead>
        <tbody>
          {data &&
            data.map((value, index) => (
              <tr key={index}>
                <td>{value.id}</td>
                <td>{value.title}</td>
              </tr>
            ))}
        </tbody>
      </table>
      <br />
      <button onClick={() => setCurrentPage((prev) => prev - 1)}>
        Previous
      </button>
      <button onClick={() => setCurrentPage((prev) => prev + 1)}>Next</button>
       </div>
    </>
  );
}

export default Pagination;
