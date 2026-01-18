import { Heart, MessageCircle, Send } from "lucide-react";
import { useState } from "react";

type Post = {
  username: string;
  avatar: string;
  image: string;
  likes: number;
  caption: string;
};

export function PostCard({ post }: { post: Post }) {
  const [liked, setLiked] = useState(false);

  return (
    <article className="border rounded-md bg-white">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3">
        <img
          src={post.avatar}
          className="w-8 h-8 rounded-full"
          alt={post.username}
        />
        <span className="font-semibold text-sm">{post.username}</span>
      </div>

      {/* Media */}
      <img
        src={post.image}
        className="w-full object-cover"
        alt="post"
      />

      {/* Actions */}
      <div className="px-4 py-2 flex items-center gap-4">
        <button className="hover:opacity-60 transition" onClick={() => setLiked(prev => !prev)}>
          <Heart
            className={`w-6 h-6 ${liked ? "fill-red-500 text-red-500" : ""
              }`}
          />
        </button>

        <button className="hover:opacity-60 transition">
          <MessageCircle className="w-6 h-6" />
        </button>

        <button className="hover:opacity-60 transition">
          <Send className="w-6 h-6" />
        </button>
      </div>

      {/* Meta */}
      <div className="px-4 pb-4 text-sm space-y-1">
        <p className="font-semibold">{post.likes} likes</p>
        <p>
          <span className="font-semibold">{post.username}</span>{" "}
          {post.caption}
        </p>
      </div>
    </article>
  );
}
