"use client"

import { useEffect, useState } from "react"
import { Box, Button, Typography, Paper, Dialog, DialogContent, Avatar, DialogTitle, IconButton } from "@mui/material"
import chibi from "../../../assets/images/chibi.jpg"
import type { FeedResponse } from "../../../types/dto/feed.dto"
import { feedService } from "../../../features/social-network/apis/feed.service"
import { X } from "lucide-react"

const SuggestionPeople = () => {

    // Suggestion feed list
    const [feeds, setFeeds] = useState<FeedResponse[]>([])
    const [isMoreFeedsShowed, setIsMoreFeedsShowed] = useState<boolean>(false)

    /** userEffect renders */

    useEffect(() => {

        (async () => {

            try {
                const res = await feedService.getSuggestionFeeds()
                console.log(res)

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
                {feeds.map((feed) => (
                    <Paper
                        key={feed.id}
                        className="bg-gray-900 border border-gray-700 rounded-lg p-4 flex items-center justify-between hover:border-gray-600 transition-colors"
                        sx={{
                            borderRadius: '1rem',
                            backgroundColor: 'var(--background-primary)'
                        }}
                    >
                        <Box className="flex items-center gap-4">
                            <img
                                src={chibi}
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
                                    >5 months ago</Typography>
                                    <Typography
                                        className="text-white font-semibold"
                                        variant="caption"
                                    >999 comments</Typography>
                                </Box>
                            </Box>

                        </Box>
                    </Paper>
                ))}

                <Button
                    fullWidth
                    variant="outlined"
                    className="text-white border-gray-700 hover:border-gray-600 hover:bg-gray-800 text-base py-2"
                    onClick={() => {
                        if(feeds.length > 0)
                            setIsMoreFeedsShowed(true)
                    }}
                    sx={{
                        backgroundColor: 'transparent',
                        borderColor: 'var(--text-primary)',
                        color: 'var(--text-primary)',
                        borderRadius: '2.25rem',
                    }}
                >
                    More Feeds
                </Button>
            </Box>

            <Dialog open={isMoreFeedsShowed} onClose={() => setIsMoreFeedsShowed(false)} fullWidth maxWidth="sm">
                <DialogTitle className="flex justify-between items-center">
                    Feed List
                    <IconButton onClick={() => setIsMoreFeedsShowed(false)}>
                        <X />
                    </IconButton>
                </DialogTitle>

                <DialogContent>
                    <div className="grid grid-cols-2 gap-4">
                        {feeds.map((feed) => (
                            <div
                                key={feed.id}
                                className="flex items-center justify-between p-3 border rounded-xl bg-gray-50"
                            >
                                <div className="flex items-center gap-3">
                                    <Avatar src={chibi} alt={'avatar'} />
                                    <span className="font-medium">{feed.title}</span>
                                </div>

                                <Button variant="contained" size="small">
                                    Add
                                </Button>
                            </div>
                        ))}
                    </div>
                </DialogContent>
            </Dialog>
        </Box>
    )
}

export default SuggestionPeople
