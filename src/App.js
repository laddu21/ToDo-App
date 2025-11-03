import React, { useState } from 'react';
import './App.css';

function TaskManager() {

  const [tasks, setTasks] = useState([]);

  const [taskInput, setTaskInput] = useState('');

  const addTask = () => {

    setTasks([...tasks, taskInput]);

    setTaskInput('');

  };

  const deleteTask = (idx) => {

    setTasks(tasks.filter((_, i) => i !== idx));

  };

  return (

    <div className="app-container">
      <h1>TO-DO LIST APP</h1>

      <div className="main">
        <input type="text" value={taskInput} onChange={(e) => setTaskInput(e.target.value)} />

        <button onClick={addTask}>Add Task</button>
      </div>

      <ul>

        {
          tasks.map((task, idx) => (

            <li key={idx}>

              {task}

              <button className="delete-btn" onClick={() => deleteTask(idx)}>Delete</button>

            </li>

          ))
        }

      </ul>

    </div>

  );

}

export default TaskManager;
