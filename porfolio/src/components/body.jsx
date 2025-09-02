import React from 'react'
import image from '../assets/image.png'

const Body = () => {
  return (
    <>
    <div className=''>
    <div className="bg-black text-white flex justify-center items-center  ">
  {/* Text Content */}
  <div className=" mt-20 justify-center max-w-2xl">
    <p className="text-3xl font-bold mb-2">Hi, I am</p>
    <h1  className="hover:text-[rgb(255,0,51)] text-5xl ml-16 font-bold text-[#00BCFF]">Priyanshu Tiwari</h1>
    <p className="mt-5 text-2xl font-bold">
      I am a web developer, I have a passion for creating beautiful and functional websites. <br />
      Also I am a student of <br />computer science and engineering.
    </p>
  </div>
    {/* Profile Image */}
  
  <img
    src={image}
    alt="Priyanshu"
    className="mt-20 border-[rgb(0,188,255)] shadow-[rgb(0,188,255)] h-80 w-80 rounded-full shadow-lg"
  />
</div>
     </div>

 </>
  )
}
export default Body;