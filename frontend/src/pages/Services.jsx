import React from 'react'
import { Link } from 'react-router-dom'

const dummy = [
  { id: 'srv1', title: 'Instagram Followers', price: 0.50, desc: 'Real followers' },
  { id: 'srv2', title: 'YouTube Views', price: 0.10, desc: 'Quality views' },
  { id: 'srv3', title: 'Twitter Likes', price: 0.02, desc: 'Fast likes' }
]

export default function Services(){
  return (
    <div className='min-h-screen p-8 bg-gray-50'>
      <div className='max-w-5xl mx-auto'>
        <h2 className='text-2xl font-semibold mb-6'>Services</h2>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
          {dummy.map(s => (
            <div key={s.id} className='bg-white p-4 rounded-lg shadow'>
              <h3 className='font-bold'>{s.title}</h3>
              <p className='text-sm text-gray-500'>{s.desc}</p>
              <div className='mt-4 flex items-center justify-between'>
                <div className='text-lg font-semibold'>₹{s.price}</div>
                <Link to={'/service/'+s.id} className='px-3 py-1 bg-sky-600 text-white rounded'>Order</Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
