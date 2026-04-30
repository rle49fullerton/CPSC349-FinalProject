import logo from './logo.svg';
import { useState, useCallback } from "react";
import Calendar from "react-calendar";
import 'react-calendar/dist/Calendar.css';
import { differenceInCalendarDays } from 'date-fns';
import ToDoList from "./ToDoList/ToDoList";
import './App.css';


function isSameDay(a, b) {
  return differenceInCalendarDays(a, b) === 0;
}

function App() {
  const [value, setValue] = useState(new Date());
  const [datesWithEvents, setDatesWithEvents] = useState([]);
  const [toDoLists, setToDoLists] = useState([]);

  function onChange(nextValue) {
    setValue(nextValue);
    setDatesWithEvents([...datesWithEvents, nextValue]);
  }

  const tileContent = useCallback(({ date, view }) => {
    if (view === 'month') {
      if (datesWithEvents.find(dDate => isSameDay(dDate, date))) {
        return <p>Event</p>
      }
    }
  }, [datesWithEvents]);


  // Functions for ToDoList Component
  const handleCreateToDoList = () => {
    setToDoLists([...toDoLists, { date: value, toDoList: [] }]);
  }

  const handleUpdateToDoList = (index, newToDoList) => {
    const updatedToDoLists = [...toDoLists];
    updatedToDoLists[index].toDoList = newToDoList;
    setToDoLists(updatedToDoLists);
  }

  const handleDeleteToDoList = (index) => {
    const updatedToDoLists = [...toDoLists];
    updatedToDoLists.splice(index, 1);
    setToDoLists(updatedToDoLists);
  }

  return (
    <div>
      <Calendar
        value={value}
        onChange={onChange}
        tileContent={tileContent}
      />
      <button onClick={handleCreateToDoList}>
        Create ToDo List
      </button>
      {toDoLists.map((item, index) => (
        <div key={index}>
          <p>ToDo List - {item.date.toLocaleDateString()}</p>
          <button onClick={() => handleDeleteToDoList(index)}>Delete ToDo List</button>
          <ToDoList
            toDoListData={item.toDoList}
            onUpdateList={(newList) => handleUpdateToDoList(index, newList)}
          />
        </div>
      ))}
    </div>
  );
}

export default App;
