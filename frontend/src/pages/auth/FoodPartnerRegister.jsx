import React from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { useNavigate } from "react-router-dom";


const FoodPartnerRegister = () => {
  const navigate = useNavigate();

  const handleSubmit =async (e) => {
    e.preventDefault();

    const businessName = e.target.businessName.value;
    const contactName = e.target.contactName.value;
    const phone = e.target.phone.value;
    const email = e.target.email.value;
    const password = e.target.password.value;
    const address = e.target.address.value;

   await axios.post(
        "http://localhost:3000/api/auth/food-partner/register",
        {
          name: businessName,
          contactName,
          phone,
          email,
          password,
          address,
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
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-900 dark:to-gray-800 p-6">
      <div className="w-full max-w-md bg-white dark:bg-gray-800 shadow-lg rounded-xl p-8 flex flex-col gap-6">
        <header className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Partner Sign Up
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Grow your business with our platform.
          </p>
        </header>

        {/* Switch between user and partner */}
        <nav className="text-center text-sm text-gray-600 dark:text-gray-400 -mt-1">
          <strong className="font-semibold">Switch:</strong>{" "}
          <Link
            to="/user/register"
            className="text-blue-600 hover:underline dark:text-blue-400"
          >
            User
          </Link>{" "}
          •{" "}
          <Link
            to="/food-partner/register"
            className="text-blue-600 hover:underline dark:text-blue-400"
          >
            Food partner
          </Link>
        </nav>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label
              htmlFor="businessName"
              className="text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase"
            >
              Business Name
            </label>
            <input
              id="businessName"
              name="businessName"
              placeholder="Tasty Bites"
              className="border rounded-lg p-2 bg-gray-50 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
          </div>

          <div className="flex gap-4">
            <div className="flex flex-col gap-1 flex-1">
              <label
                htmlFor="contactName"
                className="text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase"
              >
                Contact Name
              </label>
              <input
                id="contactName"
                name="contactName"
                placeholder="Jane Doe"
                className="border rounded-lg p-2 bg-gray-50 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-blue-400 focus:outline-none"
              />
            </div>

            <div className="flex flex-col gap-1 flex-1">
              <label
                htmlFor="phone"
                className="text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase"
              >
                Phone
              </label>
              <input
                id="phone"
                name="phone"
                placeholder="+1 555 123 4567"
                className="border rounded-lg p-2 bg-gray-50 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-blue-400 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="email"
              className="text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="business@example.com"
              className="border rounded-lg p-2 bg-gray-50 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="password"
              className="text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase"
            >
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="Create password"
              className="border rounded-lg p-2 bg-gray-50 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="address"
              className="text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase"
            >
              Address
            </label>
            <input
              id="address"
              name="address"
              placeholder="123 Market Street"
              className="border rounded-lg p-2 bg-gray-50 dark:bg-gray-700 dark:text-white focus:ring-2 focus:ring-blue-400 focus:outline-none"
            />
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Full address helps customers find you faster.
            </p>
          </div>

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg font-semibold shadow-md transition-all duration-200"
          >
            Create Partner Account
          </button>
        </form>

        <div className="text-center text-sm text-gray-600 dark:text-gray-400">
          Already a partner?{" "}
          <Link
            to="/food-partner/login"
            className="text-blue-600 hover:underline dark:text-blue-400"
          >
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FoodPartnerRegister;
