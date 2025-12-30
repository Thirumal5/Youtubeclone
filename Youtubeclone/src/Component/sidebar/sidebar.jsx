import React from 'react'
import home from '../../assets/home.png'
import game_icon from '../../assets/game_icon.png'
import automobiles from '../../assets/automobiles.png'
import sports from '../../assets/sports.png'
import entertainment from '../../assets/entertainment.png'
import tech from '../../assets/tech.png'
import music from '../../assets/music.png'
import blogs from '../../assets/blogs.png'
import news from '../../assets/news.png'
import jack from '../../assets/jack.png'
import simon from '../../assets/simon.png'
import tom from '../../assets/tom.png'
import megan from '../../assets/megan.png'
import cameron from '../../assets/cameron.png'

export default function Sidebar({ sidebar, category, setCategory }) {
  return (
    <div className={` flex flex-col p-4 shadow-md ${sidebar ? 'w-[220px]' : 'w-[120px]'}`}>
      <div className='flex flex-col gap-4 transition-all duration-200'>
        <div className='flex flex-col items-center cursor-pointer hover:bg-gray-200 p-2 transition-all duration-200' onClick={() => setCategory(0)}>
          <img src={home} alt="" className={`${sidebar ? 'w-6 h-6' : 'w-4 h-4'} ${category === 0 ? 'pb-1 border-b-2 border-red-500' : ''}`} />
          {sidebar && <h4>Home</h4>}
        </div>

        <div className='flex flex-col items-center cursor-pointer hover:bg-gray-200 p-2 transition-all duration-200' onClick={() => setCategory(20)}>
          <img src={game_icon} alt="" className={`${sidebar ? 'w-6 h-6' : 'w-4 h-4'} ${category === 20 ? 'pb-1 border-b-2 border-red-500' : ''}`} />
          {sidebar && <h4>Gaming</h4>}
        </div>

        <div className='flex flex-col items-center cursor-pointer hover:bg-gray-200 p-2 transition-all duration-200' onClick={() => setCategory(2)}>
          <img src={automobiles} alt="" className={`${sidebar ? 'w-6 h-6' : 'w-4 h-4'} ${category === 2 ? 'pb-1 border-b-2 border-red-500' : ''}`} />
          {sidebar && <h4>Automobiles</h4>}
        </div>

        <div className='flex flex-col items-center cursor-pointer hover:bg-gray-200 p-2 transition-all duration-200' onClick={() => setCategory(17)}>
          <img src={sports} alt="" className={`${sidebar ? 'w-6 h-6' : 'w-4 h-4'} ${category === 17 ? 'pb-1 border-b-2 border-red-500' : ''}`} />
          {sidebar && <h4>Sports</h4>}
        </div>

        <div className='flex flex-col items-center cursor-pointer hover:bg-gray-200 p-2 transition-all duration-200' onClick={() => setCategory(24)}>
          <img src={entertainment} alt="" className={`${sidebar ? 'w-6 h-6' : 'w-4 h-4'} ${category === 24 ? 'pb-1 border-b-2 border-red-500' : ''}`} />
          {sidebar && <h4>Entertainment</h4>}
        </div>

        <div className='flex flex-col items-center cursor-pointer hover:bg-gray-200 p-2 transition-all duration-200' onClick={() => setCategory(28)}>
          <img src={tech} alt="" className={`${sidebar ? 'w-6 h-6' : 'w-4 h-4'} ${category === 28 ? 'pb-1 border-b-2 border-red-500' : ''}`} />
          {sidebar && <h4>Technology</h4>}
        </div>

        <div className='flex flex-col items-center cursor-pointer hover:bg-gray-200 p-2 transition-all duration-200' onClick={() => setCategory(10)}>
          <img src={music} alt="" className={`${sidebar ? 'w-6 h-6' : 'w-4 h-4'} ${category === 10 ? 'pb-1 border-b-2 border-red-500' : ''}`} />
          {sidebar && <h4>Music</h4>}
        </div>

        <div className='flex flex-col items-center cursor-pointer hover:bg-gray-200 p-2 transition-all duration-200' onClick={() => setCategory(22)}>
          <img src={blogs} alt="" className={`${sidebar ? 'w-6 h-6' : 'w-4 h-4'} ${category === 22 ? 'pb-1 border-b-2 border-red-500' : ''}`} />
          {sidebar && <h4>Blogs</h4>}
        </div>

        <div className='flex flex-col items-center cursor-pointer hover:bg-gray-200 p-2 transition-all duration-200' onClick={() => setCategory(25)}>
          <img src={news} alt="" className={`${sidebar ? 'w-6 h-6' : 'w-4 h-4'} ${category === 25 ? 'pb-1 border-b-2 border-red-500' : ''}`} />
          {sidebar && <h4>News</h4>}
        </div>
      </div>

      <hr className='my-4 border-gray-300' />

      {sidebar && <h2 className='p-1 text-gray-700 font-bold text-sm mb-2'>Top Creators</h2>}
      <div className='flex flex-col'>
        {[{ img: jack, name: 'Jack' }, { img: simon, name: 'Simon' }, { img: tom, name: 'Tom' }, { img: megan, name: 'Megan' }, { img: cameron, name: 'Cameron' }].map((creator, i) => (
          <div key={i} className='flex items-center gap-2 p-2 rounded-lg cursor-pointer hover:bg-gray-200'>
            <img src={creator.img} alt="" className={`${sidebar ? 'w-9 h-9 rounded-full' : 'w-7 h-7 rounded-full'}`} />
            {sidebar && <h4>{creator.name}</h4>}
          </div>
        ))}
      </div>
    </div>
  )
}
