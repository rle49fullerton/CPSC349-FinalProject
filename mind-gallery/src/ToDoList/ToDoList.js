import { useState } from "react";

export default function ToDoList({ updateToDoList }) {
  const [input, setInput] = useState("");
  const [taskList, setTaskList] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const handleOnChange = (event) => {
    setInput(event.target.value);
  }

  const handleOnClick = () => {
    if (editIndex !== null) {
      const updatedTaskList = [...taskList];
      updatedTaskList[editIndex] = input;
      setTaskList(updatedTaskList);
      setEditIndex(null);
    } else {
      setTaskList([...taskList, input]);
    }
    setInput("");
    updateToDoList(taskList);
  }

  const handleEdit = (index) => {
    setEditIndex(index);
    setInput(taskList[index]);
  }

  const handleDelete = (index) => {
    const updatedTaskList = [...taskList];
    updatedTaskList.splice(index, 1);
    setTaskList(updatedTaskList);
    updateToDoList(taskList);
  }

  return (
    <div className="todo-list">
      <input type="text" onChange={handleOnChange} value={input} />
      <button onClick={handleOnClick}>Submit</button>
      {taskList.map((task, index) => (
        <div key={index}>
          <p className="todo-list-item">{task}</p>
          <button onClick={() => handleEdit(index)}>Edit</button>
          <button onClick={() => handleDelete(index)}>Delete</button>
        </div>
      ))}
    </div>
  );
}
