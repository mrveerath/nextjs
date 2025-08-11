import React from "react";

export interface SocialMediaFormProps {
  facebook: string;
  instagram: string;
  tiktok: string;
  twitter: string;
  reddit: string;
  onSocialMediaAddressChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function SocialMediaForm({
  facebook,
  instagram,
  tiktok,
  twitter,
  reddit,
  onSocialMediaAddressChange,
}: SocialMediaFormProps): React.ReactElement {
  return (
    <div className="bg-zinc-50 flex md:flex-row flex-col gap-4 dark:bg-zinc-800 rounded-lg  transition-all duration-300">
      {/* Facebook */}
      <div className="flex-1 min-w-0">
        <label
          htmlFor="facebook"
          className="block text-sm font-bold text-pink-600 mb-1 transition-colors duration-300"
        >
          Facebook
        </label>
        <input
          id="facebook"
          onChange={onSocialMediaAddressChange}
          value={facebook}
          type="text"
          name="facebook"
          className="w-full p-3 rounded-md border border-zinc-300 dark:border-zinc-600 bg-zinc-100 dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 dark:placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-pink-600 dark:focus:ring-pink-600 focus:border-transparent transition-all duration-200"
          placeholder="e.g., facebook.com/username or @username"
        />
      </div>

      {/* Instagram */}
      <div className="flex-1 min-w-0">
        <label
          htmlFor="instagram"
          className="block text-sm font-bold text-pink-600 mb-1 transition-colors duration-300"
        >
          Instagram
        </label>
        <input
          id="instagram"
          onChange={onSocialMediaAddressChange}
          value={instagram}
          type="text"
          name="instagram"
          className="w-full p-3 rounded-md border border-zinc-300 dark:border-zinc-600 bg-zinc-100 dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 dark:placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-pink-600 dark:focus:ring-pink-600 focus:border-transparent transition-all duration-200"
          placeholder="e.g., @username"
        />
      </div>

      {/* TikTok */}
      <div className="flex-1 min-w-0">
        <label
          htmlFor="tiktok"
          className="block text-sm font-bold text-pink-600 mb-1 transition-colors duration-300"
        >
          TikTok
        </label>
        <input
          id="tiktok"
          onChange={onSocialMediaAddressChange}
          value={tiktok}
          type="text"
          name="tiktok"
          className="w-full p-3 rounded-md border border-zinc-300 dark:border-zinc-600 bg-zinc-100 dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 dark:placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-pink-600 dark:focus:ring-pink-600 focus:border-transparent transition-all duration-200"
          placeholder="e.g., @username"
        />
      </div>

      {/* Twitter */}
      <div className="flex-1 min-w-0">
        <label
          htmlFor="twitter"
          className="block text-sm font-bold text-pink-600 mb-1 transition-colors duration-300"
        >
          Twitter
        </label>
        <input
          id="twitter"
          onChange={onSocialMediaAddressChange}
          value={twitter}
          type="text"
          name="twitter"
          className="w-full p-3 rounded-md border border-zinc-300 dark:border-zinc-600 bg-zinc-100 dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 dark:placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-pink-600 dark:focus:ring-pink-600 focus:border-transparent transition-all duration-200"
          placeholder="e.g., @username"
        />
      </div>

      {/* Reddit */}
      <div className="flex-1 min-w-0">
        <label
          htmlFor="reddit"
          className="block text-sm font-bold text-pink-600 mb-1 transition-colors duration-300"
        >
          Reddit
        </label>
        <input
          id="reddit"
          onChange={onSocialMediaAddressChange}
          value={reddit}
          type="text"
          name="reddit"
          className="w-full p-3 rounded-md border border-zinc-300 dark:border-zinc-600 bg-zinc-100 dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 dark:placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-pink-600 dark:focus:ring-pink-600 focus:border-transparent transition-all duration-200"
          placeholder="e.g., u/username"
        />
      </div>
    </div>
  );
}