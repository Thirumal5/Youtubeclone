import React, { use } from 'react'
import './Feed.css'
import { videos } from '../../Data' 
import { Link } from 'react-router-dom'
import { Api_key ,valueCounter} from '../../Api'
import { useEffect,useState } from 'react'
import moment from 'moment'

export default function Feed({category}) {
  const [data,setData]=useState([])
   const fetchData=async()=>{
    const videoList_url=`https://www.googleapis.com/youtube/v3/videos?part=snippet,contentDetails,statistics&chart=mostPopular&regionCode=US&videoCategoryId=${category}&key=${Api_key}&maxResults=48`;
    await fetch(videoList_url)
    .then(res=>res.json())
    .then(res=>setData(res.items))
    .catch(err=>console.log(err))
   }
   useEffect(()=>{  
    fetchData();
   },[category])
  return (
    <div className="p-4 grid sm:grid-cols-2  lg:grid-cols-4 gap-6">
      
       {data.map((data) => (
        <Link to={`video/${data.snippet.categoryId}/${data.id}`}>
        <div 
          key={data.id} 
          className="card bg-white"
        >
          <img 
            src={data.snippet.thumbnails.medium.url} 
            alt={data.snippet.title} 
            className="h-48 w-full object-cover rounded-lg mb-2"
          />
          <h4 className="font-semibold text-sm">{data.snippet.title}</h4>
          <h2 className="text-gray-500 text-xs">{data.snippet.channelTitle}</h2>
          <p className="text-gray-500 text-xs">{valueCounter(data.statistics.viewCount)} &bull; {moment(data.snippet.publishedAt).fromNow()}</p>
        </div>
        </Link>
      ))}
     
    </div>
  )
}
