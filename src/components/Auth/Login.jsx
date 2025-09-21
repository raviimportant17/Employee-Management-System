import React, { useState } from 'react'

const Login = ({handleLogin}) => {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')

    const submitHandler = (e) => {
        e.preventDefault()
        setError('') // Clear previous errors
        
        if (!email || !password) {
            setError('Please fill in all fields')
            return
        }

        // Check admin login using your exact localStorage structure
        const adminData = JSON.parse(localStorage.getItem('admin') || '[]')
        const admin = adminData.find(admin => admin.email === email && admin.password === password)
        
        if (admin) {
            const adminUserData = {
                id: admin.id,
                email: admin.email,
                firstName: admin.firstName, // Now uses actual firstName from localStorage
                lastName: 'User',
                role: 'admin'
            }
            handleLogin('admin', adminUserData)
            setEmail("")
            setPassword("")
            return
        }

        // Get employees from localStorage using your exact structure
        const employees = JSON.parse(localStorage.getItem('employees') || '[]')

        // Find employee with matching credentials
        const employee = employees.find(emp => 
            emp.email === email && emp.password === password
        )

        if (employee) {
            // Employee login successful
            handleLogin('employee', employee)
            setEmail("")
            setPassword("")
        } else {
            setError('Invalid email or password')
        }
    }

    return (
        <div className='flex h-screen w-screen items-center justify-center'>
            <div className='border-2 rounded-xl border-emerald-600 p-20'>
                <form 
                    onSubmit={(e) => {
                        submitHandler(e)
                    }}
                    className='flex flex-col items-center justify-center'
                >
                    <input 
                        value={email}
                        onChange={(e) => {
                            setEmail(e.target.value)
                        }}
                        required 
                        className='outline-none bg-transparent border-2 border-emerald-600 font-medium text-lg py-2 px-6 rounded-full placeholder:text-gray-400' 
                        type="email" 
                        placeholder='Enter your email'
                    />
                    <input
                        value={password}
                        onChange={(e) => {
                            setPassword(e.target.value)
                        }}
                        required 
                        className='outline-none bg-transparent border-2 border-emerald-600 font-medium text-lg py-2 px-6 rounded-full mt-3 placeholder:text-gray-400' 
                        type="password" 
                        placeholder='Enter password' 
                    />
                    
                    {/* Show error message if login fails */}
                    {error && (
                        <p className='text-red-500 text-sm mt-2'>{error}</p>
                    )}
                    
                    <button className='mt-7 text-white border-none outline-none hover:bg-emerald-700 font-semibold bg-emerald-600 text-lg py-2 px-8 w-full rounded-full placeholder:text-white'>
                        Log in
                    </button>
                </form>
                
                {/* Demo credentials for testing */}
                <div className='mt-4 text-sm text-gray-400 text-center'>
                    <p>Admin: admin@example.com / 123</p>
                    <p>Employee: e@e.com / 123</p>
                </div>
            </div>
        </div>
    )
}

export default Login