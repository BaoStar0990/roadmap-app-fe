import { useParams } from "react-router-dom"
import ProfileCard from "../components/SocialComponents/LandingPageComps/ProfileCard"
import { useEffect, useRef, useState, useCallback } from "react"
import { feedService } from "../features/social-network/apis/feed.service"
import type { UserResponse } from "../types/dto/user.dto"
import type { FeedResponse } from "../types/dto/feed.dto"
import FeedCard from "../components/SocialComponents/LandingPageComps/FeedCard"
import { Typography } from "@mui/material"
import FeedDetailCard from "../components/SocialComponents/LandingPageComps/FeedDetailCard"
import type { Reaction } from "../const/ReactionTypes"


const UserProfile = () => {

    //Path variables
    const { userId } = useParams()

    //User info
    const [userInfo, setUserInfo] = useState<UserResponse>()

    //User feeds
    const [feeds, setFeeds] = useState<FeedResponse[] | undefined>([]);

    // FeedDetailCard open once
    const [detailOpen, setDetailOpen] = useState(false)
    const [selectedFeed, setSelectedFeed] = useState<FeedResponse | null>(null)

    //Reaction selected
    const [reaction, setReaction] = useState<Reaction | null>(null);
    const prevReaction = useRef<Reaction | null>(null);

    const feedContainerRef = useRef<HTMLDivElement | null>(null);
    const [page, setPage] = useState<number>(1);
    const [pageSize] = useState<number>(10);
    const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);
    const [hasMore, setHasMore] = useState<boolean>(true);

    //Handle feed reaction
    const handleLike = async (newReaction: Reaction | null, prevReaction: Reaction | null) => {

        if (feeds === undefined) return;
        for (const feed of feeds) {
            if (feed.id === newReaction?.feedId) {
                if (reaction?.emoji && reaction?.label) {
                    await feedService.reactFeed(newReaction.feedId, { type: reaction.label });
                    if ((!prevReaction?.emoji && newReaction.emoji) || (prevReaction?.emoji && !newReaction.emoji)) {
                        setFeeds(
                            feeds.map((feed: FeedResponse) =>
                                feed.id === reaction.feedId ? feed.reactType ? feed : { ...feed, totalReactions: ++feed.totalReactions } : feed
                            )
                        );
                        setSelectedFeed(feeds.find((f: FeedResponse) => f.id === newReaction.feedId)!)

                    }
                }
                else {
                    await feedService.unreactFeed(newReaction.feedId);
                    setFeeds(
                        feeds.map((feed: FeedResponse) =>
                            feed.id === newReaction.feedId ? { ...feed, totalReactions: --feed.totalReactions } : feed
                        )
                    );
                    setSelectedFeed(feeds.find((f: FeedResponse) => f.id === newReaction.feedId)!)
                }
                break;
            }
        }

        setFeeds(
            feeds.map((feed: FeedResponse) =>
                feed.id === reaction?.feedId ? { ...feed, reactType: reaction.label } : feed
            )
        );

        setSelectedFeed(prevFeed => {

            if (!prevFeed || !reaction) return prevFeed;

            return {
                ...prevFeed,
                reactType: reaction.label,
            };

        })

    };

    //Handle friend status
    const handleFriendRequest = (userId: string, status: boolean) => {
        if (feeds && feeds.length > 0) {
            setFeeds(prev =>
                prev?.map((feed) => {

                    if (feed.creator?.uid === userId && feed.creator) {
                        feed.creator.friendRequest = status;
                    }

                    return feed

                }));
        }
    }

    //Update user follow status
    const handleFollow = (uid: string, status: boolean) => {
        setFeeds(prevList => prevList?.map(feed => {
            if (feed.creator && feed.creator.uid == uid) {
                feed.creator.isFollowed = status
            }
            return feed
        }))
        setUserInfo(prev => prev ? ({ ...prev, isFollowed: status }) : prev)
    }

    //Update user friend status
    const updateFriendStatus = (uid: string, status: boolean) => {
        setFeeds(prevList => prevList?.map(feed => {
            if (feed.creator && feed.creator.uid == uid) {
                feed.creator.isFriend = status
            }
            return feed
        }))
    }

    //First render
    useEffect(() => {

        (async () => {
            if (userId) {
                try {
                    const res = await feedService.getUserById(userId)
                    setUserInfo(res.data)
                } catch (error) {
                    console.log(error)
                }
            }
        })();

        getFeeds()

    }, [])

    //Handle reaction
    useEffect(() => {
        handleLike(reaction, prevReaction.current);
        prevReaction.current = reaction;
    }, [reaction]);

    useEffect(() => {
        console.log(feeds)
    }, [feeds])

    //Call API get user feeds (supports pagination)
    const getFeeds = useCallback(async (pageParam: number = 1) => {
        if (!userId) return;
        try {
            setIsLoadingMore(true);
            const res = await feedService.getFeedsByUserId(userId, pageParam, pageSize)
            const newFeeds = res.data?.data || [];

            if (pageParam > 1) {
                setFeeds(prev => (prev ? [...prev, ...newFeeds] : newFeeds));
            } else {
                setFeeds(newFeeds);
            }

            setHasMore(newFeeds.length >= pageSize);
            setPage(pageParam);
        } catch (error) {
            console.log(error)
        } finally {
            setIsLoadingMore(false);
        }
    }, [pageSize, userId]);

    // Scroll handler for pagination
    const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
        const target = e.currentTarget;
        const threshold = 200;

        if (isLoadingMore || !hasMore) return;

        if (target.scrollHeight - target.scrollTop - target.clientHeight <= threshold) {
            const nextPage = page + 1;
            setIsLoadingMore(true);
            getFeeds(nextPage);
        }
    };

    return (
        <div className="min-h-screen">
            <div className="mx-auto max-w-7xl px-4 py-6">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    <div className="">
                        {/* Left Sidebar */}
                        <div className="hidden md:block md:col-span-1">
                            <div className="sticky top-6 space-y-4">
                                <ProfileCard userInfo={userInfo} handleFollowArg={handleFollow} />
                            </div>
                        </div>
                    </div>
                    <div className="col-span-2">
                        {/* Center Feed */}
                        <div ref={feedContainerRef} onScroll={handleScroll} className="md:col-span-2 lg:col-span-2 overflow-y-auto scrollbar-hide h-screen space-y-4 pr-2">
                            {feeds
                                ? feeds.length > 0
                                    ?
                                    feeds.map((feed) => (
                                        <FeedCard
                                            key={feed.id}
                                            feed={feed}
                                            handleLike={(reaction) => {
                                                setReaction(reaction)
                                            }}
                                            getFeeds={() => getFeeds()}
                                            onOpenDetail={(feed?: FeedResponse) => {
                                                if (!feed) return
                                                setSelectedFeed(feed)
                                            }}
                                            setDetailOpen={(isOpen: boolean) => setDetailOpen(isOpen)}
                                            openDetail={detailOpen}
                                            selectedFeed={selectedFeed}
                                            handleFriendRequest={handleFriendRequest}
                                            handleFollow={handleFollow}
                                            updateFriendStatus={updateFriendStatus}
                                        />
                                    ))
                                    : <Typography variant="h6" sx={{ color: 'var(--text-primary)', textAlign: 'center', marginTop: '20px' }}>
                                        No feeds available.
                                    </Typography>
                                :
                                <div className="max-w-2xl mx-auto bg-gray-900 rounded-lg overflow-hidden">
                                    <div className="p-4">
                                        {/* Header with avatar and username */}
                                        <div className="flex items-center mb-4">
                                            <div className="w-12 h-12 rounded-full bg-gray-700 animate-pulse"></div>
                                            <div className="ml-3 flex-1">
                                                <div className="h-5 w-32 bg-gray-700 rounded animate-pulse mb-2"></div>
                                                <div className="h-4 w-16 bg-gray-700 rounded animate-pulse"></div>
                                            </div>
                                            <div className="h-8 w-20 bg-gray-700 rounded animate-pulse"></div>
                                        </div>

                                        {/* Post title */}
                                        <div className="h-7 w-24 bg-gray-700 rounded animate-pulse mb-2"></div>

                                        {/* Post description */}
                                        <div className="h-5 w-20 bg-gray-700 rounded animate-pulse mb-4"></div>

                                        {/* Image placeholder */}
                                        <div className="w-full h-80 bg-gray-700 rounded-lg animate-pulse mb-4"></div>

                                        {/* Link button */}
                                        <div className="w-full h-12 bg-gray-700 rounded-lg animate-pulse mb-4"></div>

                                        {/* Reaction icons and comment count */}
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-1">
                                                <div className="w-6 h-6 rounded-full bg-gray-700 animate-pulse"></div>
                                                <div className="w-6 h-6 rounded-full bg-gray-700 animate-pulse"></div>
                                                <div className="w-6 h-6 rounded-full bg-gray-700 animate-pulse"></div>
                                                <div className="h-4 w-6 bg-gray-700 rounded animate-pulse ml-1"></div>
                                            </div>
                                            <div className="h-4 w-24 bg-gray-700 rounded animate-pulse"></div>
                                        </div>
                                    </div>

                                    {/* Action buttons */}
                                    <div className="flex justify-around border-t border-gray-700 py-3">
                                        <div className="h-8 w-20 bg-gray-700 rounded animate-pulse"></div>
                                        <div className="h-8 w-24 bg-gray-700 rounded animate-pulse"></div>
                                        <div className="h-8 w-20 bg-gray-700 rounded animate-pulse"></div>
                                    </div>
                                </div>
                            }
                        </div>
                    </div>
                </div>
            </div>

            {detailOpen && selectedFeed && (
                <FeedDetailCard
                    feed={selectedFeed}
                    onClose={() => setDetailOpen(false)}
                    isDetailOpen={detailOpen}
                    handleLike={(reaction) => {
                        setReaction(reaction)
                    }}
                />
            )}

        </div>
    )
}

export default UserProfile