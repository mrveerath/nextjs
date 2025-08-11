"use client";
import React, { useState, useRef } from "react";

export default function OtpVerificationPage(): React.ReactElement {
  const [otpArray, setOtpArray] = useState<string[]>(new Array(6).fill(""));
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Extract userId from URL (assuming it's after '=' as per your example)
  const url = new URL(window.location.href);
  const lastUrl = url.pathname.split("=").pop() || "";

  // Handle individual key input
  const handleChange = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    const value = e.key;

    if (value === "Backspace") {
      const newOtpArray = [...otpArray];
      newOtpArray[index] = "";
      setOtpArray(newOtpArray);
      if (index > 0) {
        inputRefs.current[index - 1]?.focus();
      }
    } else if (value === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (value === "ArrowRight" && index < otpArray.length - 1) {
      inputRefs.current[index + 1]?.focus();
    } else if (/^\d$/.test(value)) {
      const newOtpArray = [...otpArray];
      newOtpArray[index] = value;
      setOtpArray(newOtpArray);
      if (index < otpArray.length - 1) {
        inputRefs.current[index + 1]?.focus();
      }
    }
  };

  // Handle paste event from clipboard
  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>, index: number) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").trim();
    if (/^\d{1,6}$/.test(pastedData)) {
      const newOtpArray = new Array(6).fill("");
      pastedData.split("").forEach((char, i) => {
        if (i < 6) newOtpArray[i] = char;
      });
      setOtpArray(newOtpArray);
      // Focus the last filled input or the end
      const lastFilledIndex = Math.min(pastedData.length - 1, 5);
      inputRefs.current[lastFilledIndex]?.focus();
    }
  };

  // Handle OTP submission
  const handleOtpSubmit = async () => {
    const otp = otpArray.join("");
    if (otp.length !== 6) {
      alert("Please enter a 6-digit OTP");
      return;
    }
    try {
      const response = await fetch("/api/auth/verify", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ user: lastUrl, otp }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error(errorData);
        throw new Error(errorData.error || "Verification failed");
      } else {
        window.location.href = "/pages/auth/signin";
      }
    } catch (error) {
      console.error("OTP submission error:", error);
      alert("Failed to verify OTP. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 transition-colors duration-300">
      <div className="w-full max-w-md p-8 bg-white dark:bg-gray-800 rounded-xl shadow-2xl transform transition-all duration-300 hover:shadow-3xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-pink-600 dark:text-pink-500">
            Verify Your Account
          </h1>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            An OTP has been sent to{" "}
            <span className="font-semibold">{lastUrl}</span>
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-300">
            Please enter the 6-digit code below
          </p>
        </div>

        {/* OTP Input */}
        <div className="flex justify-center space-x-3 mb-8">
          {otpArray.map((value, index) => (
            <input
              key={index}
              type="text"
              maxLength={1}
              value={value}
              onKeyDown={(e) => handleChange(e, index)}
              onPaste={(e) => handlePaste(e, index)}
              ref={(el) => (inputRefs.current[index] = el)}
              className="w-12 h-12 text-center text-xl font-semibold text-gray-800 dark:text-gray-100 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-600 focus:border-transparent transition-all duration-200 shadow-sm hover:shadow-md"
              aria-label={`OTP digit ${index + 1}`}
            />
          ))}
        </div>

        {/* Submit Button */}
        <button
          onClick={handleOtpSubmit}
          className="w-full py-3 px-4 bg-pink-600 text-white font-semibold rounded-lg shadow-md hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:ring-offset-2 dark:focus:ring-offset-gray-800 transition-all duration-200"
        >
          Verify OTP
        </button>

        {/* Resend Option */}
        <p className="mt-4 text-center text-sm text-gray-600 dark:text-gray-400">
          Didn’t receive the OTP?{" "}
          <a href="#" className="text-pink-600 dark:text-pink-500 hover:underline">
            Resend
          </a>
        </p>
      </div>
    </div>
  );
}