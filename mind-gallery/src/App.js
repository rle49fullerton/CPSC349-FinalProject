import logo from './logo.svg';
import { useState } from "react";
import Calendar from "react-calendar";
import 'react-calendar/dist/Calendar.css';
import ToDoList from "./ToDoList/ToDoList";
import './App.css';

function App() {


  return (
    <div>
      <ToDoList />
      <Calendar />
    </div>
  );
}

export default App;
