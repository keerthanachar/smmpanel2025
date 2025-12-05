import React, { useState } from 'react'
import { useParams } from 'react-router-dom'

export default function OrderPage(){
  const { id } = useParams()
  const [quantity, setQuantity] = useState(100)
  const [link, setLink] = useState('')

  return (
    <div className='min-h-screen p-8 bg-gray-50'>
      <div className='max-w-3xl mx-auto bg-white p-6 rounded-lg shadow'>
        <h2 className='text-xl font-semibold mb-4'>Place Order — {id}</h2>
        <label className='block mb-2'>Target link</label>
        <input value={link} onChange={e=>setLink(e.target.value)} className='w-full p-2 border rounded mb-4' placeholder='https://instagram.com/...' />
        <label className='block mb-2'>Quantity</label>
        <input type='number' value={quantity} onChange={e=>setQuantity(e.target.value)} className='w-full p-2 border rounded mb-4' />
        <div className='flex items-center justify-between'>
          <div>Total: <strong>₹{(quantity*0.5).toFixed(2)}</strong></div>
          <button className='px-4 py-2 bg-green-600 text-white rounded'>Place Order</button>
        </div>
      </div>
    </div>
  )
}
