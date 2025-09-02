import React from 'react'
import react from '../assets/react.svg'
import html from '../assets/html.svg'
import css from '../assets/css.svg'
import js from '../assets/js.svg'
import bootstrap from '../assets/bootstrap.svg'
import figma from '../assets/figma.svg'
import nodejs from '../assets/nodejs.svg'
import tailwind from '../assets/tailwind.svg'
import cpp from '../assets/cpp.svg'

const About = () => {
  return (
    <div className="bg-black min-h-screen ">
      <div className='flex justify-center  mb-5 mt-6'>
        <h1 className='font-bold text-3xl  text-[rgb(0,188,255)]'>I have skills in</h1>
      </div>
      <div className='flex justify-center items-center gap-5 flex-wrap p-2'>
        <img 
          src={html}
          alt='html'
          className='w-16 h-16 hover:scale-110 transition-transform animate-spin  rounded-lg p-2'
        />
        <img
          src={css}
          alt='css'
          className='w-16 h-16 hover:scale-110 transition-transform animate-spin rounded-lg p-2'
        />
        <img
          src={js}
          alt='javascript'
          className='w-16 h-16 hover:scale-110 transition-transform animate-spin rounded-lg p-2'
        />
        <img
          src={bootstrap}
          alt='bootstrap'
          className='w-16 h-16 hover:scale-110 transition-transform animate-spin  rounded-lg p-2'
        />
         <img
          src={tailwind}
          alt='tailwind'
          className='w-16 h-16 hover:scale-110  transition-transform animate-spin rounded-lg p-2'
        />
        <img
          src={react}
          alt='react'
          className='w-16 h-16 hover:scale-120 transition-transform animate-spin  rounded-lg p-2'
        /> 
        
        
        <img
          src={nodejs}
          alt='nodejs'
          className='w-16 h-16 hover:scale-110 transition-transform animate-spin  rounded-lg p-2'
        />
        <img
          src={figma}
          alt='figma'
          className='w-16 h-16 hover:scale-110 transition-transform animate-spin rounded-lg p-2'/>
          <img
          src={cpp}
          alt='cpp'
          className='w-16 h-16 hover:scale-110 transition-transform animate-spin  rounded-lg p-2'/>
        
        
       
      </div>
    </div>
  )
}

export default About