import React from 'react'

export default function Dashboard(){
  return (
    <div className='min-h-screen p-8 bg-gray-50'>
      <div className='max-w-5xl mx-auto'>
        <h2 className='text-2xl font-semibold mb-4'>Dashboard</h2>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
          <div className='p-4 bg-white rounded shadow'>
            <div className='text-gray-500'>Wallet Balance</div>
            <div className='text-xl font-bold'>₹0.00</div>
          </div>
          <div className='p-4 bg-white rounded shadow'>
            <div className='text-gray-500'>Active Orders</div>
            <div className='text-xl font-bold'>0</div>
          </div>
          <div className='p-4 bg-white rounded shadow'>
            <div className='text-gray-500'>Tickets</div>
            <div className='text-xl font-bold'>0</div>
          </div>
        </div>
      </div>
    </div>
  )
}
