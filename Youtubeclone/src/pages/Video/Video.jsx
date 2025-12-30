import React from 'react'
import PlayVideo from '../../Component/PlayVideo/PlayVideo'
import Recommened from '../../Component/Recommened/Recommened'
import { useParams } from 'react-router-dom'

export default function Video() {
   const {videoId,categoryId}=useParams()
  return (
   
    <div>
      <div className='play-container'>
         <PlayVideo videoId={videoId} />
          <Recommened categoryId={categoryId} />
      </div>
    </div>
  )
}
