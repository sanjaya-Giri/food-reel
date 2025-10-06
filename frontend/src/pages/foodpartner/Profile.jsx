import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const Profile = () => {
  const { id } = useParams();
  const [profile, setProfile] = useState(null);
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    axios
      .get(`http://localhost:3000/api/food-partner/${id}`, {
        withCredentials: true,
      })
      .then((response) => {
        setProfile(response.data.foodPartner);
        setVideos(response.data.foodPartner.foodItems || []);
      })
      .catch((error) => {
        console.error("Error fetching profile:", error);
      });
  }, [id]);

  return (
    <main className="max-w-[1100px] mx-auto px-6 py-8 flex flex-col gap-6">
      {/* Profile Header */}
      <section className="bg-white border border-gray-200 rounded-md shadow-sm p-6 flex flex-col gap-6">
        {/* Meta Info */}
        <div className="grid grid-cols-[120px_1fr] gap-6 items-center">
          <img
            className="w-[120px] h-[120px] rounded-full object-cover border-2 border-gray-200 bg-gray-100"
            src="https://images.unsplash.com/photo-1754653099086-3bddb9346d37?w=500&auto=format&fit=crop&q=60"
            alt="avatar"
          />
          <div className="grid gap-2">
            <h1
              className="inline-flex items-center border border-gray-200 bg-gray-50 text-gray-900 shadow-sm px-4 py-2 rounded-xl text-xl font-bold w-fit"
              title="Business name"
            >
              {profile?.name}
            </h1>
            <p
              className="inline-flex items-center border border-gray-200 bg-gray-50 text-gray-600 shadow-sm px-4 py-2 rounded-xl text-base w-fit"
              title="Address"
            >
              {profile?.address}
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-6 border-t border-dashed border-gray-300 pt-6">
          <div className="grid justify-items-center gap-1">
            <span className="text-lg text-gray-600">total meals</span>
            <span className="text-3xl font-extrabold">{profile?.totalMeals}</span>
          </div>
          <div className="grid justify-items-center gap-1">
            <span className="text-lg text-gray-600">customer served</span>
            <span className="text-3xl font-extrabold">{profile?.customersServed}</span>
          </div>
        </div>
      </section>

      {/* Separator */}
      <hr className="h-[1px] bg-gray-200 border-none" />

      {/* Video Grid */}
      <section className="grid grid-cols-3 sm:grid-cols-2 lg:grid-cols-3 ">
        {videos.map((v) => (
          <div
            key={v._id || v.id}
            className="relative  rounded-md overflow-hidden aspect-[3/4]"
          >
            <video
              className="w-full h-full object-cover"
              src={v.video}
              autoPlay
              loop
              muted
            />
          </div>
        ))}
      </section>
    </main>
  );
};

export default Profile;
