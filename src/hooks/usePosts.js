import { useState, useCallback, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import { supabase } from '../services/supabase';
import { useAuth } from '../context/AuthContext';

export function usePosts() {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchPosts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data, error: fetchError } = await supabase
        .from('posts')
        .select(`
          *,
          profiles:user_id (id, username, avatar_url),
          likes (id, user_id),
          comments (id, user_id, content, created_at, profiles:user_id (username, avatar_url))
        `)
        .order('created_at', { ascending: false });

      if (fetchError) throw fetchError;

      const enriched = (data || []).map((post) => ({
        ...post,
        likesCount: post.likes?.length || 0,
        commentsCount: post.comments?.length || 0,
        isLiked: post.likes?.some((like) => like.user_id === user?.id) || false,
      }));

      setPosts(enriched);
    } catch (err) {
      setError(err.message);
      toast.error('Failed to load feed');
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  // Real-time subscription
  useEffect(() => {
    const channel = supabase
      .channel('public:posts')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'posts' },
        () => fetchPosts()
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'likes' },
        () => fetchPosts()
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'comments' },
        () => fetchPosts()
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [fetchPosts]);

  const fetchUserPosts = useCallback(async (userId) => {
    setLoading(true);
    setError(null);
    try {
      const { data, error: fetchError } = await supabase
        .from('posts')
        .select(`
          *,
          profiles:user_id (id, username, avatar_url),
          likes (id, user_id),
          comments (id)
        `)
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (fetchError) throw fetchError;

      const enriched = (data || []).map((post) => ({
        ...post,
        likesCount: post.likes?.length || 0,
        commentsCount: post.comments?.length || 0,
        isLiked: post.likes?.some((like) => like.user_id === user?.id) || false,
      }));

      setPosts(enriched);
    } catch (err) {
      setError(err.message);
      toast.error('Failed to load profile posts');
    } finally {
      setLoading(false);
    }
  }, [user?.id]);

  const toggleLike = useCallback(async (postId) => {
    if (!user) {
      toast.error('Please login to like posts');
      return;
    }

    // Optimistic Update
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? {
              ...post,
              isLiked: !post.isLiked,
              likesCount: post.isLiked ? post.likesCount - 1 : post.likesCount + 1,
            }
          : post
      )
    );

    try {
      const { data: existing } = await supabase
        .from('likes')
        .select('id')
        .eq('user_id', user.id)
        .eq('post_id', postId)
        .maybeSingle();

      if (existing) {
        await supabase.from('likes').delete().eq('id', existing.id);
      } else {
        await supabase.from('likes').insert({ user_id: user.id, post_id: postId });
      }
    } catch (err) {
      toast.error('Failed to update like');
      fetchPosts(); // Rollback if error
    }
  }, [user, fetchPosts]);

  const addComment = useCallback(async (postId, content) => {
    if (!user) {
      toast.error('Please login to comment');
      return;
    }
    
    if (!content.trim()) return;

    try {
      const { error: insertError } = await supabase.from('comments').insert({
        user_id: user.id,
        post_id: postId,
        content: content.trim(),
      });

      if (insertError) throw insertError;
      toast.success('Comment added!');
      await fetchPosts();
    } catch (err) {
      toast.error('Failed to add comment');
    }
  }, [user, fetchPosts]);

  const createPost = useCallback(async (imageFile, caption) => {
    if (!user || !imageFile) throw new Error('Missing user or image');

    const fileExt = imageFile.name.split('.').pop();
    const fileName = `${user.id}/${Date.now()}.${fileExt}`;

    const { error: uploadError } = await supabase.storage
      .from('post-images')
      .upload(fileName, imageFile);

    if (uploadError) throw uploadError;

    const { data: { publicUrl } } = supabase.storage
      .from('post-images')
      .getPublicUrl(fileName);

    const { error: insertError } = await supabase.from('posts').insert({
      user_id: user.id,
      image_url: publicUrl,
      caption: caption.trim(),
    });

    if (insertError) {
      throw insertError;
    } else {
      toast.success('Post shared successfully!');
    }
  }, [user]);

  const deletePost = useCallback(async (postId) => {
    if (!user) return;
    try {
      const { error } = await supabase.from('posts').delete().eq('id', postId).eq('user_id', user.id);
      if (error) throw error;
      
      setPosts((prev) => prev.filter((p) => p.id !== postId));
      toast.success('Post deleted');
    } catch (err) {
      toast.error('Failed to delete post');
    }
  }, [user]);

  return {
    posts,
    loading,
    error,
    fetchPosts,
    fetchUserPosts,
    toggleLike,
    addComment,
    createPost,
    deletePost,
  };
}
