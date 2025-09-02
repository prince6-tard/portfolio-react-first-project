import React from 'react'
import githubb from '../assets/githubb.svg'
import linkedinn from '../assets/linkedinn.svg'
import instagam from '../assets/instagam.svg'



const Link = () => {
  return (
    <div className='flex ml-65 mt-5'>
        <a href="https://github.com" target="_blank" rel="noopener noreferrer">
        <img
          src={githubb}
          alt="gitghub"
          className="w-10 h-10  hover:scale-110 transition-transform  rounded-full p-0 m-2.5"
        />
      </a>
      
      
      <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
        <img
          src={linkedinn}
          alt="LinkedIn"
          className="w-10 h-10 hover:scale-110 transition-transform  rounded-full p-0 m-2.5"
        />
      </a>
      
      <a href="https://www.instagram.com/prince.say.smth/" target="_blank" rel="noopener noreferrer">
        <img
          src={instagam}
          alt="Instagam"
          className="w-10 h-10  hover:scale-110 transition-transform  rounded-full p-0 m-2.5"
        />
      </a>
     
    </div>
  )
}

export default Link