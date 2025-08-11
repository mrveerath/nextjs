'use client';

import React from "react";
import { Form, Input, Button } from "@heroui/react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function page() {
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget as HTMLFormElement));

  };

  return (
    <div className={`min-h-screen flex items-center justify-center p-6 transition-all bg-white dark:bg-zinc-900`}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.5 }}
        className="w-full  max-w-md bg-white dark:bg-zinc-950  shadow-xl p-8"
      >
        <h1 className="text-3xl font-bold text-center text-gray-800 dark:text-gray-100">Forgot Password</h1>
        <p className="text-sm mt-2 text-center text-gray-600 dark:text-gray-400 mb-6">
          Please Enter Your Account Reated Email To Reset Your Password
        </p>

        <Form className="space-y-6" onSubmit={onSubmit}>
          <Input
            isRequired
            errorMessage="Please enter a valid email"
            label="Email"
            size="lg"
            labelPlacement="outside"
            name="email"
            placeholder="Enter your email"
            type="email"
            radius="none"
            className="w-full outline-1 outline-gray-400"
          />
            <Button size="lg" radius="none" type="submit" color="danger" variant="solid" className=" w-full">
              Find
            </Button>
            <div className="flex items-start justify-between w-full">
              <Link className="text-pink-600 font-bold" href={"/pages/authentication/signup"}>Sign Up </Link>
              <Link className="text-pink-600 font-bold" href={"/pages/authentication/singin"}>Sign In </Link>
            </div>
        </Form>

      </motion.div>
    </div>
  );
}
