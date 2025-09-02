import { useEffect, useState } from "react";
import axios from "axios";

export default function View() {
  const [D, setD] = useState([]);
  const [id, setId] = useState("");
  const [task, setTask] = useState("");

  useEffect(() => {
    fetchData();
    setId(sessionStorage.getItem("id") || "");
    setTask(sessionStorage.getItem("task") || "");
  }, []);

  function fetchData() {
    axios
      .get("https://689b370fe727e9657f6435d4.mockapi.io/react/kayal")
      .then((res) => setD(res.data))
      .catch((err) => {
        console.error(err.message);
        alert("Error while fetching data");
      });
  }

  function del(id) {
    axios
      .delete(`https://689b370fe727e9657f6435d4.mockapi.io/react/kayal/${id}`)
      .then(() => {
        alert("Data removed!");
        fetchData();
      })
      .catch((err) => {
        console.error(err);
        alert("Error while removing data");
      });
  }

  function ed(item) {
    sessionStorage.setItem("id", item.id);
    sessionStorage.setItem("task", item.task);
    setId(item.id);
    setTask(item.task);
  }

  function update(e) {
    e.preventDefault();
    if (!task.trim()) return alert("Task cannot be empty");

    axios
      .put(`https://689b370fe727e9657f6435d4.mockapi.io/react/kayal/${id}`, {
        task,
      })
      .then(() => {
        alert("Data updated!");
        setId("");
        setTask("");
        fetchData();
      })
      .catch(() => {
        alert("Error while updating data");
      });
  }

  return (
    <>
      <table>
        <tbody>
          {D.map((item) => (
            <tr key={item.id}>
              <td>{item.task}</td>
              <td>
                <button onClick={() => del(item.id)}>Remove</button>
                <button onClick={() => ed(item)}>Edit</button>
              </td>
            </tr>
          ))}
        
        </tbody>
        </table>
       <form onSubmit={update}>
        <input
          type="text"
          placeholder="Edit task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <input type="submit" value="Update" disabled={!task.trim()} />
      </form>
    
    </>
  );
}