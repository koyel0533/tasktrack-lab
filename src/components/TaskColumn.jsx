import React from 'react'
import './TaskColumn.css';
import image1 from "../assets/direct-hit.png";  
import TaskCard from './TaskCard';
const TaskColumn = ({title,icon}) => {
  return (
    <section className='task_column'>
        <h2 className='task_column_heading'>
            <img 
            className='task_column_icon' 
            src={icon} alt="not loaded" />
             {title }


        </h2>
        <TaskCard />
        </section>
  )
}
export default TaskColumn;
