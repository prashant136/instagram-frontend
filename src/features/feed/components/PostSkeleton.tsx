export function PostSkeleton() {
  return (
    <div className="border rounded-md animate-pulse bg-white">
      <div className="flex items-center gap-3 px-4 py-3">
        <div className="w-8 h-8 rounded-full bg-gray-200" />
        <div className="h-3 w-24 bg-gray-200 rounded" />
      </div>

      <div className="w-full h-80 bg-gray-200" />

      <div className="px-4 py-4 space-y-2">
        <div className="h-3 w-20 bg-gray-200 rounded" />
        <div className="h-3 w-40 bg-gray-200 rounded" />
      </div>
    </div>
  );
}
