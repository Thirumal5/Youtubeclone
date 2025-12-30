import React from 'react'
import menu from '../../assets/menu.png'
import userprofile from '../../assets/user_profile.jpg'
import search from '../../assets/search.png'
import upload from '../../assets/upload.png'
import notification from '../../assets/notification.png'
import logo from '../../assets/logo.png'
import more from '../../assets/more.png'
export default function Navbar({Setsidebar}) {
  return (
    <>
     <div className='shadow-md p-4  flex gap-4  justify-between items-center '>
        <div className='flex justify-start gap-4'>
            <img src={menu} alt="" className='w-8 h-6' onClick={()=>Setsidebar(prev=>!prev)}/>
            <img src={logo} alt="" className='w-50px h-6'/>
           
        </div>
        <div className='flex justify-center relative'>
            <input type="text" placeholder='search' className='w-[400px] rounded-xl shadow-md p-2 outline-none'/>
            <img src={search} alt="" className='h-5 absolute right-6 top-4'/>
        </div>
        <div className='flex  gap-4 justify-end mr-5'>
            <img src={upload} alt="" className='h-6'/>
            <img src={more} alt=""  className='h-6'/>
            <img src={notification} alt="" className='h-6'/>
            <img src={userprofile} alt="" className='h-6 rounded-full'/>
        </div>
     </div>
    </>
  )
}
