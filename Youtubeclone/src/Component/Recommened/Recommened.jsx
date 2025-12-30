import React, { useEffect, useState } from 'react';
import { Api_key, valueCounter } from '../../Api';
import moment from 'moment';
import { Link } from 'react-router-dom';

export default function Recommended({ categoryId }) {
  const [recommendedVideos, setRecommendedVideos] = useState([]);

  const fetchRecommended = async () => {
    const url = `https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics&chart=mostPopular&regionCode=US&videoCategoryId=${categoryId}&key=${Api_key}&maxResults=23`;
    await fetch(url)
      .then((res) => res.json())
      .then((res) => setRecommendedVideos(res.items || []))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchRecommended();
  }, [categoryId]);

  return (
    <div className='absolute right-0 top-20 w-[400px] space-y-4  pr-3'>
      {recommendedVideos?.map((data, index) => (
        data.snippet && (
          <Link key={index} to={`/video/${data.snippet.categoryId}/${data.id}`}>
           <div key={index} className='flex items-start space-x-3 cursor-pointer hover:bg-gray-900 p-2 rounded-lg'>
            <img 
              src={data.snippet.thumbnails.medium.url} 
              alt={data.snippet.title} 
              className='w-[180px] h-[100px] object-cover rounded-lg'
            />
            <div>
              <h4 className='font-semibold text-sm text-white line-clamp-2'>
                {data.snippet.title}
              </h4>
              <p className='text-gray-400 text-xs'>{data.snippet.channelTitle}</p>
              <p className='text-gray-500 text-xs'>
                {valueCounter(data.statistics.viewCount)} views • {moment(data.snippet.publishedAt).fromNow()}
              </p>
            </div>
          </div>
          </Link>
        )
      ))}
    </div>
  );
}
