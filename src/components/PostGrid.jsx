import { Heart, MessageCircle } from 'lucide-react';

export default function PostGrid({ posts }) {
  if (!posts.length) {
    return (
      <div className="text-center py-16">
        <p className="text-gray-400 dark:text-gray-500 text-lg">No posts yet</p>
        <p className="text-gray-300 dark:text-gray-600 text-sm mt-1">
          Share your first photo!
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-3 gap-1 sm:gap-3">
      {posts.map((post) => (
        <div
          key={post.id}
          className="relative group aspect-square overflow-hidden rounded-lg sm:rounded-xl cursor-pointer"
        >
          <img
            src={post.image_url}
            alt={post.caption || 'Post'}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
            <div className="flex items-center gap-6 text-white font-bold text-sm">
              <div className="flex items-center gap-1.5">
                <Heart className="w-5 h-5 fill-white" />
                <span>{post.likesCount || 0}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MessageCircle className="w-5 h-5 fill-white" />
                <span>{post.commentsCount || 0}</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
