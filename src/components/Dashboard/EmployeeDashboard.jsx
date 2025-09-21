import React, { useEffect, useState } from 'react'
import Header from '../other/Header'
import TaskListNumbers from '../other/TaskListNumbers'
import TaskList from '../TaskList/TaskList'

const EmployeeDashboard = (props) => {
  const [userData, setUserData] = useState(null)

  useEffect(() => {
    // Always pull fresh data from localStorage
    const user = JSON.parse(localStorage.getItem('loggedInUser'))
    if (user) {
      setUserData(user)
    }
  }, [])

  if (!userData) return <div className='text-white'>Loading employee data...</div>

  return (
    <div className='p-10 bg-[#1C1C1C] h-screen'>
      <Header changeUser={props.changeUser} data={userData} />
      <TaskListNumbers data={userData} />
     <TaskList data={userData} />

    </div>
  )
}

export default EmployeeDashboard
