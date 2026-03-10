import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Grid3X3, Settings, Camera } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';
import { supabase } from '../services/supabase';
import { useAuth } from '../context/AuthContext';
import PostGrid from '../components/PostGrid';
import { ProfileSkeleton } from '../components/LoadingSkeleton';
import { usePosts } from '../hooks/usePosts';

export default function Profile() {
  const { userId } = useParams();
  const { user, profile: myProfile, updateProfile } = useAuth();
  const { posts, loading: postsLoading, fetchUserPosts } = usePosts();
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [editBio, setEditBio] = useState('');

  const isOwnProfile = user?.id === userId;

  useEffect(() => {
    async function loadProfile() {
      setLoading(true);
      if (isOwnProfile && myProfile) {
        setProfileData(myProfile);
        setLoading(false);
      } else {
        const { data } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', userId)
          .single();
        setProfileData(data);
        setLoading(false);
      }
      fetchUserPosts(userId);
    }

    loadProfile();
  }, [userId, isOwnProfile, myProfile, fetchUserPosts]);

  async function handleSaveBio() {
    try {
      await updateProfile({ bio: editBio });
      setEditing(false);
      toast.success('Profile updated!');
    } catch (err) {
      toast.error('Failed to update bio');
      console.error(err);
    }
  }

  if (loading) {
    return <ProfileSkeleton />;
  }

  if (!profileData) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center py-20"
      >
        <p className="text-gray-500 dark:text-gray-400 text-lg">User not found</p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Profile Header */}
      <div className="glass-card rounded-2xl p-6 mb-6">
        <div className="flex flex-col sm:flex-row items-center gap-6">
          {/* Avatar */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="relative group"
          >
            <div className="w-28 h-28 rounded-full gradient-brand p-[3px] shadow-lg shadow-pink-500/20">
              <img
                src={profileData.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=default`}
                alt={profileData.username}
                className="w-full h-full rounded-full object-cover bg-white dark:bg-gray-900"
              />
            </div>
          </motion.div>

          {/* Info */}
          <div className="flex-1 text-center sm:text-left">
            <div className="flex items-center gap-3 justify-center sm:justify-start mb-3">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                {profileData.username}
              </h1>
              {isOwnProfile && (
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => {
                    setEditing(!editing);
                    setEditBio(profileData.bio || '');
                  }}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-colors"
                >
                  <Settings className="w-4 h-4 text-gray-500" />
                </motion.button>
              )}
            </div>

            {/* Stats */}
            <div className="flex gap-8 justify-center sm:justify-start mb-3">
              <div className="text-center">
                <p className="text-lg font-bold text-gray-900 dark:text-gray-100">{posts.length}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Posts</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-gray-900 dark:text-gray-100">
                  {posts.reduce((acc, p) => acc + (p.likesCount || 0), 0)}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Likes</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-gray-900 dark:text-gray-100">
                  {posts.reduce((acc, p) => acc + (p.commentsCount || 0), 0)}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Comments</p>
              </div>
            </div>

            {/* Bio */}
            <AnimatePresence mode="wait">
              {editing ? (
                <motion.div
                  key="editing"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-2 overflow-hidden"
                >
                  <textarea
                    value={editBio}
                    onChange={(e) => setEditBio(e.target.value)}
                    className="input-field text-sm resize-none"
                    rows={3}
                    placeholder="Write your bio..."
                    maxLength={150}
                    id="edit-bio"
                  />
                  <div className="flex gap-2">
                    <button onClick={handleSaveBio} className="btn-primary text-sm py-1.5 px-4">
                      Save
                    </button>
                    <button onClick={() => setEditing(false)} className="btn-secondary text-sm py-1.5 px-4">
                      Cancel
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.p
                  key="bio"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-sm text-gray-600 dark:text-gray-400"
                >
                  {profileData.bio || (isOwnProfile ? 'Tap the gear icon to add a bio' : 'No bio yet')}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Tab Bar */}
      <div className="flex items-center justify-center border-t border-gray-200 dark:border-gray-700 mb-4">
        <button className="flex items-center gap-2 px-6 py-3 text-sm font-semibold text-pink-500 border-t-2 border-pink-500 -mt-px">
          <Grid3X3 className="w-4 h-4" />
          Posts
        </button>
      </div>

      {/* Posts Grid */}
      <AnimatePresence mode="wait">
        {postsLoading ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-3 gap-1 sm:gap-3"
          >
            {[...Array(6)].map((_, i) => (
              <div key={i} className="skeleton aspect-square rounded-lg" />
            ))}
          </motion.div>
        ) : posts.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-center py-16"
          >
            <div className="w-16 h-16 mx-auto mb-4 rounded-full border-2 border-gray-300 dark:border-gray-600 flex items-center justify-center">
              <Camera className="w-8 h-8 text-gray-300 dark:text-gray-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-1">
              {isOwnProfile ? 'Share Photos' : 'No Posts Yet'}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {isOwnProfile
                ? 'When you share photos, they will appear on your profile.'
                : 'This user hasn\'t posted anything yet.'}
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="grid"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <PostGrid posts={posts} />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
