import React, { useState, useMemo, useCallback } from "react";
import { List } from "react-window";

/* -------------------- Debounce Function -------------------- */
function debounce(fn, delay) {
  let timer;

  return (...args) => {
    clearTimeout(timer);

    timer = setTimeout(() => {
      fn(...args);
    }, delay);
  };
}

/* -------------------- Generate 50k Users -------------------- */
const usersData = Array.from({ length: 50000 }, (_, i) => ({
  id: i,
  name: `User ${i}`,
  email: `user${i}@mail.com`
}));

/* -------------------- Memoized Row Component -------------------- */
const Row = React.memo(({ index, style = {}, data }) => {
  const user = data?.[index];
  
  if (!user) return null;

  return (
    <div
      style={{
        ...style,
        display: "flex",
        justifyContent: "space-between",
        padding: "10px",
        borderBottom: "1px solid #eee"
      }}
    >
      <span>{user.name}</span>
      <span>{user.email}</span>
    </div>
  );
});

/* -------------------- Main Component -------------------- */
function Ref() {
  const [search, setSearch] = useState("");

  /* Debounced search handler */
  const debouncedSearch = useMemo(
    () =>
      debounce((value) => {
        setSearch(value);
      }, 400),
    []
  );

  const handleSearch = useCallback((e) => {
    debouncedSearch(e.target.value);
  }, [debouncedSearch]);

  /* Filter users */
  const filteredUsers = useMemo(() => {
    if (!search) return usersData;
    return usersData.filter((user) =>
      user.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Large User Table (50k rows)</h2>

      <input
        placeholder="Search user"
        onChange={handleSearch}
        style={{
          padding: "8px",
          marginBottom: "20px",
          width: "300px"
        }}
      />

      <List
        height={500}
        itemCount={filteredUsers.length}
        itemSize={50}
        width={800}
        itemData={filteredUsers}
      >
        {Row}
      </List>
    </div>
  );
}

export default Ref;