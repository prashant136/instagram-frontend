import { api } from "../../services/api";

type Post = {
  id: string;
  username: string;
  imageUrl: string;
  likes: number;
  liked: boolean;
};

export const feedApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getFeed: builder.query<Post[], number>({
      query: (page = 1) => `/feed?page=${page}`,
      providesTags: ["Feed"],
    }),
  }),
});

export const { useGetFeedQuery } = feedApi;
