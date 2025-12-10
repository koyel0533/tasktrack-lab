import React, { useState } from 'react'
import "./TaskForm.css";
import Tag from "./Tag";

const TaskForm = () => {
  // const[task,setTask]=useState("");
  // const[status,setStatus]=useState("todo");
  //const handleTaskChange=(e)=>setTask(e.target.value);
  //const handleStatusChange=(e)=>setStatus(e.target.value);
  //console.log(task," ",status);
  const[taskData,setTaskData]=useState(
   {
      task: "",
      status: "todo"

   }
  );
  const handleChange=(e)=>{
  //  console.log(e.target);
      const {name,value}=e.target;
      setTaskData((previousData)=>{
         return {
            ...previousData,
            [name]:value
         };
      })
   }
      const handleSubmit=(e)=>{
         e.preventDefault();
        console.log(taskData);    
      }
  
 console.log(taskData);
  return  (
    <header className='app-header'>
       <form onSubmit={handleSubmit}>
        <input type="text" 
        className ='task-input'
        placeholder='Enter task here...' 
        onChange={handleChange}
        />
     <div className='task_form _bottom _line'>
        <div>
         
        <button className="tag">HTML</button>
         <button className="tag">CSS</button>
          <button className="tag">JAVASCRIPT</button>
         <button className="tag">React</button>
        </div>
         
        <div>
         <select className='task_status'>
            <option value="todo">To do</option>
            <option value="doing">Doing</option>
            <option value="done">Done</option>
         </select>
            <button type="submit" className='task_submit'>+Add Task!!</button>
             </div>
             </div>
     </form>
  </header>
  );
}
export default TaskForm
