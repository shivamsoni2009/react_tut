import React, { useState, useEffect } from "react";

const FetchApi = () => {
  const [data, setData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const POSTS_PER_PAGE = 10;
  const totalPages = 10;
  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts?_page=${currentPage}&_limit=${POSTS_PER_PAGE}`,
      );
      const results = await response.json();
      setData(results);
    };

    fetchData();
  }, [currentPage]);

  const handlePrevious = () => {
    setCurrentPage((prev) => prev - 1);
  };

  const handleNext = () => {
    console.log(currentPage,"currentPage")
    setCurrentPage((prev) => prev + 1);
  };
 console.log(currentPage,"currentPageouter")
  return (
    <>
    <div style={{ maxWidth: "700px", margin: "30px auto", padding: "20px" }}>

      {data.length > 0 &&
        data.map((posts) => (
            <div key={posts.id} 
            style={{
                border: "1px solid #ddd",
                borderRadius: "8px",
                padding: "12px",
              marginBottom: "12px",
            }}
          >
            <h1>
              {posts.id},{posts.title}
            </h1>
            <p>{posts.body}</p>
          </div>
        ))}
      <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "16px",
          marginTop: "20px",
        }}>
        <button onClick={() => handlePrevious()}>Previous</button>
        <span>
          {currentPage} of {totalPages}
        </span>
        <button onClick={() => handleNext()}>Next</button>
      </div>
    </div>
    </>
  );
};

export default FetchApi;
