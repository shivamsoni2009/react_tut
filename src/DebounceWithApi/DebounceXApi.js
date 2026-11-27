import React, { useEffect, useState } from "react";

const DebounceXApi = () => {
  const [search, setSearch] = useState("");
  const [results, setResults] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!search.trim()) return;

    const controller = new AbortController();

    const timer = setTimeout(async () => {
      try {
        console.log("API started:", search);

        const response = await fetch(
          `https://jsonplaceholder.typicode.com/users?name_like=${encodeURIComponent(search)}`,
          {
            signal: controller.signal,
          },
        );
        if (!response.ok) {
          throw new Error("something went wrong");
        }

        const data = await response.json();
        console.log("API completed:", search);

        setResults(data);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.log("API error:", search);
          setError(error.message);
        } else {
          console.log("API cancelled:", search);
        }
      } finally {
      }
    }, 2000);

    return () => {
      console.log("Cleanup executed:", search);

      clearTimeout(timer);

      console.log("Timer cleared:", search);

      controller.abort();

      console.log("Request aborted:", search);
    };
  }, [search]);


  return (
    <>
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {results.map((user) => (
        <p key={user.id}>{user.name}</p>
      ))}
    </>
  );
};

export default DebounceXApi;
