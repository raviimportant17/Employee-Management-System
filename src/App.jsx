import React, { useEffect, useState } from 'react'
import { setLocalStorage } from './utils/localStorage'  // Import your localStorage function
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'

function App() {
    const [user, setUser] = useState(null)
    const [userData, setUserData] = useState(null)

    useEffect(() => {
        // Initialize localStorage with your data first
        setLocalStorage()
        
        const loggedInUser = localStorage.getItem('loggedInUser')
        if (loggedInUser && loggedInUser !== '') {
            try {
                const parsedUser = JSON.parse(loggedInUser)
                setUser(parsedUser.role)
                setUserData(parsedUser)
            } catch (error) {
                console.error('Error parsing logged in user:', error)
                localStorage.removeItem('loggedInUser')
            }
        }
    }, [])

    const handleLogin = (role, data) => {
        setUser(role)
        setUserData(data)
        localStorage.setItem('loggedInUser', JSON.stringify({...data, role: role}))
    }

    const changeUser = () => {
        setUser(null)
        setUserData(null)
        localStorage.setItem('loggedInUser', '')
    }

    return (
        <>
            {!user ? (
                <Login handleLogin={handleLogin} />
            ) : user === 'admin' ? (
                <AdminDashboard changeUser={changeUser} data={userData} />
               
            ) : user === 'employee' ? (
                <EmployeeDashboard changeUser={changeUser} data={userData} />
            ) : (
                <Login handleLogin={handleLogin} />
            )}
        </>
    )
}


export default App