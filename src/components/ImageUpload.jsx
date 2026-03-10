import { useState } from 'react';
import { Upload, X, Image as ImageIcon } from 'lucide-react';

export default function ImageUpload({ onImageSelect, preview, onClear }) {
  const [isDragging, setIsDragging] = useState(false);

  function handleDragOver(e) {
    e.preventDefault();
    setIsDragging(true);
  }

  function handleDragLeave(e) {
    e.preventDefault();
    setIsDragging(false);
  }

  function handleDrop(e) {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      validateAndSelect(file);
    }
  }

  function handleFileInput(e) {
    const file = e.target.files[0];
    if (file) {
      validateAndSelect(file);
    }
  }

  function validateAndSelect(file) {
    if (file.size > 5 * 1024 * 1024) {
      alert('File size must be less than 5MB');
      return;
    }
    onImageSelect(file);
  }

  if (preview) {
    return (
      <div className="relative group animate-scale-in">
        <img
          src={preview}
          alt="Upload preview"
          className="w-full aspect-square object-cover rounded-2xl"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 rounded-2xl" />
        <button
          type="button"
          onClick={onClear}
          className="absolute top-3 right-3 p-2 bg-black/60 hover:bg-black/80 text-white rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 backdrop-blur-sm"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`
        relative border-2 border-dashed rounded-2xl aspect-square flex flex-col items-center justify-center gap-4 cursor-pointer
        transition-all duration-300
        ${isDragging
          ? 'border-pink-500 bg-pink-50 dark:bg-pink-900/10 scale-[1.02]'
          : 'border-gray-300 dark:border-gray-600 hover:border-pink-400 dark:hover:border-pink-500 bg-gray-50 dark:bg-gray-800/50'
        }
      `}
    >
      <input
        type="file"
        accept="image/*"
        onChange={handleFileInput}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        id="image-upload-input"
      />
      <div className={`p-4 rounded-full transition-colors duration-300 ${
        isDragging ? 'bg-pink-100 dark:bg-pink-900/30' : 'bg-gray-100 dark:bg-gray-700'
      }`}>
        {isDragging ? (
          <Upload className="w-8 h-8 text-pink-500" />
        ) : (
          <ImageIcon className="w-8 h-8 text-gray-400 dark:text-gray-500" />
        )}
      </div>
      <div className="text-center">
        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
          {isDragging ? 'Drop your image here' : 'Drag & drop an image'}
        </p>
        <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
          or click to browse • max 5MB
        </p>
      </div>
    </div>
  );
}
