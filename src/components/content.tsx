import React from 'react'

function Content() {
  return (
    <div className='flex justify-center h-screen items-center w-full shadow-2xl'>
      <button className='group relative text-neutral-500 px-12 py-6 bg-black rounded-lg text-5xl overflow-hidden'>
        Subscribe

        <span className='absolute inset-x-0 bottom-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent h-px w-3/4 mx-auto'></span>

        <span className='absolute opacity-0 group-hover:opacity-100 transition-opacity duration-300 inset-x-0 bottom-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent h-[4px] w-full mx-auto blur-sm'></span>
      </button>
    </div>
  )
}

export default Content