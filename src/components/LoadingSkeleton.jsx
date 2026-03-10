export function PostSkeleton() {
  return (
    <div className="glass-card rounded-2xl overflow-hidden animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-3 p-4">
        <div className="skeleton w-10 h-10 rounded-full" />
        <div className="flex-1 space-y-2">
          <div className="skeleton h-4 w-28" />
          <div className="skeleton h-3 w-20" />
        </div>
      </div>
      {/* Image */}
      <div className="skeleton w-full aspect-square" />
      {/* Actions */}
      <div className="p-4 space-y-3">
        <div className="flex gap-4">
          <div className="skeleton h-6 w-6 rounded" />
          <div className="skeleton h-6 w-6 rounded" />
        </div>
        <div className="skeleton h-4 w-20" />
        <div className="space-y-2">
          <div className="skeleton h-3 w-full" />
          <div className="skeleton h-3 w-3/4" />
        </div>
      </div>
    </div>
  );
}

export function ProfileSkeleton() {
  return (
    <div className="animate-fade-in">
      <div className="flex flex-col sm:flex-row items-center gap-8 p-8">
        <div className="skeleton w-32 h-32 rounded-full" />
        <div className="flex-1 space-y-4 text-center sm:text-left">
          <div className="skeleton h-8 w-48 mx-auto sm:mx-0" />
          <div className="flex gap-8 justify-center sm:justify-start">
            <div className="skeleton h-5 w-16" />
            <div className="skeleton h-5 w-16" />
            <div className="skeleton h-5 w-16" />
          </div>
          <div className="skeleton h-4 w-64 mx-auto sm:mx-0" />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-1 mt-4">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="skeleton aspect-square" />
        ))}
      </div>
    </div>
  );
}

export function FeedSkeleton() {
  return (
    <div className="space-y-6">
      {[...Array(3)].map((_, i) => (
        <PostSkeleton key={i} />
      ))}
    </div>
  );
}
