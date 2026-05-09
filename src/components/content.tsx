import React from 'react'
import {motion} from "motion/react"
import Card from './ui/card'


function Content() {
  return (
    <div>
    <div className='flex justify-center h-screen items-center w-full shadow-2xl'>
      <motion.button
     whileHover={{
        rotate: 10,
        boxShadow: "0px 20px 50px rgba(8,112,184,0.7)"
     }}
     transition={{
        duration: 2,
        ease: "easeInOut"
     }}
      className='group relative text-neutral-500 px-12 py-6 bg-black rounded-lg text-5xl overflow-hidden'>
        Subscribe

        <span className='absolute inset-x-0 bottom-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent h-px w-3/4 mx-auto'></span>

        <span className='absolute opacity-0 group-hover:opacity-100 transition-opacity duration-300 inset-x-0 bottom-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent h-[4px] w-full mx-auto blur-sm'></span>
      </motion.button> 
    </div>
    <div className='flex justify-center h-screen items-center w-full shadow-2xl'>
      <Card />
    </div>
    </div>
  )
}

export default Content