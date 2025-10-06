import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


const CreateFood = () => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [videoFile, setVideoFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const navigate = useNavigate();

  const handleVideoChange = (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      setVideoFile(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    } else {
      setVideoFile(null);
      setPreviewUrl("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !videoFile) {
      setMessage({ type: "error", text: "Please provide a name and a video." });
      return;
    }
    setLoading(true);
    setMessage(null);
    try {
      const fd = new FormData();
      fd.append("name", name);
      fd.append("description", description);
      fd.append("video", videoFile);

    const response= await axios.post("http://localhost:3000/api/food", fd, {
        
        withCredentials: true,
      });
      console.log( response.data);
      navigate("/"); // Redirect to home or another page

      setMessage({ type: "success", text: "Food created successfully." });
      setName("");
      setDescription("");
      setVideoFile(null);
      setPreviewUrl("");
    } catch (err) {
      setMessage({
        type: "error",
        text: err?.response?.data?.message || "Upload failed",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-xl bg-gray-200 rounded-2xl shadow-lg p-8 space-y-6 border border-gray-300"
      >
        <h2 className="text-3xl font-bold text-gray-900 text-center">
          🍽 Create Food
        </h2>

        {message && (
          <div
            className={`p-3 rounded-md text-center font-medium ${
              message.type === "error"
                ? "bg-red-200 text-red-800"
                : "bg-green-200 text-green-800"
            }`}
          >
            {message.text}
          </div>
        )}

        {/* Name Input */}
        <div>
          <label className="block text-sm font-semibold text-gray-800">
            Name
          </label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 block w-full rounded-lg border border-gray-400 bg-white p-2 shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="Enter food name"
          />
        </div>

        {/* Description Input */}
        <div>
          <label className="block text-sm font-semibold text-gray-800">
            Description
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="mt-1 block w-full rounded-lg border border-gray-400 bg-white p-2 shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            rows={3}
            placeholder="Short description (optional)"
          />
        </div>

        {/* Video Input */}
        <div>
          <label className="block text-sm font-semibold text-gray-800">
            Video
          </label>
          <input
          
            accept="video/*"
            type="file"
            onChange={handleVideoChange}
            className="mt-2 text-gray-700"
          />
          {previewUrl && (
            <div className="mt-3 rounded-xl overflow-hidden border border-gray-400 shadow">
              <video
                src={previewUrl}
                controls
                className="w-full h-64 object-cover"
              />
            </div>
          )}
        </div>

        {/* Buttons */}
        <div className="flex items-center justify-end gap-3">
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center px-6 py-2 bg-indigo-600 text-white text-lg rounded-lg shadow hover:bg-indigo-700 transition-all disabled:opacity-60"
          >
            {loading ? "Uploading..." : "Create"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateFood;
