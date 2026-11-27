import { React, useState, useEffect } from "react";

export const Crud = () => {
  const [value, setValue] = useState("");
  const [items, setItems] = useState([]);
  const [editId, setEditId] = useState(null);
  const fetchItems = () => {
    fetch("http://localhost:5000/items")
      .then((res) => res.json())
      .then((data) => setItems(data));
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const saveItem = () => {
    if (!value) return;
    if (editId) {
      // update
      fetch(`http://localhost:5000/items/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ value }),
      })
        .then((res) => res.json())
        .then(() => {
          setValue("");
          setEditId(null);
          fetchItems();
        });
    } else {
      // Create
      fetch("http://localhost:5000/items", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ value }),
      })
        .then((res) => res.json())
        .then(() => {
          setValue("");
          fetchItems();
        });
    }
  };
const deleteItem = (id)=>{
  fetch(`http://localhost:5000/items/${id}`, { method: "DELETE" })
      .then(res => res.json())
      .then(() => fetchItems());
}

  const editItem = item => {
    setValue(item.value);
    setEditId(item.id);
  };
  return (
    <div>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button onClick={saveItem}>{editId ? "Update" : "Add"}</button>


      <ul>
        {items &&
          items.map((item, index) => (
            <li key={item.id}>
              {item.value}{" "}
               <button onClick={() => editItem(item)}>Edit</button>{" "}
               <button onClick={() => deleteItem(item.id)}>Delete</button>
            </li>
          ))}
        <ol></ol>
      </ul>
    </div>
  );
};
