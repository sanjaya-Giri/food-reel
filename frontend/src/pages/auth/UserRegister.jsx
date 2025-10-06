import axios from "axios";
import React from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";


const UserRegister = () => {
  const navigate=useNavigate();
  const handleSubmit=async (e)=>{
    e.preventDefault();

    const firstName=e.target.firstName.value;
    const lastName=e.target.lastName.value;
    const email=e.target.email.value;
    const password=e.target.password.value;

   const response= await axios.post("http://localhost:3000/api/auth/user/register",{
      fullName:firstName+" "+lastName,
      email,
      password
    },{
      withCredentials:true
    })
    console.log(response.data);
    navigate("/")
    

  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 px-4">
      <div className="w-full max-w-md bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg p-6 flex flex-col gap-5">
        <header className="text-center">
          <h1 className="text-2xl font-semibold tracking-wide mb-2">
            Create your account
          </h1>
          <p className="text-sm text-gray-500">
            Join to explore and enjoy delicious meals.
          </p>
        </header>

        <nav className="text-center text-sm text-gray-600 dark:text-gray-400 -mt-1">
          <strong className="font-semibold">Switch:</strong>{" "}
          <Link to="/user/register" className="text-blue-600 hover:underline font-semibold">
            User
          </Link>{" "}
          •{" "}
          <Link to="/food-partner/register" className="text-blue-600 hover:underline font-semibold">
            Food partner
          </Link>
        </nav>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex flex-col gap-1 flex-1">
              <label htmlFor="firstName" className="text-xs uppercase tracking-wider font-semibold text-gray-500">
                First Name
              </label>
              <input
                name="firstName"
                placeholder="Jane"
                className="border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 rounded-md px-3 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
              />
            </div>

            <div className="flex flex-col gap-1 flex-1">
              <label htmlFor="lastName" className="text-xs uppercase tracking-wider font-semibold text-gray-500">
                Last Name
              </label>
              <input
                name="lastName"
                placeholder="Doe"
                className="border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 rounded-md px-3 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="email" className="text-xs uppercase tracking-wider font-semibold text-gray-500">
              Email
            </label>
            <input
              name="email"
              type="email"
              placeholder="you@example.com"
              className="border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 rounded-md px-3 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="password" className="text-xs uppercase tracking-wider font-semibold text-gray-500">
              Password
            </label>
            <input
              name="password"
              type="password"
              placeholder="••••••••"
              className="border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 rounded-md px-3 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none"
            />
          </div>

          <button type="submit" className="mt-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-md transition">
            Sign Up
          </button>
        </form>

        <div className="text-center text-sm text-gray-600 dark:text-gray-400">
          Already have an account?{" "}
          <Link to="/user/login" className="text-blue-600 hover:underline font-semibold">
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
};

export default UserRegister;
