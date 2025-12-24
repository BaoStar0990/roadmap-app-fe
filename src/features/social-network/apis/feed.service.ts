import type { ApiResponse } from "../../../types/dto/api-response.dto";
import type { CommentResponse } from "../../../types/dto/comment.dto";
import type { FeedResponse } from "../../../types/dto/feed.dto";
import type { ReactionResponse } from "../../../types/dto/reaction.dto";
import type ReportDto from "../../../types/dto/report.dto";
import type { UserResponse } from "../../../types/dto/user.dto";
import axiosInstance from "./axiosInstance";


interface CommentRequest {
  content: string;
}

interface FollowRequest {
  requestType: string;
}

interface PagePagination {
  page?: number
  size?: number
}

export const feedService = {
  getFeeds: (page?: number, size?: number): Promise<ApiResponse<FeedResponse>> => {
    const url = "/feeds";
    const params: PagePagination = {};
    if (typeof page !== 'undefined') params.page = page;
    if (typeof size !== 'undefined') params.size = size;
    return axiosInstance.get(url, { params });
  },
  getFeedDetail: (feedId: string): Promise<ApiResponse<FeedResponse>> => {
    const url = `/feeds/${feedId}`;
    return axiosInstance.get(url);
  },
  reactFeed: (feedId: string, body: { type: string | null; }): Promise<ApiResponse<ReactionResponse>> => {
    const url = `/feeds/${feedId}/react`;
    return axiosInstance.post(url, body);
  },
  reactComment: (commentId: string, body: { type: string | null; }): Promise<ApiResponse<ReactionResponse>> => {
    const url = `/comments/${commentId}/react`;
    return axiosInstance.post(url, body);
  },
  unreactFeed: (feedId: string): Promise<ApiResponse<ReactionResponse>> => {
    const url = `/feeds/${feedId}/unreact`;
    return axiosInstance.post(url);
  },
  createFeed: (body: { title: string; content: string; scope: string; type: string; roadmapId: string; }): Promise<ApiResponse<FeedResponse>> => {
    const url = `/feeds`;
    return axiosInstance.post(url, body);
  },
  updateFeed: (feedId: string, body: { title: string; content: string; scope: string; type?: string; roadmapId?: string; image?: string; }): Promise<ApiResponse<FeedResponse>> => {
    const url = `/feeds/${feedId}`;
    return axiosInstance.put(url, body);
  },
  deleteFeed: (feedId: string): Promise<ApiResponse<string>> => {
    const url = `/feeds/${feedId}`;
    return axiosInstance.delete(url);
  },
  createComment: (feedId: string, body: CommentRequest): Promise<ApiResponse<CommentResponse>> => {
    const url = `/feeds/${feedId}/comments`;
    return axiosInstance.post(url, body);
  },
  getUserProfile: (): Promise<ApiResponse<UserResponse>> => {
    const url = `/users/current`;
    return axiosInstance.get(url);
  },
  followUser: (userId: string, body: FollowRequest): Promise<ApiResponse<UserResponse>> => {
    const url = `/users/${userId}/request`;
    return axiosInstance.post(url, body);
  },
  unfollowUser: (userId: string, body: FollowRequest): Promise<ApiResponse<UserResponse>> => {
    const url = `/users/${userId}/unfollow`;
    return axiosInstance.post(url, body);
  },
  turnOnNotification: (feedId: string): Promise<ApiResponse<string>> => {
    const url = `/feeds/${feedId}/notification/on`;
    return axiosInstance.post(url, {});
  },
  turnOffNotification: (feedId: string): Promise<ApiResponse<string>> => {
    const url = `/feeds/${feedId}/notification/off`;
    return axiosInstance.post(url, {});
  },
  getUserFollowers: (userId: string): Promise<ApiResponse<UserResponse[]>> => {
    const url = `/users/${userId}/followers`;
    return axiosInstance.get(url);
  },
  getUserFriendRequests: (): Promise<ApiResponse<UserResponse[]>> => {
    const url = `/users/friend-requests`;
    return axiosInstance.get(url);
  },
  getUserFriends: (userId: string): Promise<ApiResponse<UserResponse[]>> => {
    const url = `/users/${userId}/friends`;
    return axiosInstance.get(url);
  },
  deleteComment: (feedId: string, commentId: string): Promise<ApiResponse<string>> => {
    const url = `/feeds/${feedId}/comment/${commentId}`;
    return axiosInstance.delete(url);
  },
  editComment: (feedId: string, commentId: string, body: { content: string }): Promise<ApiResponse<string>> => {
    const url = `/feeds/${feedId}/comment/${commentId}`;
    return axiosInstance.put(url, body);
  },
  getSuggestionUsers: (): Promise<ApiResponse<UserResponse[]>> => {
    const url = `/users/suggestions`;
    return axiosInstance.get(url);
  },
  getSuggestionFeeds: (): Promise<ApiResponse<FeedResponse[]>> => {
    const url = `/feeds/suggestions`;
    return axiosInstance.get(url);
  },
  reportFeed: (feedId: string, body: ReportDto | null): Promise<ApiResponse<string>> => {
    const url = `/feeds/${feedId}/report`;
    return axiosInstance.post(url, body);
  },
  requestFriend: (userId: string): Promise<ApiResponse<UserResponse>> => {
    const url = `/users/${userId}/request`;
    return axiosInstance.post(url, { requestType: 'FRIEND' });
  },
  unfriendUser: (userId: string): Promise<ApiResponse<UserResponse>> => {
    const url = `/users/${userId}/unfriend`;
    return axiosInstance.post(url, {});
  },
  acceptFriend: (userId: string): Promise<ApiResponse<UserResponse>> => {
    const url = `/users/${userId}/request/accept`;
    return axiosInstance.post(url, { requestType: 'FRIEND' });
  },
  rejectFriend: (userId: string): Promise<ApiResponse<UserResponse>> => {
    const url = `/users/${userId}/request/reject`;
    return axiosInstance.post(url, { requestType: 'FRIEND' });
  },
  shareFeed: (feedId: string, body: { title: string; content: string; scope: string; }): Promise<ApiResponse<UserResponse>> => {
    const url = `/feeds/${feedId}/share`;
    return axiosInstance.post(url, body);
  },
  replyComment: (commentId: string, contentText: string): Promise<ApiResponse<string>> => {
    const url = `/comments/${commentId}/comment`;
    return axiosInstance.post(url, { content: contentText });
  },
  reportComment: (commentId: string, body: ReportDto | null): Promise<ApiResponse<string>> => {
    const url = `/comments/${commentId}/report`;
    return axiosInstance.post(url, body);
  },
  unreactComment: (commentId: string): Promise<ApiResponse<string>> => {
    const url = `/comments/${commentId}/unreact`;
    return axiosInstance.delete(url);
  },
  getUserById: (userId: string): Promise<ApiResponse<UserResponse>> => {
    const url = `/users/${userId}`
    return axiosInstance.get(url)
  },
  getFeedsByUserId: (userId: string, page?: number, size?: number): Promise<ApiResponse<FeedResponse>> => {
    const url = `/feeds/users/${userId}`
    const params: PagePagination = {};
    if (typeof page !== 'undefined') params.page = page;
    if (typeof size !== 'undefined') params.size = size;
    return axiosInstance.get(url, { params })
  },
  searchUsers: (query: string): Promise<ApiResponse<UserResponse[]>> => {
    const url = `/users/search`
    return axiosInstance.get(url, { params: { query } })
  },
};