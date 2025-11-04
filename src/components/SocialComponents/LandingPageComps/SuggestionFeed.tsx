"use client"

import { useState } from "react"
import { Box, Button, Typography, Paper } from "@mui/material"
import chibi from "../../../assets/images/chibi.jpg"

interface Person {
    id: number
    name: string
    image: string
}

const SuggestionPeople = () => {
    const [people] = useState<Person[]>([
        {
            id: 1,
            name: "Feed title is too long i don't want to read so much",
            image: chibi,
        },
        {
            id: 2,
            name: "Feed title is too long i don't want to read so much",
            image: chibi,
        },
        {
            id: 3,
            name: "Feed title is too long i don't want to read so much",
            image: chibi,
        },
    ])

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
                {people.map((person) => (
                    <Paper
                        key={person.id}
                        className="bg-gray-900 border border-gray-700 rounded-lg p-4 flex items-center justify-between hover:border-gray-600 transition-colors"
                        sx={{
                            borderRadius: '1rem',
                            backgroundColor: 'var(--background-primary)'
                        }}
                    >
                        <Box className="flex items-center gap-4">
                            <img
                                src={person.image || "/placeholder.svg"}
                                alt={person.name}
                                className="w-14 h-14 rounded-full object-cover"
                            />

                            <Box className="flex flex-col gap-2">
                                <Typography className="text-white font-semibold truncate max-w-1/2">
                                    {person.name}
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
        </Box>
    )
}

export default SuggestionPeople
