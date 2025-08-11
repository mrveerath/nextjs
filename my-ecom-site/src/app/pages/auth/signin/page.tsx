'use client';

import React, { useEffect, useState } from "react";
import { Form, Input, Button, Checkbox, addToast } from "@heroui/react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { motion } from "framer-motion";
import Link from "next/link";
import { useAppContext } from "@/app/Context/AppProvider";
import { useRouter } from "next/navigation";

interface FormData {
  emailOrPhone: string;
  password: string;
}

export default function SignInPage(): React.ReactElement {
  const [submitted, setSubmitted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    emailOrPhone: '',
    password: ''
  });

  const { signin } = useAppContext();
  const router = useRouter();

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.emailOrPhone || !formData.password) return;

    setSubmitted(true);
    try {
      const signedIn = await signin(formData.emailOrPhone, formData.password);
      if (signedIn) {
        addToast({
          title: 'Success',
          description: 'You have successfully signed in!',
          color: 'success',
        });
        router.push('/');
      } else {
        addToast({
          title: 'Error',
          description: 'Invalid email or password.',
          color: 'danger',
        });
      }
    } catch (error) {
      addToast({
        title: 'Error',
        description: 'An unexpected error occurred.',
        color: 'danger',
      });
      console.error("Sign-in error:", error);
    } finally {
      setSubmitted(false);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 transition-all bg-white dark:bg-zinc-900">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md bg-white dark:bg-zinc-950 shadow-xl p-8"
      >
        {/* Logo */}
        <div className="text-4xl w-full text-center font-bold uppercase">
          <Link href="/" className="text-black dark:text-white">
            <span className="text-pink-600 dark:text-yellow-400">M</span>
            <span>e</span>
            <span>s</span>
          </Link>
        </div>
        <p className="text-sm text-center text-gray-600 dark:text-gray-400 mb-6">
          Please sign in to proceed
        </p>

        <Form className="space-y-6" onSubmit={onSubmit}>
          <Input
            isRequired
            errorMessage="Please enter a valid email or phone number"
            label="Email or Phone"
            size="lg"
            labelPlacement="outside"
            name="emailOrPhone"
            placeholder="Enter your email or phone"
            type="text"
            radius="none"
            className="w-full outline-1 outline-gray-400"
            value={formData.emailOrPhone}
            onChange={(e) => setFormData({ ...formData, emailOrPhone: e.target.value })}
          />
          <div className="relative w-full">
            <Input
              isRequired
              errorMessage="Please enter a valid password"
              label="Password"
              labelPlacement="outside"
              name="password"
              placeholder="Enter your password"
              type={showPassword ? "text" : "password"}
              className="w-full"
              radius="none"
              size="lg"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            />
            <Button
              type="button"
              className="absolute -right-6 top-[26px] w-6 p-2"
              size="lg"
              variant="light"
              onClick={togglePasswordVisibility}
              radius="sm"
            >
              {showPassword ? <FaEyeSlash className="text-gray-900 dark:text-gray-100" /> : <FaEye className="text-gray-900 dark:text-gray-100" />}
            </Button>
          </div>
          <div className="flex items-start justify-between w-full">
            <span className="flex items-center">
              <Checkbox about="remember-me" radius="none" color="danger">
                Remember Me
              </Checkbox>
            </span>
            <span>
              <Link className="font-bold text-pink-600" href="/pages/auth/forgot">
                Forgot Password?
              </Link>
            </span>
          </div>
          <Button 
            size="lg" 
            radius="none" 
            type="submit" 
            color="danger" 
            variant="solid" 
            isLoading={submitted}
            className="w-full"
          >
            {submitted ? "Signing In..." : "Sign In"}
          </Button>
          <div className="text-center">
            <span>Don't Have An Account? </span>
            <Link className="text-pink-600 font-bold" href="/pages/auth/signup">
              Sign Up
            </Link>
          </div>
        </Form>
      </motion.div>
    </div>
  );
}
