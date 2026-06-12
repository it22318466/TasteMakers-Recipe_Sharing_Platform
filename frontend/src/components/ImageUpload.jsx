// frontend/src/components/ImageUpload.jsx
import { useState } from "react";

const ImageUpload = ({ onImageUpload, initialImage = "" }) => {
  const [preview, setPreview] = useState(initialImage);
  const [uploading, setUploading] = useState(false);

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result);
    };
    reader.readAsDataURL(file);

    // Upload to server
    try {
      setUploading(true);
      const response = await onImageUpload(file);
      // The parent component should handle the response and update the form data
    } catch (error) {
      console.error("Error uploading image:", error);
      // Handle error (show toast/notification)
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Recipe Image
      </label>
      <div className="mt-1 flex items-center">
        <span className="inline-block h-24 w-24 rounded-full overflow-hidden bg-gray-100">
          {preview ? (
            <img
              src={preview}
              alt="Preview"
              className="h-full w-full object-cover"
            />
          ) : (
            <svg
              className="h-full w-full text-gray-300"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M24 20.993V24H0v-2.996A14.977 14.977 0 0112.004 15c4.904 0 9.26 2.354 11.996 5.993zM16.002 8.999a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          )}
        </span>
        <label className="ml-5 bg-white py-2 px-3 border border-gray-300 rounded-md shadow-sm text-sm leading-4 font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 cursor-pointer">
          {uploading ? "Uploading..." : "Change"}
          <input
            type="file"
            className="sr-only"
            onChange={handleFileChange}
            accept="image/*"
            disabled={uploading}
          />
        </label>
      </div>
    </div>
  );
};

export default ImageUpload;
