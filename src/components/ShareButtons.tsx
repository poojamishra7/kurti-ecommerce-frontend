import React from "react";
import { Share2, Facebook, Twitter, MessageCircle } from "lucide-react";

interface ShareButtonsProps {
  product: { id: number; name: string };
}

const ShareButtons: React.FC<ShareButtonsProps> = ({ product }) => {
  const url = encodeURIComponent(`${window.location.origin}/product/${product.id}`);
  const text = encodeURIComponent(`Check out this product: ${product.name}`);

  return (
    <div className="flex gap-3 items-center">
      <a href={`https://www.facebook.com/sharer/sharer.php?u=${url}`} target="_blank" rel="noopener noreferrer">
        <Facebook className="w-5 h-5 text-blue-600 hover:scale-110" />
      </a>
      <a href={`https://twitter.com/intent/tweet?url=${url}&text=${text}`} target="_blank" rel="noopener noreferrer">
        <Twitter className="w-5 h-5 text-sky-500 hover:scale-110" />
      </a>
      <a href={`https://wa.me/?text=${text}%20${url}`} target="_blank" rel="noopener noreferrer">
        <MessageCircle className="w-5 h-5 text-green-500 hover:scale-110" />
      </a>
    </div>
  );
};

export default ShareButtons;
