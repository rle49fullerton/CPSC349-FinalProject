import { useState } from "react";
import './ToDoList.css';

export default function ToDoList({ toDoListData = [], onUpdateList, onDeleteList }) {
  const [input, setInput] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  const handleOnChange = (event) => {
    setInput(event.target.value);
  }

  const handleOnClick = () => {
    let updatedTaskList = [...toDoListData];

    if (editIndex !== null) {
      updatedTaskList[editIndex] = {
        text: input,
        completed: updatedTaskList[editIndex].completed
      };
      setEditIndex(null);
    } else {
      updatedTaskList = [...toDoListData, {text: input, completed: false}];
    }

    onUpdateList(updatedTaskList);
    setInput("");
  }

  const handleEdit = (index) => {
    setEditIndex(index);
    setInput(toDoListData[index].text);
  }

  const handleDelete = (index) => {
    const updatedTaskList = toDoListData.filter((_, i) => i !== index);
    onUpdateList(updatedTaskList);
  }

  const handleToggleStatus = (index) => {
    const updatedTaskList = [...toDoListData];
    updatedTaskList[index].completed = !updatedTaskList[index].completed;
    onUpdateList(updatedTaskList);
  }

  return (
    <div>
      <input
        className="todo-input"
        type="text"
        onChange={handleOnChange}
        value={input}
      />
      <button
        onClick={handleOnClick}>
          Submit
      </button>
      <button
        onClick={onDeleteList}>
          Delete
      </button>
      {toDoListData.map((task, index) => (
        <div key={index}>
          <p
            className="todo-list-item"
            style={{ textDecoration: task.completed ? 'line-through' : 'none'}}
          >
              {task.text}
          </p>
          <button onClick={() => handleEdit(index)}>Edit</button>
          <button onClick={() => handleDelete(index)}>Delete</button>
          <button onClick={() => handleToggleStatus(index)}>
              {task.completed ? 'Undo' : 'Complete'}
          </button>
        </div>
      ))}
    </div>
  );
}
