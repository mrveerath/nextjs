import { useState } from "react";
import SocialMediaForm, { SocialMediaFormProps } from "./SocialMediaForm";

interface IContactFormProps {
  email: string;
  phone: string;
  website: string;
  supportEmail: string;
  socialMediaHandle: SocialMediaFormProps;
  onContactChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function ContactForm({
  email,
  phone,
  website,
  supportEmail,
  onContactChange,
  socialMediaHandle,
}: IContactFormProps): React.ReactElement {
  return (
    <div className=" bg-white dark:bg-zinc-900 rounded-lg transition-all duration-300">
      {/* Contact Details Section */}
      <div className="flex gap-4">
        {/* Email */}
        <div className="flex flex-col gap-1 w-full">
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1 transition-colors duration-300"
          >
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={email}
            onChange={onContactChange}
            className="w-full p-3 rounded-md border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent transition-all duration-200"
            placeholder="e.g., example@domain.com"
          />
        </div>

        {/* Phone */}
        <div className="flex flex-col gap-1 w-full">
          <label
            htmlFor="phone"
            className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1 transition-colors duration-300"
          >
            Phone
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={phone}
            onChange={onContactChange}
            className="w-full p-3 rounded-md border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 dark:focus:ring-green-400 focus:border-transparent transition-all duration-200"
            placeholder="e.g., +1 123-456-7890"
          />
        </div>

        {/* Website */}
        <div className="flex flex-col gap-1 w-full">
          <label
            htmlFor="website"
            className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1 transition-colors duration-300"
          >
            Website
          </label>
          <input
            type="url"
            id="website"
            name="website"
            value={website}
            onChange={onContactChange}
            className="w-full p-3 rounded-md border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 dark:focus:ring-purple-400 focus:border-transparent transition-all duration-200"
            placeholder="e.g., https://www.example.com"
          />
        </div>

        {/* Support Email */}
        <div className="flex flex-col gap-1 w-full">
          <label
            htmlFor="supportEmail"
            className="block text-sm font-medium text-gray-700 dark:text-gray-200 mb-1 transition-colors duration-300"
          >
            Support Email
          </label>
          <input
            type="email"
            id="supportEmail"
            name="supportEmail"
            value={supportEmail}
            onChange={onContactChange}
            className="w-full p-3 rounded-md border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-500 dark:focus:ring-yellow-400 focus:border-transparent transition-all duration-200"
            placeholder="e.g., support@domain.com"
          />
        </div>
      </div>

      {/* Social Media Section */}
      <div className="mt-6">
        <h1 className="text-lg mb-4 font-bold text-pink-600 dark:text-pink-400 transition-colors duration-300">
          Social Media Accounts
        </h1>
        <SocialMediaForm
          facebook={socialMediaHandle.facebook}
          twitter={socialMediaHandle.twitter}
          instagram={socialMediaHandle.instagram}
          reddit={socialMediaHandle.reddit}
          tiktok={socialMediaHandle.tiktok}
          onSocialMediaAddressChange={socialMediaHandle.onSocialMediaAddressChange}
        />
      </div>
    </div>
  );
}