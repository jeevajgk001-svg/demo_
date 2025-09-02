import axios from "axios";
import React, { useState } from "react";
// import View from "/View";
import View from "./view";

export default function Todolist() {
  const [inputValue, setInputValue] = useState("");

  const Submit = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return alert("Task cannot be empty");

    axios
      .post("https://689b370fe727e9657f6435d4.mockapi.io/react/kayal", {
        task: inputValue,
      })
      .then(() => {
        alert("Data saved!");
        setInputValue(""); // Clear input after save
      })
      .catch(() => {
        alert("Error while saving data");
      });
  };

  return (
    <div>
      <h2>To-Do List</h2>
      <form onSubmit={Submit}>
        <input
          type="text"
          placeholder="Enter a task"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      <View />
    </div>
  );
}