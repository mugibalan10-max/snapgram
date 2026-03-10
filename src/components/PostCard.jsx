import { useState } from 'react';
import { Heart, MessageCircle, Share2, Bookmark, MoreHorizontal, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import CommentSection from './CommentSection';

export default function PostCard({ post, onLike, onComment, onDelete }) {
  const { user } = useAuth();
  const [showComments, setShowComments] = useState(false);
  const [isHeartAnimating, setIsHeartAnimating] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  function handleLike() {
    setIsHeartAnimating(true);
    onLike(post.id);
    setTimeout(() => setIsHeartAnimating(false), 400);
  }

  function handleDoubleClick() {
    if (!post.isLiked) {
      handleLike();
    }
  }

  function timeAgo(dateStr) {
    const seconds = Math.floor((Date.now() - new Date(dateStr)) / 1000);
    if (seconds < 60) return 'just now';
    const mins = Math.floor(seconds / 60);
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    const days = Math.floor(hrs / 24);
    if (days < 7) return `${days}d ago`;
    return new Date(dateStr).toLocaleDateString();
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4 }}
      className="glass-card rounded-2xl overflow-hidden"
      id={`post-${post.id}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4">
        <Link to={`/profile/${post.profiles?.id}`} className="flex items-center gap-3 group">
          <div className="relative">
            <div className="w-10 h-10 rounded-full gradient-brand p-[2px]">
              <img
                src={post.profiles?.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=default`}
                alt={post.profiles?.username}
                className="w-full h-full rounded-full object-cover bg-white dark:bg-gray-900"
              />
            </div>
          </div>
          <div>
            <p className="font-semibold text-sm text-gray-900 dark:text-gray-100 group-hover:text-pink-500 transition-colors">
              {post.profiles?.username || 'Unknown'}
            </p>
            <p className="text-xs text-gray-400">{timeAgo(post.created_at)}</p>
          </div>
        </Link>

        {user?.id === post.user_id && (
          <div className="relative">
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
            >
              <MoreHorizontal className="w-5 h-5 text-gray-500" />
            </button>
            <AnimatePresence>
              {showMenu && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8, y: -10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8, y: -10 }}
                  className="absolute right-0 top-full mt-1 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 py-1 z-20"
                >
                  <button
                    onClick={() => { onDelete(post.id); setShowMenu(false); }}
                    className="flex items-center gap-2 px-4 py-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 w-full text-sm transition-colors"
                  >
                    <Trash2 className="w-4 h-4" /> Delete
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Image */}
      <div className="relative overflow-hidden" onDoubleClick={handleDoubleClick}>
        <img
          src={post.image_url}
          alt={post.caption}
          className="w-full aspect-square object-cover transition-transform duration-700 hover:scale-105"
          loading="lazy"
        />
        <AnimatePresence>
          {isHeartAnimating && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1.2, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
            >
              <Heart className="w-24 h-24 text-white fill-white drop-shadow-2xl" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Actions */}
      <div className="p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <motion.button
              whileTap={{ scale: 0.8 }}
              onClick={handleLike}
              className="group/heart"
              id={`like-btn-${post.id}`}
            >
              <Heart
                className={`w-6 h-6 transition-colors duration-300 ${
                  post.isLiked
                    ? 'text-red-500 fill-red-500'
                    : 'text-gray-700 dark:text-gray-300 group-hover/heart:text-red-400'
                }`}
              />
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.8 }}
              onClick={() => setShowComments(!showComments)}
              className="group/comment"
            >
              <MessageCircle className="w-6 h-6 text-gray-700 dark:text-gray-300 group-hover/comment:text-pink-500 transition-colors" />
            </motion.button>
            <motion.button whileTap={{ scale: 0.8 }}>
              <Share2 className="w-6 h-6 text-gray-700 dark:text-gray-300 hover:text-pink-500 transition-colors" />
            </motion.button>
          </div>
          <motion.button whileTap={{ scale: 0.8 }}>
            <Bookmark className="w-6 h-6 text-gray-700 dark:text-gray-300 hover:text-pink-500 transition-colors" />
          </motion.button>
        </div>

        {/* Likes Count */}
        <p className="font-semibold text-sm text-gray-900 dark:text-gray-100">
          {post.likesCount.toLocaleString()} {post.likesCount === 1 ? 'like' : 'likes'}
        </p>

        {/* Caption */}
        {post.caption && (
          <p className="text-sm text-gray-700 dark:text-gray-300">
            <Link to={`/profile/${post.profiles?.id}`} className="font-semibold text-gray-900 dark:text-gray-100 mr-1.5 hover:text-pink-500 transition-colors">
              {post.profiles?.username}
            </Link>
            {post.caption}
          </p>
        )}

        {/* Comments */}
        <AnimatePresence>
          {(showComments || post.commentsCount > 0) && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <CommentSection
                comments={post.comments || []}
                onAddComment={onComment}
                postId={post.id}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
}
