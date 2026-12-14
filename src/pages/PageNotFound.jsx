import React from 'react'
import { Link } from 'react-router-dom'

const PageNotFound = () => {
  return (
    <div className='min-h-[60vh] flex flex-col items-center justify-center text-center'>
      <h1 className='text-7xl font-bold text-orange-500 mb-4'>404</h1>
      <h2 className='text-2xl font-bold text-orange-800 mb-2'>Page Not Found</h2>
      <p className='text-orange-700 mb-6'>Jo page aap dhoondh rahe ho, wo yahan nahi hai.</p>
      <Link to="/" className='px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-lg transition duration-300'>
        Back to Home
      </Link>
    </div>
  )
}

export default PageNotFound
