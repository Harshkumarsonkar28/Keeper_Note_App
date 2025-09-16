import React from 'react'

const Header = () => {
  return (
    <>
      <header className='mb-6 flex items-center justify-between'>
       <div>
         <h1 className='text-3xl md:text-4xl font-extrabold text-indigo-700'> Keepper App</h1>
         <p className='text-sm text-slate-600 mt-1'>Quick, simple Notes  </p>
       </div>
       <div className="text-right text-sm text-slate-600">Built with Hooks • Reusable components</div>
      </header>
    </>
  )
}

export default Header
