import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { postFormData, isAuthenticated } from "../utils/api";

export default function ImageUpload({
  images,
  previews,
  setImages,
  setPreviews,
  setIngredients,
}) {
  const [isDetecting, setIsDetecting] = useState(false);
  const navigate = useNavigate();

  const handleImageUpload = async (e) => {
    const files = Array.from(e.target.files);

    if (files.length > 10) {
      alert("Maximum 10 images allowed");
      return;
    }

    // Check if user is authenticated before making request
    if (!isAuthenticated()) {
      navigate("/login", { 
        state: { message: "Please login to detect ingredients." } 
      });
      return;
    }

    setImages(files);
    setPreviews(files.map((file) => URL.createObjectURL(file)));
    setIsDetecting(true);

    const formData = new FormData();
    files.forEach((file) => formData.append("images", file));

    try {
      const data = await postFormData("/detect-ingredients", formData, navigate);
      setIngredients(data.ingredients || []);
    } catch (err) {
      console.error("Detection failed", err);
      if (err.message !== "Authentication required") {
        alert("Failed to detect ingredients. Please try again.");
      }
    } finally {
      setIsDetecting(false);
    }
  };

  const removeImage = (index) => {
    setImages(images.filter((_, i) => i !== index));
    setPreviews(previews.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-4">
      <div className="text-center">
        <label className="block font-bold mb-3 text-green-900 text-sm uppercase tracking-wide flex items-center justify-center gap-2">
          <span className="text-xl">📸</span>
          <span>Upload Ingredient Images</span>
        </label>
        <p className="text-sm text-gray-600 mb-4">Maximum 10 images • AI will detect ingredients</p>
      </div>

      <label className="relative block">
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={handleImageUpload}
          disabled={isDetecting}
          className="hidden"
          id="image-upload"
        />
        <div className="border-3 border-dashed border-green-300 hover:border-green-500 bg-green-50/50 hover:bg-green-50 rounded-2xl p-8 text-center cursor-pointer transition-all duration-200 group">
          <div className="flex flex-col items-center gap-3">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-200">
              {isDetecting ? "⏳" : "📤"}
            </div>
            <div>
              <p className="font-bold text-green-900 text-lg">
                {isDetecting ? "Detecting ingredients..." : "Click to upload photos"}
              </p>
              <p className="text-sm text-gray-600 mt-1">
                or drag and drop images here
              </p>
            </div>
          </div>
        </div>
      </label>

      {previews.length > 0 && (
        <div>
          <p className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
            <span>{previews.length} image{previews.length > 1 ? 's' : ''} uploaded</span>
            {isDetecting && <span className="animate-pulse">🔍 Analyzing...</span>}
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {previews.map((src, idx) => (
              <div key={idx} className="relative group rounded-xl overflow-hidden border-2 border-gray-200 hover:border-green-400 transition-all duration-200 shadow-sm hover:shadow-lg">
                <img src={src} className="w-full h-28 object-cover" alt={`Ingredient ${idx + 1}`} />
                <button
                  onClick={() => removeImage(idx)}
                  className="absolute top-1 right-1 bg-red-500 hover:bg-red-600 text-white w-7 h-7 rounded-full text-xs font-bold shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-200 transform group-hover:scale-110"
                  title="Remove image"
                >
                  ✕
                </button>
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-200"></div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}