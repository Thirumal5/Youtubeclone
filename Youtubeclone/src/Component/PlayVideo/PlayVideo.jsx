import React, { useEffect, useState } from "react";
import like from "../../assets/like.png";
import dislike from "../../assets/dislike.png";
import share from "../../assets/share.png";
import save from "../../assets/save.png";
import Recommened from "../Recommened/Recommened";
import moment from "moment";
import { Api_key, valueCounter } from "../../Api";

export default function PlayVideo({ videoId }) {
  const [videoData, setVideoData] = useState(null);
  const [channelData, setChannelData] = useState(null);
  const [comments, setComments] = useState([]);

  const fetchVideoDetails = async () => {
    const url = `https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics&id=${videoId}&key=${Api_key}`;
    await fetch(url)
      .then((res) => res.json())
      .then((res) => {
        setVideoData(res.items[0]);
        fetchChannelDetails(res.items[0].snippet.channelId);
      })
      .catch((err) => console.log(err));
  };

  const fetchChannelDetails = async (channelId) => {
    const url = `https://www.googleapis.com/youtube/v3/channels?part=snippet,statistics&id=${channelId}&key=${Api_key}`;
    await fetch(url)
      .then((res) => res.json())
      .then((res) => setChannelData(res.items[0]))
      .catch((err) => console.log(err));
  };

  const fetchComments = async () => {
    const url = `https://www.googleapis.com/youtube/v3/commentThreads?part=snippet&videoId=${videoId}&maxResults=20&key=${Api_key}`;
    await fetch(url)
      .then((res) => res.json())
      .then((res) => setComments(res.items))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchVideoDetails();
    fetchComments();
  }, [videoId]);

  return (
    <div className="p-4 text-white bg-black min-h-screen w-[70%]">
      <iframe
        width="910"
        height="520"
        src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
        title="YouTube video player"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      ></iframe>

      <h3 className="text-xl font-semibold mb-1">
        {videoData ? videoData.snippet.title : "Loading..."}
      </h3>

      <div className="flex justify-between items-center text-gray-400 mb-3">
        <p>
          {videoData ? valueCounter(videoData.statistics.viewCount) : "0"} views •{" "}
          {videoData ? moment(videoData.snippet.publishedAt).fromNow() : ""}
        </p>
        <div className="flex gap-4">
          <span className="flex items-center gap-1 cursor-pointer">
            <img src={like} alt="" className="w-5" />
            {videoData ? valueCounter(videoData.statistics.likeCount) : "0"}
          </span>
          <span className="flex items-center gap-1 cursor-pointer">
            <img src={dislike} alt="" className="w-5" />
          </span>
          <span className="flex items-center gap-1 cursor-pointer">
            <img src={share} alt="" className="w-5" /> Share
          </span>
          <span className="flex items-center gap-1 cursor-pointer">
            <img src={save} alt="" className="w-5" /> Save
          </span>
        </div>
      </div>

      <hr className="border-gray-700 mb-4" />

      {channelData && (
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-3">
            <img
              src={channelData.snippet.thumbnails.default.url}
              alt="channel-logo"
              className="w-12 h-12 rounded-full"
            />
            <div>
              <p className="font-semibold text-lg">
                {channelData.snippet.title}
              </p>
              <span className="text-gray-400 text-sm">
                {valueCounter(channelData.statistics.subscriberCount)} Subscribers
              </span>
            </div>
          </div>
          <button className="bg-red-600 px-4 py-2 rounded-lg hover:bg-red-700">
            Subscribe
          </button>
        </div>
      )}

      <div className="mb-6">
        <p className="text-gray-400">
          {videoData
            ? videoData.snippet.description.slice(0, 300)
            : "Loading..."}
          ...
        </p>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-3">Comments</h3>
        {comments && comments.length > 0 ? (
          comments.map((item) => (
            <div key={item.id} className="flex gap-3 mb-4">
              <img
                src={
                  item.snippet.topLevelComment.snippet.authorProfileImageUrl ||
                  user_profile
                }
                alt="user"
                className="w-10 h-10 rounded-full"
              />
              <div>
                <p className="text-gray-300 font-semibold">
                  {item.snippet.topLevelComment.snippet.authorDisplayName}
                </p>
                <p className="text-gray-400 mb-1">
                  {item.snippet.topLevelComment.snippet.textDisplay}
                </p>
                <div className="flex items-center gap-3 text-gray-400 text-sm">
                  <img src={like} alt="like" className="w-4" />
                  <span>{item.snippet.topLevelComment.snippet.likeCount}</span>
                  <img src={dislike} alt="dislike" className="w-4" />
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-400">No comments available.</p>
        )}
      </div>

      <Recommened />
    </div>
  );
}
