import { useState, useCallback } from "react";
import Calendar from "react-calendar";
import 'react-calendar/dist/Calendar.css';
import { differenceInCalendarDays } from 'date-fns';
import ToDoList from "./ToDoList/ToDoList";
import './App.css';
import EventList from './EventList/EventList';
import GoalTracker from "./GoalTracker/GoalTracker";


function isSameDay(a, b) {
  return differenceInCalendarDays(a, b) === 0;
}

function App() {
  const [value, setValue] = useState(new Date());
  const [toDoLists, setToDoLists] = useState([]);
  const [eventName, setEventName] = useState("");
  const [datesWithEvents, setDatesWithEvents] = useState([]);
  const [goalInput, setGoalInput] = useState("");
  const [goalTrackers, setGoalTrackers] = useState([]);


  // Functions for Calendar Component
  function onChange(nextValue) {
    setValue(nextValue);
    console.log(nextValue);
  }

  const handleAddEvent = () => {
    // Check if the date already has an entry in datesWithEvents.
    // If not, create a new entry with the event name.
    if (!datesWithEvents.some(dDate => isSameDay(dDate.date, value))) {
      setDatesWithEvents([...datesWithEvents, { date: value, eventList: [eventName] }]);
    } else {
      // The date already has an entry, and is added to the existing list
      const updatedDatesWithEvents = [...datesWithEvents];
      const dateIndex = updatedDatesWithEvents.findIndex(dDate => isSameDay(dDate.date, value));
      updatedDatesWithEvents[dateIndex].eventList.push(eventName);
      setDatesWithEvents(updatedDatesWithEvents);
    }
    setEventName("");
  }

  const handleClearEvents = () => {
    if (datesWithEvents.some(dDate => isSameDay(dDate.date, value))) {
      const updatedDatesWithEvents = [...datesWithEvents];
      const dateIndex = updatedDatesWithEvents.findIndex(dDate => isSameDay(dDate.date, value));
      updatedDatesWithEvents[dateIndex].eventList = [];
      setDatesWithEvents(updatedDatesWithEvents);
    }

  }

  const tileContent = useCallback(({ date, view }) => {
    if (view === 'month') {
      const dateFound = datesWithEvents.find(dDate => isSameDay(dDate.date, date));
      if (dateFound) {
        return (
          <div>
            <EventList eventList={dateFound.eventList} />
          </div>
        );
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

  // Functions for GoalTracker Component
  const handleAddGoal = () => {
    setGoalTrackers([...goalTrackers, { id: Date.now(), goal: goalInput, countDownDate: value }]);
    setGoalInput("");
  }

  const handleDeleteGoal = (index) => {
    const updatedGoalTrackers = [...goalTrackers];
    updatedGoalTrackers.splice(index, 1);
    setGoalTrackers(updatedGoalTrackers);
  }

  return (
    <div className="app-container">
      <div className="calendar-container">
        <Calendar
          value={value}
          onChange={onChange}
          tileContent={tileContent}
        />
        <input
          className="event-input"
          type="text"
          placeholder="Event Name"
          value={eventName}
          onChange={(e) => setEventName(e.target.value)}
        />
        <button
          className="event-button"
          onClick={handleAddEvent}>
          Add Event to {value.toLocaleDateString()}
        </button>
        <button
          className="event-button"
          onClick={handleClearEvents}>
            Clear Events for {value.toLocaleDateString()}
        </button>
      </div>
      <div className="right-half">
        <div className="todo-container">
          <button className="todo-button"onClick={handleCreateToDoList}>
            Create ToDo List
          </button>
          <div className="todo-lists-container">
            {toDoLists.map((item, index) => (
              <div className="todo-list-card" key={index}>
                <p className="todo-list-title">ToDo List - {item.date.toLocaleDateString()}</p>
                <ToDoList
                  toDoListData={item.toDoList}
                  onUpdateList={(newList) => handleUpdateToDoList(index, newList)}
                  onDeleteList={() => handleDeleteToDoList(index)}
                />
              </div>
            ))}
          </div>
        </div>
        <div className="goal-container">
          <div className="goal-user-interact">
            <input
              className="goal-input"
              type="text"
              placeholder="Enter a goal..."
              value={goalInput}
              onChange={(e) => setGoalInput(e.target.value)}
            />
            <button className="goal-button" onClick={handleAddGoal}>Add Goal</button>
          </div>
          {goalTrackers.map((tracker, index) => (
            <div key={tracker.id}>
              <GoalTracker
                goal={tracker.goal}
                countDownDate={tracker.countDownDate}
                onDeleteGoal={() => handleDeleteGoal(index)}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
