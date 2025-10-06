import React from "react";
import { Link } from "react-router-dom";

const ChooseRegister = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 px-4">
      <div className="w-full max-w-md bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg p-6 flex flex-col gap-5">
        <header className="text-center">
          <h1 className="text-2xl font-semibold tracking-wide mb-2" id="choose-register-title">
            Register
          </h1>
          <p className="text-sm text-gray-500">
            Pick how you want to join the platform.
          </p>
        </header>

        <div className="flex flex-col gap-4">
          <Link
            to="/user/register"
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold text-center py-2 rounded-md transition"
          >
            Register as normal user
          </Link>

          <Link
            to="/food-partner/register"
            className="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 border border-gray-300 dark:border-gray-600 font-semibold text-center py-2 rounded-md hover:bg-gray-200 dark:hover:bg-gray-600 transition"
          >
            Register as food partner
          </Link>
        </div>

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

export default ChooseRegister;
