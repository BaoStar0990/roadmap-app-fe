"use client"

import { useEffect, useState } from "react"
import { Box, Typography, Dialog, DialogContent, Avatar, DialogTitle, IconButton } from "@mui/material"
import chibi from "../../../assets/images/chibi.jpg"
import type { FeedResponse } from "../../../types/dto/feed.dto"
import { feedService } from "../../../features/social-network/apis/feed.service"
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import { timeAgo } from "../../../utils/FeedUtils"
import FeedDetailCard from "./FeedDetailCard"

const SuggestionPeople = () => {

    // Suggestion feed list
    const [feeds, setFeeds] = useState<FeedResponse[]>([])
    const [isMoreFeedsShowed, setIsMoreFeedsShowed] = useState<boolean>(false)
    const [isFeedDetailOpen, setFeedDetailOpen] = useState<boolean>(false)
    const [selectedFeed, setSelectedFeed] = useState<FeedResponse>()

    /** userEffect renders */

    useEffect(() => {

        (async () => {

            try {
                const res = await feedService.getSuggestionFeeds()
                // console.log(res)

                if (res.data)
                    setFeeds(res.data)
            } catch (error) {
                console.log("Error get user: ", error)
            }

        })()

    }, [])

    return (
        <Box className="w-full max-w-md">
            <Typography
                className="text-white text-2xl font-bold"
                variant="h6"
                sx={{
                    marginBottom: "1rem"
                }}
            >More feeds for you</Typography>

            <Box className="flex flex-col gap-6">
                {!feeds
                    ?
                    <div className="bg-gray-950 flex items-center justify-center p-4">
                        <div className="w-full max-w-sm space-y-4">
                            {[1, 2, 3].map((item) => (
                                <div
                                    key={item}
                                    className="bg-gray-900 rounded-2xl p-4 border border-gray-800"
                                >
                                    <div className="flex items-center justify-between">
                                        {/* Left side: Avatar and Name */}
                                        <div className="flex items-center gap-4">
                                            {/* Avatar Skeleton */}
                                            <div className="w-14 h-14 rounded-full bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 animate-pulse"></div>

                                            {/* Name Skeleton */}
                                            <div className="w-24 h-5 rounded-lg bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 animate-pulse"></div>
                                        </div>

                                        {/* Right side: ADD Button Skeleton */}
                                        <div className="w-20 h-9 rounded-full bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 animate-pulse"></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    :
                    feeds.length <= 0
                        ?
                        <Typography variant="h6" sx={{ color: 'var(--text-primary)', textAlign: 'center', marginTop: '20px' }}>
                            No feeds available.
                        </Typography>
                        :
                        feeds.slice(0, 3).map((feed) => (
                            <div
                                onClick={() => {
                                    setFeedDetailOpen(true)
                                    setSelectedFeed(feed)
                                }}
                                key={feed.id}
                                className="bg-gray-900 border border-gray-700 rounded-[1rem] p-4 flex items-center justify-between hover:border-gray-600 transition-colors hover:cursor-pointer"
                            >
                                <Box className="flex items-center gap-4">
                                    <img
                                        src={feed.creator?.avatar && feed.creator?.avatar?.length > 0 ? feed.creator?.avatar : chibi}
                                        // alt={feed.name}
                                        className="w-14 h-14 rounded-full object-cover"
                                    />

                                    <Box className="flex flex-col gap-2">
                                        <Typography className="text-white font-semibold truncate max-w-1/2">
                                            {feed.title}
                                        </Typography>
                                        <Box className="flex gap-[1rem]">
                                            <Typography
                                                className="text-white font-semibold"
                                                variant="caption"
                                            >{timeAgo(feed.createdDate)}</Typography>
                                            <Typography
                                                className="text-white font-semibold"
                                                variant="caption"
                                            >{feed.totalComments} comments</Typography>
                                        </Box>
                                    </Box>

                                </Box>
                            </div>
                        ))}


                <button type="button" className="btn"
                    onClick={() => {
                        if (feeds.length > 0)
                            setIsMoreFeedsShowed(true)
                    }}
                >
                    <strong>MORE FEEDS</strong>
                    <div id="container-stars">
                        <div id="stars"></div>
                    </div>

                    <div id="glow">
                        <div className="circle"></div>
                        <div className="circle"></div>
                    </div>
                </button>

            </Box>

            <Dialog open={isMoreFeedsShowed} onClose={() => setIsMoreFeedsShowed(false)} fullWidth maxWidth="sm"
                PaperProps={{
                    sx: {
                        bgcolor: "var(--background-primary)",
                        color: "white",
                        paddingBottom: "1rem",
                        paddingRight: "0.5rem",
                        borderRadius: "1rem"
                    },
                }}

            >
                <DialogTitle className="flex justify-between items-center">
                    Suggestion Feeds
                    <IconButton size="small" className="text-slate-400 hover:text-white" onClick={() => setIsMoreFeedsShowed(false)}>
                        <CloseRoundedIcon sx={{ color: 'var(--text-primary)' }} />
                    </IconButton>
                </DialogTitle>

                <DialogContent>
                    <div className="grid grid-cols-1 gap-4">
                        {feeds.slice(0, 5).map((feed) => (
                            <div
                                onClick={() => {
                                    setFeedDetailOpen(true)
                                    setSelectedFeed(feed)
                                }}
                                key={feed.id}
                                className="flex items-center justify-between p-3 rounded-xl bg-(--inside-card-bg) 
                                    border-2 border-transparent hover:border-[#4477CE]
                                    hover:shadow-[0_0_15px_rgba(58,124,165,0.5)] hover:cursor-pointer"
                            >
                                <div className="flex items-center gap-3">
                                    <Avatar src={feed.creator?.avatar && feed.creator?.avatar?.length > 0 ? feed.creator?.avatar : chibi} alt={'avatar'} />
                                    <Box className="flex flex-col gap-1">
                                        <Typography className="text-white font-semibold truncate">
                                            {feed.title}
                                        </Typography>
                                        <Box className="flex gap-[1rem]">
                                            <Typography
                                                className="text-white font-semibold"
                                                variant="caption"
                                            >{timeAgo(feed.createdDate)}</Typography>
                                            <Typography
                                                className="text-white font-semibold"
                                                variant="caption"
                                            >{feed.totalComments} comments</Typography>
                                            <Typography
                                                className="text-white font-semibold"
                                                variant="caption"
                                            >{feed.totalReactions} reactions</Typography>
                                        </Box>
                                    </Box>
                                </div>

                            </div>
                        ))}
                    </div>
                </DialogContent>
            </Dialog>
            {isFeedDetailOpen && selectedFeed && (
                <FeedDetailCard
                    feed={selectedFeed}
                    onClose={() => setFeedDetailOpen(false)}
                    isDetailOpen={isFeedDetailOpen}
                    handleLike={() => { }}
                />
            )}
        </Box>
    )
}

export default SuggestionPeople
