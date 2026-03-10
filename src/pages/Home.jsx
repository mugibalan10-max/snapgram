import { useEffect } from 'react';
import { Camera } from 'lucide-react';
import PostCard from '../components/PostCard';
import { FeedSkeleton } from '../components/LoadingSkeleton';
import { usePosts } from '../hooks/usePosts';

export default function Home() {
  const { posts, loading, error, fetchPosts, toggleLike, addComment, deletePost } = usePosts();

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  if (loading && posts.length === 0) {
    return <FeedSkeleton />;
  }

  if (error) {
    return (
      <div className="text-center py-16 animate-fade-in">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-50 dark:bg-red-900/20 flex items-center justify-center">
          <span className="text-2xl">⚠️</span>
        </div>
        <p className="text-red-500 font-medium">{error}</p>
        <button
          onClick={fetchPosts}
          className="btn-primary mt-4"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <div className="text-center py-20 animate-fade-in">
        <div className="w-20 h-20 mx-auto mb-6 rounded-full gradient-brand flex items-center justify-center shadow-lg shadow-pink-500/30">
          <Camera className="w-10 h-10 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
          Welcome to Snapgram
        </h2>
        <p className="text-gray-500 dark:text-gray-400 max-w-sm mx-auto">
          Your feed is empty. Start by creating your first post or follow other users to see their content here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Stories placeholder */}
      <div className="glass-card rounded-2xl p-4">
        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="flex flex-col items-center gap-1.5 flex-shrink-0">
              <div className="w-16 h-16 rounded-full gradient-brand p-[2px]">
                <div className="w-full h-full rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
                  <img
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=story${i}`}
                    alt={`Story ${i + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <span className="text-xs text-gray-600 dark:text-gray-400 font-medium truncate w-16 text-center">
                user_{i + 1}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Posts Feed */}
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          onLike={toggleLike}
          onComment={addComment}
          onDelete={deletePost}
        />
      ))}
    </div>
  );
}
