import axios from "axios";
import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const Home = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const videoRefs = useRef(new Map());
  const containerRef = useRef(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    
    axios
      .get("http://localhost:3000/api/food", { withCredentials: true })
      .then((response) => {
        if (!mounted) return;
        console.log("API Response:", response.data);
        
        // Check if the response contains foodItems or is the array directly
        const videoData = response.data.foodItems || response.data || [];
        setVideos(Array.isArray(videoData) ? videoData : []);
      })
      .catch((err) => {
        console.error("API Fetch Error:", err);
        if (!mounted) return;
        setError("Failed to load videos. Please try again later.");
        setVideos([]);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
      
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;
          if (!(video instanceof HTMLVideoElement)) return;
          if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
            video.play().catch((err) => {
              console.warn("Video play failed:", err);
            });
          } else {
            try {
              video.pause();
            } catch (err) {
              console.warn("Video pause failed:", err);
            }
          }
        });
      },
      { threshold: [0, 0.25, 0.6, 0.9, 1] }
    );

    videoRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [videos]);

  const setVideoRef = (id, node) => {
    if (node) videoRefs.current.set(id, node);
    else videoRefs.current.delete(id);
  };

  if (loading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-black text-white">
        <div className="text-xl">Loading videos...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-black text-white">
        <div className="text-xl text-red-500">{error}</div>
      </div>
    );
  }

  if (videos.length === 0) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-black text-white">
        <div className="text-xl">No videos found</div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="h-screen w-screen overflow-y-auto snap-y snap-mandatory bg-black text-white"
    >
      <div className="h-full">
        {videos.map((item) => {
          console.log("Video URL:", item.video);
          return (
            <section
              key={item._id || item.id}
              className="relative h-screen w-full snap-start flex items-center justify-center bg-black"
              role="listitem"
            >
              <video
                ref={(el) => setVideoRef(item._id || item.id, el)}
                className="absolute inset-0 h-full w-full object-cover"
                loop
                playsInline
                muted
                preload="metadata"
               
                onError={(e) => {
                  console.error("Video failed to load:", item.video, e);
                }}
              >
                <source src={item.video} type="video/mp4" />
                Your browser does not support the video tag.
              </video>

              <div className="absolute top-6 left-4 right-4 flex flex-col gap-3 pointer-events-auto">
                <p className="text-sm md:text-base max-w-xl line-clamp-2 text-white drop-shadow-md">
                  {item.description}
                </p>
                <div>
                  <Link
                    to={"/food-partner/" + item.foodPartner}
                    className="inline-block bg-white text-black px-4 py-2 rounded-full text-sm font-medium shadow-sm"
                  >
                    Visit Store
                  </Link>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};

export default Home;