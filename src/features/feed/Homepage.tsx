// src/features/feed/HomePage.tsx
export function HomePage() {
  return (
    <div className="space-y-4">
      <h1 className="text-red-500">Home Feed</h1>

      {[1, 2, 3].map((i) => (
        <div key={i} className="border rounded-md h-64 bg-gray-50" />
      ))}
    </div>
  );
}
