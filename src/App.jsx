import React from 'react'
import './App.css'
import Navbar from './components/Navbar'
import { v4 as uuidv4 } from 'uuid';
import { useState } from 'react';
import { FaEdit } from "react-icons/fa";
import { MdDeleteSweep } from "react-icons/md";

function App() {
  const [todos, settodos] = useState([])
  const [todo, settodo] = useState("")

  const handleEdit = (e, id) => {
    let t = todos.filter(item => { return item.id === id })
    settodo(t[0].todo)
    console.log(todos)
    let newtodos = todos.filter(item => {
      return item.id !== id
    });
    settodos(newtodos)
    console.log(todos)
  }

  const handleDelete = (e, id) => {
    let newtodos = todos.filter(item => {
      return item.id !== id
    });
    settodos(newtodos)
  }

  const handleAdd = () => {
    settodos([...todos, { id: uuidv4(), todo, iscompleted: false }])
    settodo("")
  }
  const handleChange = (e) => {
    settodo(e.target.value)
  }

  return (
    <>
      <Navbar />

      <div className="container">
          <h2>ToDos-Manage your tasks at one place</h2>
        <div className="addtodo">
          <h3 className='h31' >Add Todo</h3>
          <input type="text" onChange={handleChange} value={todo} />
          <button onClick={handleAdd} disabled={todo.length <= 2}>Save</button>
        </div>

        <div className="todos">
          <h3 className='h32'> Your Todos</h3>
          {todos.length === 0 && <div className='notodo'>No todos Added</div>}
          {todos.map(item => {
            return (
              <div className="todo " key={item.id}>

                <div className='todotext'>{item.todo}</div>
                <div className="buttons">
                  <button onClick={(e) => { handleEdit(e, item.id) }}  > <  FaEdit /></button>
                  <button onClick={(e) => { handleDelete(e, item.id) }}   >< MdDeleteSweep />
                  </button>
                </div>

              </div>
            )
          })}
        </div>

      </div>
    </>
  )
}

export default App

