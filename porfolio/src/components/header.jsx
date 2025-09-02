import React from 'react'
import { useState } from 'react';

const Header = () => {
  const [loggedIn, setLoggedIn] = useState(false);
  const [showLoginForm, setShowLoginForm] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLoggedInClick = () => {
    if (!loggedIn) {
      setShowLoginForm(true);
    } else {
      setLoggedIn(false);
      setEmail('');
      setPassword('');
    }
  }

  const handleLoginSubmit = (event) => {
    event.preventDefault();
    if (email && password) {
      setLoggedIn(true);
      setShowLoginForm(false);
      setEmail('');
      setPassword('');
    }
  }

  const handleCloseForm = () => {
    setShowLoginForm(false);
    setEmail('');
    setPassword('');
  }

  return (
    <>
      <div className='headerBg bg-[#000000] flex justify-around items-center py-4'>
        <div className='text-[rgb(0,188,255)] text-4xl font-bold'> Priyanshu</div>
        <ul className='flex justify-between w-1/2 text-[rgb(255,255,255)]'>
          <li className='hover:text-[rgb(0,188,255)] cursor-pointer'>Home</li>
          <li className='hover:text-[rgb(0,188,255)] cursor-pointer'>About</li>
          <li className='hover:text-[rgb(0,188,255)] cursor-pointer'>Projects</li>
          <li>
            <button
              onClick={handleLoggedInClick}
              className='bg-[rgba(43,183,234,0.64)] text-white rounded-md hover:bg-blue-700 transition-colors px-4 py-2'
            >
              {loggedIn ? 'Logout' : 'Login'}
            </button>
          </li>
        </ul>
      </div>

      {/* Login Form Modal */}
      {showLoginForm && (
        <div className='fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50'>
          <div className='bg-[#1a1a1a] border border-[rgb(0,188,255)] p-6 rounded-lg text-white max-w-md w-full mx-4 relative'>
            {/* Close Button */}
            <button
              onClick={handleCloseForm}
              className='absolute top-2 right-2 text-white hover:text-[rgb(0,188,255)] text-2xl'
            >
              ×
            </button>
            
            <h2 className='text-2xl font-bold mb-6 text-[rgb(0,188,255)] text-center'>Login</h2>
            
            <form onSubmit={handleLoginSubmit}>
              <div className='mb-4'>
                <label className='block text-white mb-2 font-medium'>Email</label>
                <input
                  type='email'
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className='w-full p-3 border border-[rgb(0,188,255)] rounded-md bg-[#000000] text-white focus:outline-none focus:border-blue-400 transition-colors'
                  placeholder='Enter your email'
                  required
                />
              </div>
              
              <div className='mb-6'>
                <label className='block text-white mb-2 font-medium'>Password</label>
                <input
                  type='password'
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className='w-full p-3 border border-[rgb(0,188,255)] rounded-md bg-[#000000] text-white focus:outline-none focus:border-blue-400 transition-colors'
                  placeholder='Enter your password'
                  required
                />
              </div>
              
              <div className='flex gap-3'>
                <button 
                  type='submit' 
                  className='flex-1 bg-[rgb(0,188,255)] text-white rounded-md px-4 py-3 hover:bg-blue-600 transition-colors font-medium'
                >
                  Login
                </button>
                <button 
                  type='button'
                  onClick={handleCloseForm}
                  className='flex-1 bg-gray-600 text-white rounded-md px-4 py-3 hover:bg-gray-700 transition-colors font-medium'
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )

}


export default Header;
