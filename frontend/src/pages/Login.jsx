import React from 'react'
import { Link } from 'react-router-dom'

export default function Login(){
  return (
    <div className='min-h-screen flex items-center justify-center bg-gradient-to-br from-sky-50 to-white'>
      <div className='w-full max-w-md p-8 bg-white rounded-xl shadow'>
        <h2 className='text-2xl font-bold mb-6'>Login</h2>
        <input className='w-full p-3 border rounded mb-4' placeholder='Email' />
        <input className='w-full p-3 border rounded mb-4' placeholder='Password' type='password' />
        <button className='w-full py-3 bg-sky-600 text-white rounded mb-3'>Login</button>
        <div className='text-center'><Link to='/register' className='text-sky-600'>Register</Link></div>
      </div>
    </div>
  )
}
