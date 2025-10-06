import React from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const FoodPartnerLogin = () => {
  const navigate=useNavigate()
  const handleSubmit=async (e)=>{
    e.preventDefault();

    const email=e.target.email.value;
    const password=e.target.password.value;

    await axios.post(
        "http://localhost:3000/api/auth/food-partner/login",
        {
       
          email,
          password,
         
        },
        { withCredentials: true }
      )
      .then((response) => {
        console.log(response.data);
        navigate("/create-food");
      })
      .catch((error) => {
        console.error("There was an error registering!", error);
      });
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 px-4">
      <div className="w-full max-w-md bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg p-6 flex flex-col gap-5">
        <header className="text-center">
          <h1 className="text-2xl font-semibold tracking-wide mb-2">
            Partner Login
          </h1>
          <p className="text-sm text-gray-500">
            Manage your restaurant and menu here.
          </p>
        </header>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label
              htmlFor="email"
              className="text-xs uppercase tracking-wider font-semibold text-gray-500"
            >
              Email
            </label>
            <input
              name="email"
              type="email"
              placeholder="business@example.com"
              className="border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 rounded-md px-3 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="password"
              className="text-xs uppercase tracking-wider font-semibold text-gray-500"
            >
              Password
            </label>
            <input
              name="password"
              type="password"
              placeholder="••••••••"
              className="border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 rounded-md px-3 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
            />
          </div>

          <button
            type="submit"
            className="mt-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-md transition"
          >
            Sign In
          </button>
        </form>

        <div className="text-center text-sm text-gray-600 dark:text-gray-400">
          Don’t have a partner account?{" "}
          <Link
            to="/food-partner/register"
            className="text-blue-600 hover:underline font-semibold"
          >
            Create one
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FoodPartnerLogin;
