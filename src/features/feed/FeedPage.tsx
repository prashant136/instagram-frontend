// import { useGetFeedQuery } from "./feedApi";

// export function FeedPage() {
//   const { data, isLoading, isFetching } = useGetFeedQuery(1);

// //   if (isLoading) return <FeedSkeleton />;

//   return (
//     <>
//       {/* {data?.map((post) => (
//         <PostCard key={post.id} post={post} />
//       ))}
//       {isFetching && <FeedSkeleton />} */}
//     </>
//   );
// }


import { PostCard } from "./components/PostCard";
import { PostSkeleton } from "./components/PostSkeleton";
import { dummyFeed } from "./dummyFeed";

export function FeedPage() {
  const isLoading = false;

  return (
    <div className="space-y-6">
      {isLoading
        ? Array.from({ length: 3 }).map((_, i) => (
            <PostSkeleton key={i} />
          ))
        : dummyFeed.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
    </div>
  );
}
