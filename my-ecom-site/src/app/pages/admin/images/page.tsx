'use client'
import AdminSidebar from "@/app/Component/Admin/Sidebar/AdminSidebar";
import Imagepkr from "@/app/Component/ImagePicker/Imagepkr";
import Navbar from "@/app/Component/Navbar/Navbar";
import { Button } from "@heroui/react";
import { useState, useEffect } from "react";
import { FaPlus, FaTrash, FaCopy } from "react-icons/fa";

export default function Page(): React.ReactElement {
  const [showAddImage, setShowAddImage] = useState(false);
  const [images, setImages] = useState<File[]>([]);
  const [errMessage, setErrMessage] = useState<string>("");
  const [galleryImages, setGalleryImages] = useState<{ url: string; fileId: string }[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    fetchImages();
  }, []);

  const fetchImages = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/admin/images');
      const data = await response.json();
      if (response.ok) {
        setGalleryImages(data.images);
      } else {
        setErrMessage(data.error || 'Failed to fetch images');
      }
    } catch (error) {
      setErrMessage('Error fetching images');
      console.error('Fetch error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  async function uploadImages() {
    if (images.length === 0) {
      setErrMessage('Please select at least one image');
      return;
    }
    setIsLoading(true);
    setErrMessage('');
    const formData = new FormData();
    images.forEach((image) => {
      formData.append('images', image);
    });

    try {
      const response = await fetch('/api/admin/images', {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();
      
      if (response.ok) {
        await fetchImages();
        setShowAddImage(false);
        setImages([]);
      } else {
        setErrMessage(data.error || 'Upload failed');
      }
      console.log(data);
    } catch (error) {
      setErrMessage('Error uploading images');
      console.error('Upload error:', error);
    } finally {
      setIsLoading(false);
    }
  }

  const handleDelete = async (fileId: string) => {
    if (!confirm('Are you sure you want to delete this image?')) return;
    setIsLoading(true);
    setErrMessage('');
    try {
      const response = await fetch('/api/admin/images', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fileId }),
      });
      const data = await response.json();

      if (response.ok) {
        setGalleryImages(galleryImages.filter((img) => img.fileId !== fileId));
      } else {
        setErrMessage(data.error || 'Failed to delete image');
      }
    } catch (error) {
      setErrMessage('Error deleting image');
      console.error('Delete error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyUrl = (url: string) => {
    navigator.clipboard.writeText(url)
      .then(() => {
        alert('URL copied to clipboard!');
      })
      .catch((err) => {
        setErrMessage('Failed to copy URL');
        console.error('Copy error:', err);
      });
  };

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-zinc-900">
      {showAddImage && (
        <div className="absolute top-0 flex items-center justify-center bg-zinc-900 bg-opacity-30 left-0 h-screen w-screen z-50">
          <div className="bg-white dark:bg-zinc-800 relative rounded-xl p-6 min-w-max">
            <button
              className="absolute -top-4 -right-4 bg-white h-10 w-10 shadow-lg rounded-full text-pink-600 font-bold"
              onClick={() => {
                setShowAddImage(false);
                setImages([]);
                setErrMessage('');
              }}
              title="Close"
            >
              X
            </button>
            <Imagepkr images={images} setImages={setImages} />
            {errMessage && (
              <p className="text-red-500 text-sm mt-2">{errMessage}</p>
            )}
            <Button
              className="mt-8"
              color="danger"
              onClick={uploadImages}
              fullWidth
              disabled={isLoading}
            >
              {isLoading ? 'Uploading...' : 'Upload'}
            </Button>
          </div>
        </div>
      )}

      <div className="sticky top-0 h-screen flex-shrink-0">
        <AdminSidebar />
      </div>

      <main className="flex-1 flex flex-col">
        <div className="sticky top-0 z-10">
          <Navbar />
        </div>
        <div className="p-6 w-full">
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
            Images
          </h1>
          <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <p className="text-gray-600 dark:text-gray-300">
                Your Uploaded Images Will Be Displayed Here
              </p>
              <Button
                onClick={() => setShowAddImage(true)}
                color="danger"
                className="font-bold"
                disabled={isLoading}
              >
                <FaPlus /> Add Images
              </Button>
            </div>

            {/* Image Table */}
            {isLoading ? (
              <p className="text-center text-gray-600 dark:text-gray-300">Loading...</p>
            ) : galleryImages.length === 0 ? (
              <p className="text-center text-gray-600 dark:text-gray-300">No images uploaded yet</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
                  <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-zinc-700 dark:text-gray-400">
                    <tr>
                      <th scope="col" className="px-6 py-3">Preview</th>
                      <th scope="col" className="px-6 py-3">URL</th>
                      <th scope="col" className="px-6 py-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {galleryImages.map((image) => (
                      <tr
                        key={image.fileId}
                        className="bg-white border-b dark:bg-zinc-800 dark:border-zinc-700 hover:bg-gray-50 dark:hover:bg-zinc-600"
                      >
                        <td className="px-6 py-4">
                          <img
                            src={image.url}
                            alt="Preview"
                            className="w-16 h-16 object-cover rounded"
                          />
                        </td>
                        <td className="px-6 py-4">
                          <a
                            href={image.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 dark:text-blue-400 hover:underline break-all"
                          >
                            {image.url}
                          </a>
                        </td>
                        <td className="px-6 py-4 flex gap-2">
                          <Button
                            color="primary"
                            size="sm"
                            onClick={() => handleCopyUrl(image.url)}
                            disabled={isLoading}
                          >
                            <FaCopy /> Copy
                          </Button>
                          <Button
                            color="danger"
                            size="sm"
                            onClick={() => handleDelete(image.fileId)}
                            disabled={isLoading}
                          >
                            <FaTrash /> Delete
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {errMessage && !showAddImage && (
              <p className="text-red-500 text-sm mt-4">{errMessage}</p>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}