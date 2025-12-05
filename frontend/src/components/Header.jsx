import React from 'react'
import { Link } from 'react-router-dom'

export default function Header(){
  return (
    <header className='bg-white shadow-sm'>
      <div className='max-w-6xl mx-auto flex items-center justify-between p-4'>
        <Link to='/' className='text-xl font-bold'>SMM Panel</Link>
        <nav className='flex gap-4'>
          <Link to='/services' className='text-gray-600'>Services</Link>
          <Link to='/dashboard' className='text-gray-600'>Dashboard</Link>
          <Link to='/login' className='text-sky-600'>Login</Link>
        </nav>
      </div>
    </header>
  )
}
