import React from "react";

interface AddressFormProps {
  street: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
  onAddressChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function AddressForm({
  street,
  city,
  state,
  country,
  postalCode,
  onAddressChange,
}: AddressFormProps): React.ReactElement {
  return (
    <div className="flex flex-wrap gap-4 bg-zinc-50 dark:bg-zinc-900  rounded-lg transition-all duration-300">
      {/* Street */}
      <div className="flex-1 min-w-0">
        <label
          htmlFor="street"
          className="text-sm mb-2 text-pink-600 font-bold" 
        >
          Street
        </label>
        <input
          id="street"
          required
          onChange={onAddressChange}
          value={street}
          type="text"
          name="street"
          className="w-full p-3 rounded-md border border-zinc-300 dark:border-zinc-600 bg-zinc-100 dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 dark:placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-pink-600 dark:focus:ring-pink-500 focus:border-transparent transition-all duration-200 shadow-sm hover:shadow-md"
          placeholder="Enter street address"
        />
      </div>

      {/* City */}
      <div className="flex-1 min-w-0">
        <label
          htmlFor="city"
          className="text-sm mb-2 text-pink-600 font-bold" 
        >
          City
        </label>
        <input
          id="city"
          required
          onChange={onAddressChange}
          value={city}
          type="text"
          name="city"
          className="w-full p-3 rounded-md border border-zinc-300 dark:border-zinc-600 bg-zinc-100 dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 dark:placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-pink-600 dark:focus:ring-pink-500 focus:border-transparent transition-all duration-200 shadow-sm hover:shadow-md"
          placeholder="e.g., Mumbai, New York"
        />
      </div>

      {/* State */}
      <div className="flex-1 min-w-0">
        <label
          htmlFor="state"
          className="text-sm mb-2 text-pink-600 font-bold" 
        >
          State
        </label>
        <input
          id="state"
          required
          onChange={onAddressChange}
          value={state}
          type="text"
          name="state"
          className="w-full p-3 rounded-md border border-zinc-300 dark:border-zinc-600 bg-zinc-100 dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 dark:placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-pink-600 dark:focus:ring-pink-500 focus:border-transparent transition-all duration-200 shadow-sm hover:shadow-md"
          placeholder="e.g., MP, Texas"
        />
      </div>

      {/* Country */}
      <div className="flex-1 min-w-0">
        <label
          htmlFor="country"
          className="text-sm mb-2 text-pink-600 font-bold" 
        >
          Country
        </label>
        <input
          id="country"
          required
          onChange={onAddressChange}
          value={country}
          type="text"
          name="country"
          className="w-full p-3 rounded-md border border-zinc-300 dark:border-zinc-600 bg-zinc-100 dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 dark:placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-pink-600 dark:focus:ring-pink-500 focus:border-transparent transition-all duration-200 shadow-sm hover:shadow-md"
          placeholder="e.g., US, UK, India"
        />
      </div>

      {/* Postal Code */}
      <div className="flex-1 min-w-0">
        <label
          htmlFor="postalCode"
          className="text-sm mb-2 text-pink-600 font-bold" 
        >
          Postal Code
        </label>
        <input
          id="postalCode"
          required
          onChange={onAddressChange}
          value={postalCode}
          type="text"
          name="postalCode"
          className="w-full p-3 rounded-md border border-zinc-300 dark:border-zinc-600 bg-zinc-100 dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 dark:placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-pink-600 dark:focus:ring-pink-500 focus:border-transparent transition-all duration-200 shadow-sm hover:shadow-md"
          placeholder="e.g., 12345"
        />
      </div>
    </div>
  );
}