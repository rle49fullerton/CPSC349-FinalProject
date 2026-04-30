import { useState } from "react";
import './ToDoList.css';

export default function ToDoList({ toDoListData = [], onUpdateList }) {
  const [input, setInput] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  const handleOnChange = (event) => {
    setInput(event.target.value);
  }

  const handleOnClick = () => {
    let updatedTaskList = [...toDoListData];

    if (editIndex !== null) {
      updatedTaskList[editIndex] = input;
      setEditIndex(null);
    } else {
      updatedTaskList = [...toDoListData, input];
    }

    onUpdateList(updatedTaskList);
    setInput("");
  }

  const handleEdit = (index) => {
    setEditIndex(index);
    setInput(toDoListData[index]);
  }

  const handleDelete = (index) => {
    const updatedTaskList = toDoListData.filter((_, i) => i !== index);
    onUpdateList(updatedTaskList);
  }

  return (
    <div className="todo-list">
      <input type="text" onChange={handleOnChange} value={input} />
      <button onClick={handleOnClick}>Submit</button>
      {toDoListData.map((task, index) => (
        <div key={index}>
          <p className="todo-list-item">{task}</p>
          <button onClick={() => handleEdit(index)}>Edit</button>
          <button onClick={() => handleDelete(index)}>Delete</button>
        </div>
      ))}
    </div>
  );
}
