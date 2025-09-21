// ===== UPDATED TaskList.jsx with Task Update Functionality =====
import React from 'react'
import AcceptTask from './AcceptTask'
import NewTask from './NewTask'
import CompleteTask from './CompleteTask'
import FailedTask from './FailedTask'

const TaskList = ({data}) => {
    
   const updateTaskStatus = (taskIndex, newStatus) => {
        // Get current logged in user
        const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'))
        if (!loggedInUser) return

        // Get all employees from localStorage
        const employees = JSON.parse(localStorage.getItem('employees') || '[]')
        
        // Find the current employee
        const employeeIndex = employees.findIndex(emp => emp.id === loggedInUser.id)
        if (employeeIndex === -1) return

        // Update the specific task
        const updatedTask = { ...employees[employeeIndex].tasks[taskIndex] }
        
        // Reset all status flags
        updatedTask.active = false
        updatedTask.newTask = false
        updatedTask.completed = false
        updatedTask.failed = false
        
        // Set the new status
        updatedTask[newStatus] = true
        
        // Update the task in the array
        employees[employeeIndex].tasks[taskIndex] = updatedTask
        
        // Recalculate task counts
        const tasks = employees[employeeIndex].tasks
        employees[employeeIndex].taskCounts = {
            active: tasks.filter(task => task.active).length,
            newTask: tasks.filter(task => task.newTask).length,
            completed: tasks.filter(task => task.completed).length,
            failed: tasks.filter(task => task.failed).length
        }
        
        // Update localStorage
        localStorage.setItem('employees', JSON.stringify(employees))
        
        // Update logged in user data
        const updatedLoggedInUser = { ...loggedInUser, tasks: employees[employeeIndex].tasks, taskCounts: employees[employeeIndex].taskCounts }
        localStorage.setItem('loggedInUser', JSON.stringify(updatedLoggedInUser))
        
        // Refresh the page to show updated data
        window.location.reload()
    }

    return (
        <div id='tasklist' className='h-[50%] overflow-x-auto flex items-center justify-start gap-5 flex-nowrap w-full py-1 mt-16'>
            {data.tasks && data.tasks.map((elem, idx) => {
                if (elem.active) {
                    return <AcceptTask key={idx} data={elem} taskIndex={idx} updateTaskStatus={updateTaskStatus} />
                }
                if (elem.newTask) {
                    return <NewTask key={idx} data={elem} taskIndex={idx} updateTaskStatus={updateTaskStatus} />
                }
                if (elem.completed) {
                    return <CompleteTask key={idx} data={elem} taskIndex={idx} updateTaskStatus={updateTaskStatus} />
                }
                if (elem.failed) {
                    return <FailedTask key={idx} data={elem} taskIndex={idx} updateTaskStatus={updateTaskStatus} />
                }
                return null
            })}
        </div>
    )
}

export default TaskList