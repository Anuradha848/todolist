import React, { useState } from 'react'

const ToDoList = () => {
    const [tasks, setTasks] = useState([
        { id: 1, text: 'Go to gym' },
        { id: 2, text: 'Eat breakfast' },
    ])
    const [newTask, setNewTask] = useState("")
    function handleChange(event) {
        setNewTask(event.target.value);
        console.log(newTask);
    }
    function handleAdd() {
        if (newTask.trim() === "") return;
        const newEntry = { id: Date.now(), text: newTask }
        setTasks([...tasks, newEntry])
        setNewTask("");
    }

    function handleDelete(id) {
            const deleted = tasks.filter(task => task.id !== id);
            setTasks(deleted);
    }
    
    return (
        <div className='todo-container'>
            <h1>ToDoList</h1>
            <input type='text' placeholder='Add a new task..' value={newTask} onChange={handleChange} />
            <button className='Add' onClick={handleAdd}>Add</button>
            <ul>{
                tasks.map(task => {
                    return <li key={task.id}>
                        <input type='checkbox' className='checklist'/>
                        <span>{task.text}</span>
                        <button className='dlt' onClick={()=>{handleDelete(task.id)}}>Delete</button>
                    </li>
                })
            }</ul>
        </div>
    )
}


export default ToDoList
