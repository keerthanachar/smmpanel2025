import React from 'react'
import { Link } from 'react-router-dom'

export default function Home(){
  return (
    <div className='min-h-screen flex items-center justify-center bg-gradient-to-br from-sky-50 to-white'>
      <div className='max-w-4xl w-full p-8 bg-white rounded-2xl shadow-lg'>
        <h1 className='text-3xl font-bold mb-4'>SMM Panel — Demo</h1>
        <p className='text-gray-600 mb-6'>Modern, responsive UI. This is a starter frontend. Connect it to the backend API at <code>/api</code>.</p>
        <div className='flex gap-4'>
          <Link to='/services' className='px-4 py-2 bg-sky-600 text-white rounded-md'>Browse Services</Link>
          <Link to='/login' className='px-4 py-2 border rounded-md'>Login</Link>
        </div>
      </div>
    </div>
  )
}
