import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Send } from 'lucide-react';
import toast from 'react-hot-toast';
import ImageUpload from '../components/ImageUpload';
import { usePosts } from '../hooks/usePosts';

export default function CreatePost() {
  const navigate = useNavigate();
  const { createPost } = usePosts();
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState('');
  const [caption, setCaption] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  function handleImageSelect(file) {
    setImageFile(file);
    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target.result);
    reader.readAsDataURL(file);
  }

  function handleClearImage() {
    setImageFile(null);
    setPreview('');
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!imageFile) {
      setError('Please select an image');
      return;
    }

    setError('');
    setLoading(true);

    try {
      await createPost(imageFile, caption);
      toast.success('Post shared successfully!');
      navigate('/');
    } catch (err) {
      const msg = err.message || 'Failed to create post';
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="animate-slide-up">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => navigate(-1)}
          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-700 dark:text-gray-300" />
        </button>
        <h1 className="text-lg font-bold text-gray-900 dark:text-gray-100">
          New Post
        </h1>
        <div className="w-9" /> {/* Spacer */}
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Image Upload */}
        <ImageUpload
          onImageSelect={handleImageSelect}
          preview={preview}
          onClear={handleClearImage}
        />

        {/* Caption */}
        <div className="space-y-2">
          <label htmlFor="caption" className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Caption
          </label>
          <textarea
            id="caption"
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="Write a caption..."
            rows={4}
            maxLength={2200}
            className="input-field resize-none"
          />
          <p className="text-xs text-gray-400 text-right">
            {caption.length}/2200
          </p>
        </div>

        {/* Error */}
        {error && (
          <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl text-red-600 dark:text-red-400 text-sm animate-slide-down">
            {error}
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={loading || !imageFile}
          className="btn-primary w-full flex items-center justify-center gap-2 py-3"
          id="create-post-submit"
        >
          {loading ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>Sharing...</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>Share Post</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
