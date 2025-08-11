"use client";
import Link from "next/link";
import React from "react";
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";

export default function Footer(): React.ReactElement {
  return (
    <footer className="bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 w-full shadow-md transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div>
            <h3 className="text-2xl font-bold uppercase flex items-center mb-4">
              <span className="text-pink-600 dark:text-yellow-400">M</span>
              <span className="text-gray-800 dark:text-white">e</span>
              <span className="text-gray-800 dark:text-white">s</span>
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Your one-stop shop for premium products and seamless shopping experiences.
            </p>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-pink-600 dark:hover:text-yellow-400 transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/explore" className="hover:text-pink-600 dark:hover:text-yellow-400 transition">
                  Explore
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-pink-600 dark:hover:text-yellow-400 transition">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/pages/profile" className="hover:text-pink-600 dark:hover:text-yellow-400 transition">
                  Profile
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-4">Contact Us</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <FaEnvelope className="text-pink-600 dark:text-yellow-400" />
                <span>support@mes.com</span>
              </li>
              <li className="flex items-center gap-2">
                <FaPhone className="text-pink-600 dark:text-yellow-400" />
                <span>+1 (800) 123-4567</span>
              </li>
              <li className="flex items-center gap-2">
                <FaMapMarkerAlt className="text-pink-600 dark:text-yellow-400" />
                <span>123 MES Lane, Shop City, USA</span>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-pink-600 dark:text-yellow-400 hover:text-pink-700 dark:hover:text-yellow-500 transition"
              >
                <FaFacebook size={24} />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-pink-600 dark:text-yellow-400 hover:text-pink-700 dark:hover:text-yellow-500 transition"
              >
                <FaTwitter size={24} />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-pink-600 dark:text-yellow-400 hover:text-pink-700 dark:hover:text-yellow-500 transition"
              >
                <FaInstagram size={24} />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 dark:border-gray-700 my-8" />

        {/* Copyright */}
        <div className="text-center text-sm text-gray-500 dark:text-gray-400">
          © {new Date().getFullYear()} MES. All rights reserved. |{" "}
          <Link href="/privacy" className="hover:text-pink-600 dark:hover:text-yellow-400 transition">
            Privacy Policy
          </Link>{" "}
          |{" "}
          <Link href="/terms" className="hover:text-pink-600 dark:hover:text-yellow-400 transition">
            Terms of Service
          </Link>
        </div>
      </div>
    </footer>
  );
}