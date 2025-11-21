"use client"

import { Box, Dialog, DialogTitle, IconButton, Menu, MenuItem} from "@mui/material"
import CloseRoundedIcon from "@mui/icons-material/CloseRounded"
import FeedCard from "./FeedCard";
import { useEffect, useState } from "react";
import { feedService } from "../../../features/social-network/apis/feed.service";
import type { FeedResponse } from "../../../types/dto/feed.dto";
import type { CommentResponse } from "../../../types/dto/comment.dto";
import { CustomDialogContent } from "../ReuseComps/custom/CustomDialogContent";


const FeedDetailCard = ({ feed, onClose, isDetailOpen }: { feed?: FeedResponse; onClose: () => void; isDetailOpen: boolean }) => {
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
    const [selectedCommentId, setSelectedCommentId] = useState<string | null>(null)
    const [comments, setComments] = useState<CommentResponse[]>([])

    useEffect(() => {

        (async () => {
            try {
                if (feed?.id) {
                    const res = await feedService.getFeedDetail(feed.id);
                    setComments(res.data?.comments ?? []);
                }
            } catch (error) {
                console.error('Error fetching feed detail:', error);
            }
        })()

    }, [])

    // const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, commentId: string) => {
    //     setAnchorEl(event.currentTarget)
    //     setSelectedCommentId(commentId)
    // }

    const handleMenuClose = () => {
        setAnchorEl(null)
        setSelectedCommentId(null)
    }

    const handleMenuAction = (action: string) => {
        console.log(`[v0] ${action} comment ${selectedCommentId}`)
        handleMenuClose()
    }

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
                    <h1 className="text-white font-bold text-xl absolute left-1/2 transform -translate-x-1/2">Feed of {feed?.creator!.firstName}</h1>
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
                <div className="">{feed ? <FeedCard feed={feed} comments={comments} handleLike={() => { } } onOpenDetail={undefined} openDetail={isDetailOpen} setDetailOpen={() => {}} selectedFeed={undefined} /> : "Feed Card"}</div>

                <Menu
                    anchorEl={anchorEl}
                    open={Boolean(anchorEl)}
                    onClose={handleMenuClose}
                    anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                    transformOrigin={{ vertical: "top", horizontal: "right" }}
                    slotProps={{
                        paper: {
                            sx: {
                                backgroundColor: "#1e293b",
                                borderRadius: "8px",
                                border: "1px solid #334155",
                            },
                        },
                    }}
                >
                    <MenuItem
                        onClick={() => handleMenuAction("Edit")}
                        sx={{
                            color: "#e2e8f0",
                            "&:hover": { backgroundColor: "#334155" },
                        }}
                    >
                        Edit
                    </MenuItem>
                    <MenuItem
                        onClick={() => handleMenuAction("Delete")}
                        sx={{
                            color: "#e2e8f0",
                            "&:hover": { backgroundColor: "#334155" },
                        }}
                    >
                        Delete
                    </MenuItem>
                    <MenuItem
                        onClick={() => handleMenuAction("Report")}
                        sx={{
                            color: "#ef4444",
                            "&:hover": { backgroundColor: "#334155" },
                        }}
                    >
                        Report
                    </MenuItem>
                </Menu>
            </CustomDialogContent>
        </Dialog>
    )
}

export default FeedDetailCard
