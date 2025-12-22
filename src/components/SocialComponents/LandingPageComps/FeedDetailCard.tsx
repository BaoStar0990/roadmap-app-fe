"use client"

import { Box, Dialog, DialogTitle, IconButton, Skeleton } from "@mui/material"
import CloseRoundedIcon from "@mui/icons-material/CloseRounded"
import FeedCard from "./FeedCard";
import { useEffect, useState } from "react";
import { feedService } from "../../../features/social-network/apis/feed.service";
import type { FeedResponse } from "../../../types/dto/feed.dto";
import type { CommentResponse } from "../../../types/dto/comment.dto";
import { CustomDialogContent } from "../ReuseComps/custom/CustomDialogContent";
import type { Reaction } from "../../../const/ReactionTypes";


const FeedDetailCard = ({ feed, onClose, isDetailOpen, handleLike }: { feed?: FeedResponse; onClose: () => void; isDetailOpen: boolean; handleLike: (reaction: Reaction) => void; }) => {
    // const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
    // const [selectedCommentId, setSelectedCommentId] = useState<string | null>(null)
    const [comments, setComments] = useState<CommentResponse[]>([])
    const [feedDetail, setFeedDetail] = useState<FeedResponse>()

    useEffect(() => {

        getFeedDetail()

    }, [])

    const getFeedDetail = async () => {
        try {
            if (feed?.id) {
                const res = await feedService.getFeedDetail(feed.id);
                setComments(res.data?.comments ?? []);
                if (res.data) {
                    setFeedDetail(res.data)
                }
            }
        } catch (error) {
            console.error('Error fetching feed detail:', error);
        }
    }

    // const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, commentId: string) => {
    //     setAnchorEl(event.currentTarget)
    //     setSelectedCommentId(commentId)
    // }

    // const handleMenuClose = () => {
    //     setAnchorEl(null)
    //     setSelectedCommentId(null)
    // }

    // const handleMenuAction = (action: string) => {
    //     console.log(`[v0] ${action} comment ${selectedCommentId}`)
    //     handleMenuClose()
    // }

    return (
        <Dialog open={true} onClose={onClose} maxWidth="sm" fullWidth
            sx={{
                "& .MuiPaper-root": {
                    backgroundColor: "oklch(20.8% 0.042 265.755)", // dialog background
                    color: "#fff",              // text color
                    borderRadius: 3,            // rounded corners
                    boxShadow: "0 4px 20px rgba(0,0,0,0.5)",
                },
            }}
        >
            <DialogTitle
                sx={{
                    paddingBottom: 0
                }}
            >
                {/* Header with user info and close button */}
                <Box className="px-1 py-4 flex items-center justify-between">
                    <Box className="flex items-center gap-3">
                    </Box>
                    <h1 className="text-white font-bold text-xl absolute left-1/2 transform -translate-x-1/2">
                        {feedDetail ? `Feed of ${feed?.creator!.firstName}` : <Skeleton variant="text" width={150} sx={{ bgcolor: 'rgba(255,255,255,0.1)' }} />}
                    </h1>
                    <IconButton onClick={onClose} size="small" className="text-slate-400 hover:text-white">
                        <CloseRoundedIcon sx={{ color: "var(--text-primary)" }} />
                    </IconButton>
                </Box>
            </DialogTitle>
            <CustomDialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto p-0"
                sx={{
                    padding: 0
                }}
            >
                <div>
                    {feedDetail ? (
                        <FeedCard
                            feed={feedDetail}
                            comments={comments}
                            handleLike={handleLike}
                            onOpenDetail={() => { }}
                            openDetail={isDetailOpen}
                            setDetailOpen={() => { }}
                            selectedFeed={undefined}
                            handleFriendRequest={() => { }}
                            getFeedDetail={getFeedDetail}
                            updateFriendStatus={() => { }}
                        />
                    ) : (
                        <div className="p-4 space-y-4">
                            {/* User info skeleton */}
                            <div className="flex items-center gap-3">
                                <Skeleton variant="circular" width={40} height={40} sx={{ bgcolor: 'rgba(255,255,255,0.1)' }} />
                                <div className="flex-1">
                                    <Skeleton variant="text" width="30%" sx={{ bgcolor: 'rgba(255,255,255,0.1)' }} />
                                    <Skeleton variant="text" width="20%" sx={{ bgcolor: 'rgba(255,255,255,0.1)' }} />
                                </div>
                            </div>

                            {/* Content skeleton */}
                            <Skeleton variant="text" width="90%" sx={{ bgcolor: 'rgba(255,255,255,0.1)' }} />
                            <Skeleton variant="text" width="70%" sx={{ bgcolor: 'rgba(255,255,255,0.1)' }} />

                            {/* Image/Media skeleton */}
                            <Skeleton variant="rectangular" width="100%" height={300} sx={{ bgcolor: 'rgba(255,255,255,0.1)', borderRadius: 2 }} />

                            {/* Actions skeleton */}
                            <div className="flex gap-4">
                                <Skeleton variant="text" width={60} sx={{ bgcolor: 'rgba(255,255,255,0.1)' }} />
                                <Skeleton variant="text" width={60} sx={{ bgcolor: 'rgba(255,255,255,0.1)' }} />
                            </div>
                        </div>
                    )}
                </div>
            </CustomDialogContent>
        </Dialog>
    )
}

export default FeedDetailCard
