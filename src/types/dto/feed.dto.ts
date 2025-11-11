
export type FeedResponse = {
    id: string;
    scope: 'PUBLIC' | 'PRIVATE';
    type: 'POST' | 'FORUM';
    locationIP?: string;
    title: string;
    content: string;
    roadmapId: string;
    totalReactions: number;
    totalComments: number;
    reactType: string | null;
    createdDate: number;
    user?: any;
}