import React from 'react'
import Sidebar from '../../Component/sidebar/sidebar'
import Feed from '../../Component/Feed/Feed'
import { useState } from 'react'

export default function Home({sidebar}) {
  const [category,setCategory]=useState(0)
  return (
    <>
     <Sidebar  sidebar={sidebar} category={category} setCategory={setCategory}/>
     <div className={`absolute left-60 top-20     ${sidebar?"":'large-container'}`}>
      <Feed category={category}/>
     </div>
    </>
  )
}
