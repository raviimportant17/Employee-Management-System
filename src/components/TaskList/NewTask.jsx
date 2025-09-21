// ===== UPDATED NewTask.jsx =====
import React from 'react'

const NewTask = ({ data, taskIndex, updateTaskStatus }) => {
    
    const handleAcceptTask = () => {
        updateTaskStatus(taskIndex, 'active')
    }

    return (
        <div className='flex-shrink-0 h-full w-[300px] p-5 bg-red-400 rounded-xl'>
            <div className='flex justify-between items-center'>
                <h3 className='bg-red-600 text-sm px-3 py-1 rounded'>{data.category}</h3>
                <h4 className='text-sm'>{data.taskDate}</h4>
            </div>
            <h2 className='mt-5 text-2xl font-semibold'>{data.taskTitle}</h2>
            <p className='text-sm mt-2'>{data.taskDescription}</p>
            
            <div className='flex justify-between mt-6'>
                <button 
                    onClick={handleAcceptTask}
                    className='bg-green-500 hover:bg-green-600 py-1 px-2 text-xs rounded font-medium'
                >
                    Accept Task
                </button>
            </div>
        </div>
    )
}

export default NewTask