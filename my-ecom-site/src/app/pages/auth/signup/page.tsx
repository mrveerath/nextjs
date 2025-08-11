'use client';

import React, { useState } from "react";
import { Form, Input, Button, Radio, RadioGroup, Select, SelectItem } from "@heroui/react";
import { motion } from "framer-motion";
import Link from "next/link";
import { FaEnvelope, FaEye, FaEyeSlash, FaPhone } from "react-icons/fa";
import { useAppContext } from "@/app/Context/AppProvider";
import { useRouter } from "next/navigation";

interface SUser {
  name: string;
  gender: string;
  emailOrPhone: string;
  password: string;
  region: string;
}

export default function SignUpPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [signinType, setSigninType] = useState<string>("email");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [regions, setRegions] = useState<string[]>([
    "Koshi","Madhesh","Bagmati","Gandaki","Lumbini","Karnali","Sudurpaschim"
  ]);
  const router = useRouter();
  const { signin } = useAppContext();
  const [user, setUser] = useState<SUser>({
    name: "",
    gender: "",
    emailOrPhone: "",
    password: "",
    region: "",
  });

  // Toggle Password Visibility
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  // Handle Input Change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  // Handle Submit
  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setSuccess(null);

    const data = {
      ...user,
      signinType,
    };
    console.log(data);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...user, signinType }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Registration failed");
      console.log(data)
      setSuccess("Account created successfully! Redirecting...");
      router.push(`/pages/auth/verify/${data.user.signedUpWith}=${data.user.email}`);
    } catch (error: any) {
      setError(error.message || "Something went wrong during registration");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 transition-all bg-white dark:bg-zinc-900">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md bg-white dark:bg-zinc-950 shadow-xl p-8"
      >
        <div className="text-2xl font-bold uppercase flex items-center justify-center">
          <Link href="/" className="text-center text-4xl w-full text-black dark:text-white">
            <span className="text-pink-600 dark:text-yellow-400">M</span>e<span>s</span>
          </Link>
        </div>
        <p className="text-sm text-center text-gray-600 dark:text-gray-400 mb-6">
          Create your account to proceed
        </p>

        <Form className="space-y-6" onSubmit={onSubmit}>
          {error && <div className="text-red-500 text-sm text-center">{error}</div>}
          {success && <div className="text-green-500 text-sm text-center">{success}</div>}

          {/* Email/Phone Toggle */}
          <div className="flex gap-2 mb-4 w-full">
            <button
              type="button"
              className={`p-2 flex items-center justify-center gap-4 w-full font-bold border-b-2 dark:text-white ${signinType === "email" ? "text-pink-600 border-pink-600" : ""
                }`}
              onClick={() => setSigninType("email")}
            >
              <FaEnvelope /> Email
            </button>
            <button
              disabled
              type="button"
              className={`p-2 flex items-center justify-center gap-4 w-full font-bold border-b-2 dark:text-white ${signinType === "phone" ? "text-pink-600 border-pink-600" : ""
                }`}
              onClick={() => setSigninType("phone")}
            >
              <FaPhone /> Phone
            </button>
          </div>

          {/* Email or Phone Input */}
          <Input
            isRequired
            label={signinType === "email" ? "Email" : "Phone"}
            name="emailOrPhone"
            placeholder={`Enter your ${signinType}`}
            type={signinType === "email" ? "email" : "tel"}
            value={user.emailOrPhone}
            onChange={handleChange}
            className="w-full outline-1 outline-gray-400 focus:outline-pink-600"
          />

          {/* Password Input */}
          <div className="relative w-full">
            <Input
              isRequired
              label="Password"
              name="password"
              placeholder="Enter your password"
              type={showPassword ? "text" : "password"}
              value={user.password}
              onChange={handleChange}
              className="w-full"
            />
            <Button
              type="button"
              variant="transparent"
              className="absolute -right-2 top-2 p-2"
              onClick={togglePasswordVisibility}
            >
              {showPassword ? (
                <FaEyeSlash className="text-gray-900 dark:text-gray-100" />
              ) : (
                <FaEye className="text-gray-900 dark:text-gray-100" />
              )}
            </Button>
          </div>

<div className="w-full">
  <Select
    label="Region"
    name="region"
    value={user.region}
    onChange={(e) => setUser({ ...user, region: regions[e.target.value] })}
  >
    {regions.map((region,index) => (
      <SelectItem key={region} value={region}>
        {region}
      </SelectItem>
    ))}
    </Select>
</div>

          {/* Name Input */}
          <Input
            isRequired
            label="Name"
            name="name"
            placeholder="Enter your name"
            type="text"
            value={user.name}
            onChange={handleChange}
            className="w-full mt-4 outline-1 outline-gray-400 focus:outline-pink-600"
          />

          {/* Gender Radio Group */}
          <RadioGroup
            name="gender"
            value={user.gender} // Bind to state
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setUser({ ...user, gender: e.target.value })
            }
            label="Select Your Gender"
            color="danger"
            orientation="horizontal"
          >
            <Radio value="male">Male</Radio>
            <Radio value="female">Female</Radio>
            <Radio value="other">Other</Radio>
          </RadioGroup>

          {/* Submit Button */}
          <Button
            isLoading={isLoading}
            color="danger"
            type="submit"
            className="w-full flex items-center justify-center gap-2"
          >
            {isLoading ? "Signing Up..." : "Sign Up"}
          </Button>

          {/* Already have an account? */}
          <div className="text-center">
            <span className="text-gray-600 dark:text-gray-400">Already have an account? </span>
            <Link className="text-pink-600 font-bold hover:text-pink-700" href="/pages/auth/signin">
              Sign In
            </Link>
          </div>
        </Form>
      </motion.div>
    </div>
  );
}