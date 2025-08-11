"use client";
import Link from "next/link";
import React, { useState } from "react";
import { FaUser, FaBars, FaTimes, FaSearch, FaHeart } from "react-icons/fa";
import { FaCartFlatbed } from "react-icons/fa6";
import ThemeToggleButton from "../ToggleTheme/ToggleTheme";
import { useAppContext } from "@/app/Context/AppProvider";

export default function Navbar(): React.ReactElement {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user } = useAppContext();
  console.log(user)


  return (
    <nav className="bg-white dark:bg-gray-900 text-black dark:text-white shadow-md w-full sticky top-0 left-0 z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="text-2xl font-bold uppercase flex items-center">
            <Link href="/" className="text-black dark:text-white">
              <span className="text-pink-600 dark:text-yellow-400">M</span>
              <span>e</span>
              <span>s</span>
            </Link>
          </div>

          {/* Desktop Search Bar */}
          <div className="hidden md:flex flex-1 max-w-lg mx-6">
            <div className="flex w-full rounded-full border-2 border-pink-600">
              <input
                type="text"
                placeholder="Search for products, brands, and more..."
                className="flex-1 h-10 px-4 outline-none rounded-l-full bg-white dark:bg-gray-800 dark:text-white"
              />
              <button className="h-10 w-12 text-white bg-pink-600 rounded-r-full flex items-center justify-center">
                <FaSearch />
              </button>
            </div>
          </div>

          {/* Right Section: Icons or Sign In */}
          <div className="hidden md:flex items-center gap-6">
            {user ? (
              <div className="flex items-center gap-4">
               {user.role === "user" && (
                <div className="flex items-center gap-4">
                  <Link href={`/pages/profile/${user._id}`}> <FaUser className="text-xl cursor-pointer hover:text-gray-700 dark:hover:text-gray-300 transition" /></Link>
                  <FaCartFlatbed className="text-xl cursor-pointer hover:text-gray-700 dark:hover:text-gray-300 transition" />
                </div>
               )}
               {
                user.role === "admin" && (
                    <Link href="/pages/admin/dashboard"> <FaUser className="text-xl cursor-pointer hover:text-gray-700 dark:hover:text-gray-300 transition" /></Link>
                )
               }
                <ThemeToggleButton />
              </div>
            ) : (
              <Link
                className="outline-pink-600 border-2 border-pink-600 bg-pink-600 px-4 py-2 text-white rounded-full text-sm"
                href="/pages/auth/signin"
              >
                Sign In
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      <div
        className={`absolute top-16 left-0 w-full bg-white dark:bg-gray-900 text-black dark:text-white shadow-md md:hidden transform ${
          menuOpen ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
        } transition-transform duration-300 ease-in-out`}
      >
        <div className="flex flex-col items-center py-4 space-y-4">
          <Link href="/" className="hover:text-pink-600 dark:hover:text-yellow-400 transition">
            Home
          </Link>
          <Link href="/explore" className="hover:text-pink-600 dark:hover:text-yellow-400 transition">
            Explore
          </Link>
          <Link href="/products" className="hover:text-pink-600 dark:hover:text-yellow-400 transition">
            Products
          </Link>

          {user ? (
            <>
              <FaUser className="text-xl cursor-pointer hover:text-gray-700 dark:hover:text-gray-300 transition" />
              <FaCartFlatbed className="text-xl cursor-pointer hover:text-gray-700 dark:hover:text-gray-300 transition" />
              <ThemeToggleButton />
            </>
          ) : (
            <Link
              className="border-2 border-pink-600 bg-pink-600 px-4 py-2 text-white rounded-full text-sm"
              href="/pages/auth/signin"
            >
              Sign In
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
