export const SkeletonCard = () => {
  return (
    <div className="bg-[#13131A] border border-[#1E1E2E] rounded-2xl p-6 animate-pulse">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="h-4 bg-[#1E1E2E] rounded w-24"></div>
          <div className="h-6 bg-[#1E1E2E] rounded w-6"></div>
        </div>
        
        {/* Content */}
        <div className="space-y-3">
          <div className="h-8 bg-[#1E1E2E] rounded w-32"></div>
          <div className="h-6 bg-[#1E1E2E] rounded w-48"></div>
          <div className="h-4 bg-[#1E1E2E] rounded w-20"></div>
        </div>
        
        {/* Footer */}
        <div className="h-12 bg-[#1E1E2E] rounded"></div>
      </div>
    </div>
  );
};
