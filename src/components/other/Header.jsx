import React, { useState } from 'react'
import { setLocalStorage } from '../../utils/localStorage'

const Header = (props) => {
    const logOutUser = () => {
        localStorage.setItem('loggedInUser','')
        props.changeUser('')
    }

    // Get the user's name from props.data
    const getUserName = () => {
        if (props.data) {
            // For employees, show firstName
            if (props.data.firstName) {
                return props.data.firstName
            }
            // Fallback to email if firstName not available
            if (props.data.email) {
                return props.data.email.split('@')[0] // Get part before @
            }
        }
        // Default fallback
        return 'User'
    }

    return (
        <div className='flex items-end justify-between'>
            <h1 className='text-2xl font-medium'>
                Hello <br /> 
                <span className='text-3xl font-semibold'>
                    {getUserName()} 👋
                    
                </span>
            </h1>
            <button 
                onClick={logOutUser} 
                className='bg-red-600 text-base font-medium text-white px-5 py-2 rounded-sm'
            >
                Log Out
            </button>
        </div>
    )
}

export default Header


