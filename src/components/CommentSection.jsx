import { useState } from 'react';
import { Send } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function CommentSection({ comments = [], onAddComment, postId }) {
  const { user } = useAuth();
  const [newComment, setNewComment] = useState('');
  const [showAll, setShowAll] = useState(false);

  const displayed = showAll ? comments : comments.slice(0, 2);

  function handleSubmit(e) {
    e.preventDefault();
    if (!newComment.trim()) return;
    onAddComment(postId, newComment);
    setNewComment('');
  }

  function timeAgo(dateStr) {
    const seconds = Math.floor((Date.now() - new Date(dateStr)) / 1000);
    if (seconds < 60) return 'just now';
    const mins = Math.floor(seconds / 60);
    if (mins < 60) return `${mins}m`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h`;
    const days = Math.floor(hrs / 24);
    if (days < 7) return `${days}d`;
    return `${Math.floor(days / 7)}w`;
  }

  return (
    <div className="space-y-3">
      {comments.length > 2 && !showAll && (
        <button
          onClick={() => setShowAll(true)}
          className="text-sm text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
        >
          View all {comments.length} comments
        </button>
      )}

      <div className="space-y-2">
        {displayed.map((comment) => (
          <div key={comment.id} className="flex gap-2 animate-fade-in">
            <img
              src={comment.profiles?.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=default`}
              alt=""
              className="w-7 h-7 rounded-full flex-shrink-0 mt-0.5"
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm">
                <span className="font-semibold text-gray-900 dark:text-gray-100 mr-1.5">
                  {comment.profiles?.username || 'user'}
                </span>
                <span className="text-gray-700 dark:text-gray-300">{comment.content}</span>
              </p>
              <span className="text-xs text-gray-400 dark:text-gray-500">
                {timeAgo(comment.created_at)}
              </span>
            </div>
          </div>
        ))}
      </div>

      {user && (
        <form onSubmit={handleSubmit} className="flex items-center gap-2 pt-1">
          <input
            type="text"
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Add a comment..."
            className="flex-1 text-sm bg-transparent border-none outline-none text-gray-700 dark:text-gray-300 placeholder:text-gray-400"
            id={`comment-input-${postId}`}
          />
          <button
            type="submit"
            disabled={!newComment.trim()}
            className="p-1.5 text-pink-500 hover:text-pink-600 disabled:text-gray-300 dark:disabled:text-gray-600 transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      )}
    </div>
  );
}
