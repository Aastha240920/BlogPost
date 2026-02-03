import React from "react";
import appwriteService from "../appwrite/config";
import { Link } from "react-router-dom";

function PostCard({ $id, title, featuredImage }) {
  const getImageUrl = (image) => {
    if (!image) return "https://via.placeholder.com/300x200?text=No+Image";
    
    // Check if it's already a URL
    if (image.startsWith("http")) return image;
    
    // Otherwise treat as Appwrite file ID
    try {
      return appwriteService.getFilePreview(image);
    } catch {
      return "https://via.placeholder.com/300x200?text=No+Image";
    }
  };

  return (
    <Link to={`/post/${$id}`}>
      <div className="w-full bg-white rounded-xl p-4 hover:shadow-lg transition-shadow border border-gray-200 h-full overflow-hidden">
        <div className="w-full justify-center mb-4">
          <img
            src={getImageUrl(featuredImage)}
            alt={title}
            className="rounded-xl w-full h-48 object-cover"
          />
        </div>
        <h2 className="text-xl font-bold text-gray-900 line-clamp-2">{title}</h2>
      </div>
    </Link>
  );
}

export default PostCard;
