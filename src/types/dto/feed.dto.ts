import type { CommentResponse } from "./comment.dto";
import type { UserResponse } from "./user.dto";

interface ReactPriority{
    type: string
    value: number
}

export type FeedResponse = {
    id: string;
    scope: 'PUBLIC' | 'PRIVATE';
    type: 'POST' | 'FORUM';
    locationIP?: string;
    title: string;
    content: string;
    isNotification: boolean;
    roadmapId: string;
    image: string;
    totalReactions: number;
    totalComments: number;
    reactType: string | null;
    createdDate: number;
    creator?: UserResponse | undefined | null;
    data?: FeedResponse[];
    comments?: CommentResponse[];
    sharedFeed?: FeedResponse;
    reactPriority?: ReactPriority[]

}