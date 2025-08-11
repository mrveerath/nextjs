import React from "react";

export default function ProductField({
    name,
    image,
    description,
}: { name: string; image: string; description: string }): React.ReactElement {
    return (
        <div className="flex  w-[500px] flex-col sm:flex-row bg-zinc-50 dark:bg-zinc-800 rounded-lg shadow-md overflow-hidden max-w-lg mx-auto hover:shadow-lg transition-shadow duration-300">
            {/* Image Section */}
            <div className=" h-12 w-12 sm:h-auto flex-shrink-0">
                <img
                    src={image}
                    alt={name}
                    className="w-full h-full object-cover"
                    onError={(e) => (e.currentTarget.src = "https://via.placeholder.com/150")} // Fallback image
                />
            </div>

            {/* Text Section */}
            <div className="p-4 flex-1">
                <h2 className="text-md font-semibold text-zinc-800 dark:text-zinc-100 mb-2">
                    {name}
                </h2>
                <p className="text-zinc-600 dark:text-zinc-400 text-sm line-clamp-3">
                    {description}
                </p>
            </div>
        </div>
    );
}