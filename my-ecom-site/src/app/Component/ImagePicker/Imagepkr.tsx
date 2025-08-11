import React, { useRef, useEffect } from "react";
import { FaCloudUploadAlt } from "react-icons/fa";

export default function Imagepkr({
    images,
    setImages
}: {
    images: File[];
    setImages: (images: File[]) => void;
}): React.ReactElement {
    const pickerRef = useRef<HTMLInputElement>(null);
    const imageURLs = useRef<Map<File, string>>(new Map()); // Store URLs for cleanup

    // Cleanup object URLs on unmount or image removal
    useEffect(() => {
        return () => {
            imageURLs.current.forEach((url) => URL.revokeObjectURL(url));
            imageURLs.current.clear();
        };
    }, []);

    // Handle image selection via input change
    function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
        if (e.target.files) {
            const pickedImages = Array.from(e.target.files);
            const newImages = pickedImages.filter(
                (image) => !images.some((img) => 
                    img.name === image.name && 
                    img.size === image.size && 
                    img.lastModified === image.lastModified
                )
            );
            if (newImages.length < pickedImages.length) {
                alert("Some images already exist and were not added.");
            }
            newImages.forEach((img) => {
                imageURLs.current.set(img, URL.createObjectURL(img));
            });
            setImages([...images, ...newImages]);
        }
    }

    // Handle image removal
    function handleErase(image: File) {
        const url = imageURLs.current.get(image);
        if (url) {
            URL.revokeObjectURL(url);
            imageURLs.current.delete(image);
        }
        const newImages = images.filter((img) => img !== image); // Use reference equality
        setImages(newImages);
    }

    // Handle drag-and-drop functionality
    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        const files = Array.from(e.dataTransfer.files);
        const newImages = files.filter(
            (image) => !images.some((img) => 
                img.name === image.name && 
                img.size === image.size && 
                img.lastModified === image.lastModified
            )
        );
        if (newImages.length < files.length) {
            alert("Some images already exist and were not added.");
        }
        newImages.forEach((img) => {
            imageURLs.current.set(img, URL.createObjectURL(img));
        });
        setImages([...images, ...newImages]);
    };

    return (
        <div className="w-[400px] overflow-scroll h-[400px] py-8 flex items-start gap-6 justify-center flex-wrap">
            {/* Upload button with drag-and-drop support */}
            <button
                aria-label="Upload or drop images here"
                className="cursor-pointer bg-white dark:bg-zinc-800 flex items-center justify-center rounded-md h-40 w-28 "
                onClick={() => pickerRef.current?.click()}
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleDrop}
            >
                <span className="text-4xl text-pink-600 flex flex-col items-center justify-center">
                    <FaCloudUploadAlt />
                    <span className="flex flex-col mt-4 text-sm">
                        <span>Upload</span>
                        <span>or</span>
                        <span>Drop</span>
                    </span>
                </span>
                <input
                    className="hidden"
                    multiple={true}
                    ref={pickerRef}
                    type="file"
                    name="imgpkr"
                    onChange={handleImageChange}
                    accept="image/*"
                    id="imgpkr"
                />
            </button>

            {/* Display selected images */}
            {images.map((image) => (
                <span className="relative" key={image.name + image.lastModified}>
                    <button
                        onClick={() => handleErase(image)}
                        className="absolute h-6 w-6 bg-red-500 rounded-full -top-2 -right-2 text-white flex items-center justify-center hover:bg-red-600 transition-colors"
                        aria-label={`Remove ${image.name}`}
                    >
                        ×
                    </button>
                    <img
                        className="h-40 w-28 rounded-md object-cover shadow-md"
                        src={imageURLs.current.get(image) || ""}
                        alt={image.name}
                    />
                </span>
            ))}
        </div>
    );
}