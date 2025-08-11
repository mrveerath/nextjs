export default function PersonField({
    firstName,
    lastName,
    imageUrl,
    email,
}: {
    firstName: string; lastName: string; imageUrl?: string; email: string;
}): React.ReactElement {
    const fullName = `${firstName} ${lastName}`
    return (
        <div className="bg-zinc-50 dark:bg-zinc-800 rounded-lg shadow-md p-4 w-[300px] mx-auto transition-all duration-300">
            <div className="flex items-center gap-4">
                {/* Photo */}
                {imageUrl ? (
                    <img
                        src={imageUrl}
                        alt={fullName}
                        className="w-14 h-14 rounded-full object-cover border-2 border-pink-600 dark:border-pink-500"
                    />
                ) : (
                    <div className="w-14 h-14 rounded-full bg-zinc-200 dark:bg-zinc-700 flex items-center justify-center text-zinc-500 dark:text-zinc-400">
                        No Photo
                    </div>
                )}

                <div>
                    {/* Full Name */}
                    <h2 className="text-xl font-semibold text-zinc-800 dark:text-zinc-100 ">
                        {fullName}
                    </h2>

                    {/* Email */}
                    <p className="text-sm text-zinc-600 dark:text-zinc-300 break-all">
                        {email}
                    </p>
                </div>
            </div>
        </div>
    );
}