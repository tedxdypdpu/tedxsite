import Header from '@/components/common/Header'
import React from 'react'

function page() {
  return (
    <div className='min-h-screen'>
        <Header />
        <div className="flex flex-col items-center justify-center py-32 px-4 min-h-[60vh] mt-10 mx-auto max-w-xl">
          <svg className="w-16 h-16 mb-6 text-red-600 drop-shadow-lg" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" className="text-red-700" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2" />
          </svg>
          <h1 className="text-4xl font-extrabold mb-4 text-center text-white tracking-wide">
            Online Ticket Sales Closed
          </h1>
          <p className="text-lg text-center mb-2 text-gray-300">But don&apos;t worry!</p>
          <p className="text-xl text-center font-semibold text-red-500 mb-6">
            On-spot tickets are available at the venue.
          </p>
          <div className="mt-4 flex flex-col items-center">
            <span className="inline-block text-white px-6 py-2 font-bold tracking-wider uppercase">
              See you at TED<span className="text-red-500">x</span>DYPDPU
            </span>
          </div>
        </div>
    </div>
  )
}

export default page