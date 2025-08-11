"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";

export default function ErrorPage(): React.ReactElement {
    const router = useRouter();

    return (
        <main className="flex min-h-screen flex-col items-center justify-center bg-gray-100 dark:bg-zinc-900 px-6">
            <div className="bg-white dark:bg-zinc-950 shadow-lg rounded-2xl p-10 flex flex-col items-center justify-center text-center max-w-lg">
                {/* Animated 404 */}
                <h1 className="text-9xl font-bold text-gray-800 dark:text-gray-100">
                    <span className="text-pink-600 animate-bounce">4</span>
                    <span>😵</span>
                    <span className="text-pink-600 animate-bounce">4</span>
                </h1>

                {/* Error Message */}
                <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
                    Oops! The page you are looking for doesn't exist.
                </p>

                {/* Navigation Buttons */}
                <div className="mt-6 flex gap-4">
                    <button
                        onClick={() => router.back()}
                        className="bg-pink-600 hover:bg-pink-700 text-white px-5 py-2.5 rounded-lg transition-all duration-300 shadow-md"
                    >
                        🔙 Go Back
                    </button>
                    <Link 
                        href="/" 
                        className="bg-gray-800 dark:bg-gray-700 hover:bg-gray-900 dark:hover:bg-gray-600 text-white px-5 py-2.5 rounded-lg transition-all duration-300 shadow-md"
                    >
                        🏠 Go Home
                    </Link>
                </div>
            </div>
        </main>
    );
}
